import { Router } from 'express';
import { z } from 'zod';
import { hashPassword, comparePassword, generateToken, authenticateToken, requireRole, requireAdmin } from './auth';
import { storage } from './storage';
import { loginSchema, registerSchema } from '@shared/schema';
import type { AuthenticatedRequest } from './auth';

const router = Router();

// Register endpoint
router.post('/register', async (req, res) => {
  try {
    const validation = registerSchema.safeParse(req.body);
    if (!validation.success) {
      return res.status(400).json({ 
        message: 'Validation failed', 
        errors: validation.error.errors 
      });
    }

    const { email, password, firstName, lastName, role } = validation.data;

    // Check if user already exists
    const existingUser = await storage.getUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user
    const user = await storage.createUser({
      email,
      password: hashedPassword,
      firstName,
      lastName,
      role,
      tier: 'free',
      isActive: true,
    });

    // Generate token
    const token = generateToken(user);

    // Store session
    const tokenHash = Buffer.from(token).toString('base64');
    await storage.createSession({
      userId: user.id,
      tokenHash,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      userAgent: req.headers['user-agent'],
      ipAddress: req.ip,
    });

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        tier: user.tier,
      },
      token,
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Login endpoint
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    // Find user
    const user = await storage.getUserByEmail(email);
    if (!user || !user.password) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check password
    const isValidPassword = await comparePassword(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(403).json({ message: 'Account is disabled' });
    }

    // Update last login
    await storage.updateUser(user.id, { lastLoginAt: new Date() });

    // Generate token
    const token = generateToken(user);

    // Store session for security tracking
    try {
      const tokenHash = Buffer.from(token).toString('base64');
      await storage.createSession({
        userId: user.id,
        tokenHash,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        userAgent: req.headers['user-agent'],
        ipAddress: req.ip,
      });
    } catch (sessionError) {
      console.log('Session creation failed, continuing with login:', sessionError);
    }

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        tier: user.tier,
        isVerified: user.isVerified
      },
      token,
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Logout endpoint
router.post('/logout', authenticateToken, async (req: AuthenticatedRequest, res) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(' ')[1];
    
    if (token) {
      const tokenHash = Buffer.from(token).toString('base64');
      await storage.invalidateSession(tokenHash);
    }

    res.json({ message: 'Logout successful' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get current user profile
router.get('/me', authenticateToken, async (req: AuthenticatedRequest, res) => {
  try {
    const user = req.user!;
    
    // Get subscription info if user tier is not free
    let subscription = null;
    if (user.tier !== 'free') {
      subscription = await storage.getUserSubscription(user.id);
    }

    // Get admin role if user is admin
    let adminRole = null;
    if (user.role === 'admin') {
      adminRole = await storage.getAdminRole(user.id);
    }

    res.json({
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        tier: user.tier,
        profileImageUrl: user.profileImageUrl,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin,
      },
      subscription,
      adminRole,
    });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Update user profile
router.put('/me', authenticateToken, async (req: AuthenticatedRequest, res) => {
  try {
    const updates = req.body;
    const allowedUpdates = ['firstName', 'lastName', 'profileImageUrl'];
    
    const filteredUpdates = Object.keys(updates)
      .filter(key => allowedUpdates.includes(key))
      .reduce((obj: any, key) => {
        obj[key] = updates[key];
        return obj;
      }, {});

    if (Object.keys(filteredUpdates).length === 0) {
      return res.status(400).json({ message: 'No valid updates provided' });
    }

    const updatedUser = await storage.updateUser(req.user!.id, filteredUpdates);

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: updatedUser.id,
        email: updatedUser.email,
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        role: updatedUser.role,
        tier: updatedUser.tier,
        profileImageUrl: updatedUser.profileImageUrl,
      },
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Admin: Create admin role
router.post('/admin/create-admin', authenticateToken, requireAdmin(['super_admin']), async (req: AuthenticatedRequest, res) => {
  try {
    const { userId, adminType, assignedRegions } = req.body;

    // Validate admin type
    const validAdminTypes = [
      'super_admin', 'marketplace_admin', 'tv_admin', 'research_admin',
      'language_admin', 'correspondent_admin', 'true_identity_admin',
      'finance_admin', 'support_agent'
    ];

    if (!validAdminTypes.includes(adminType)) {
      return res.status(400).json({ message: 'Invalid admin type' });
    }

    // Check if user exists
    const user = await storage.getUserById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update user role to admin
    await storage.updateUser(userId, { role: 'admin' });

    // Create admin role
    const adminRole = await storage.createAdminRole({
      userId,
      adminType,
      assignedRegions,
    });

    // Log admin action
    await storage.logAdminAction({
      adminId: req.user!.id,
      action: 'create_admin_role',
      targetType: 'user',
      targetId: userId,
      details: { adminType, assignedRegions },
      ipAddress: req.ip,
    });

    res.status(201).json({
      message: 'Admin role created successfully',
      adminRole,
    });
  } catch (error) {
    console.error('Create admin error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Admin: Get admin logs
router.get('/admin/logs', authenticateToken, requireAdmin(), async (req: AuthenticatedRequest, res) => {
  try {
    const { limit } = req.query;
    const logs = await storage.getAdminLogs(undefined, limit ? parseInt(limit as string) : 100);

    res.json({ logs });
  } catch (error) {
    console.error('Get admin logs error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export { router as authRoutes };