import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { Request, Response, NextFunction } from 'express';
import { storage } from './storage';
import { User } from '@shared/schema';
import { 
  hasPermission, 
  canAccessRoute, 
  getAccessiblePlatforms,
  ADMIN_ROLES,
  PLATFORMS,
  PERMISSIONS,
  type AdminRole,
  type Platform,
  type Permission
} from './adminPermissions';

const JWT_SECRET = process.env.JWT_SECRET || 'myblak-super-secret-key-change-in-production';
const JWT_EXPIRES_IN = '7d';

export interface AuthenticatedRequest extends Request {
  user?: User;
}

export interface JWTPayload {
  userId: string;
  email: string;
  role: string;
  tier: string;
  iat: number;
  exp: number;
}

// Hash password
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

// Compare password
export async function comparePassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

// Generate JWT token
export function generateToken(user: User): string {
  const payload: Omit<JWTPayload, 'iat' | 'exp'> = {
    userId: user.id,
    email: user.email!,
    role: user.role!,
    tier: user.tier!,
  };
  
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

// Verify JWT token
export function verifyToken(token: string): JWTPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as JWTPayload;
  } catch (error) {
    console.error("JWT verification error:", error);
    return null;
  }
}

// Authentication middleware
export const authenticateToken = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  console.log("Auth header:", authHeader);
  console.log("Extracted token:", token ? token.substring(0, 20) + "..." : "none");

  if (!token) {
    console.log("No token provided in request");
    return res.status(401).json({ message: 'Access token required' });
  }

  const payload = verifyToken(token);
  if (!payload) {
    console.log("Token verification failed for token:", token.substring(0, 20) + "...");
    return res.status(403).json({ message: 'Invalid or expired token' });
  }

  try {
    console.log("Looking up user with ID:", payload.userId);
    const user = await storage.getUserById(payload.userId);
    if (!user) {
      console.log("User not found for ID:", payload.userId);
      return res.status(403).json({ message: 'User not found or inactive' });
    }

    console.log("Token authenticated for user:", user.email, "Role:", user.role);
    req.user = user;
    next();
  } catch (error) {
    console.error("Authentication database error:", error);
    console.error("Error details:", error instanceof Error ? error.message : error);
    return res.status(500).json({ message: 'Authentication error' });
  }
};

// Role-based authorization middleware
export const requireRole = (allowedRoles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    if (!allowedRoles.includes(req.user.role!)) {
      return res.status(403).json({ message: 'Insufficient permissions' });
    }

    next();
  };
};

// Tier-based authorization middleware
export const requireTier = (minimumTier: string) => {
  const tierHierarchy = { free: 0, basic: 1, premium: 2, legacy: 3 };
  
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const userTierLevel = tierHierarchy[req.user.tier as keyof typeof tierHierarchy] || 0;
    const requiredTierLevel = tierHierarchy[minimumTier as keyof typeof tierHierarchy] || 0;

    if (userTierLevel < requiredTierLevel) {
      return res.status(403).json({ 
        message: 'Upgrade required', 
        requiredTier: minimumTier,
        currentTier: req.user.tier 
      });
    }

    next();
  };
};

// Admin authorization middleware
export const requireAdmin = (adminTypes?: string[]) => {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        console.log("No user in request for admin check");
        return res.status(401).json({ message: "Authentication required" });
      }

      console.log("Admin check for user:", req.user.email, "Role:", req.user.role);

      // Check if user has admin role - include both 'admin' and 'super_admin'
      const adminRoles = ['admin', 'super_admin'];
      if (!adminRoles.includes(req.user.role)) {
        console.log("User does not have admin role. User role:", req.user.role);
        return res.status(403).json({ message: "Admin access required" });
      }

      // Get admin role details
      const adminRole = await storage.getAdminRole(req.user.id);

      // Super admin has access to everything
      if (req.user.role === 'super_admin' || adminRole?.adminType === ADMIN_ROLES.SUPER_ADMIN) {
        console.log("Super admin access granted for user:", req.user.email);
        return next();
      }

      // For regular admins, check specific admin types if required
      if (adminTypes && adminTypes.length > 0) {
        if (!adminRole || !adminTypes.includes(adminRole.adminType)) {
          console.log("User does not have required admin type. Required:", adminTypes, "User admin type:", adminRole?.adminType);
          return res.status(403).json({ message: 'Insufficient admin permissions' });
        }
      }

      console.log("Admin access granted for user:", req.user.email);
      next();
    } catch (error) {
      console.error("Admin authorization error:", error);
      return res.status(500).json({ message: "Authorization error" });
    }
  };
};

// Platform-specific admin middleware
export const requirePlatformAccess = (platform: Platform, permission: Permission = PERMISSIONS.VIEW) => {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return res.status(401).json({ message: 'Authentication required' });
      }

      const adminRole = await storage.getAdminRole(req.user.id);
      if (!adminRole) {
        return res.status(403).json({ message: 'Admin access required' });
      }

      if (!hasPermission(adminRole.adminType as AdminRole, platform, permission)) {
        return res.status(403).json({ 
          message: `Insufficient permissions for ${platform} platform. Required: ${permission}` 
        });
      }

      next();
    } catch (error) {
      console.error("Platform access check error:", error);
      return res.status(500).json({ message: "Authorization error" });
    }
  };
};

// Route-based admin middleware
export const requireRouteAccess = () => {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    try {
      if (!req.user) {
        return res.status(401).json({ message: 'Authentication required' });
      }

      const adminRole = await storage.getAdminRole(req.user.id);
      if (!adminRole) {
        return res.status(403).json({ message: 'Admin access required' });
      }

      if (!canAccessRoute(adminRole.adminType as AdminRole, req.path)) {
        return res.status(403).json({ 
          message: `Access denied to ${req.path}` 
        });
      }

      next();
    } catch (error) {
      console.error("Route access check error:", error);
      return res.status(500).json({ message: "Authorization error" });
    }
  };
};

// Helper function to check feature access based on tier
export function hasFeatureAccess(userTier: string, feature: string): boolean {
  const featureMatrix: Record<string, string[]> = {
    marketplace_reviews: ['basic', 'premium', 'legacy'],
    marketplace_wishlist: ['basic', 'premium', 'legacy'],
    marketplace_early_access: ['premium', 'legacy'],
    marketplace_premium_collections: ['legacy'],
    tv_hd_access: ['basic', 'premium', 'legacy'],
    tv_exclusive_docs: ['premium', 'legacy'],
    tv_4k_access: ['legacy'],
    tv_live_sessions: ['legacy'],
    research_unlimited: ['basic', 'premium', 'legacy'],
    research_downloads: ['premium', 'legacy'],
    research_legacy_entries: ['legacy'],
    language_multiple: ['basic', 'premium', 'legacy'],
    language_advanced: ['premium', 'legacy'],
    language_certification: ['legacy'],
    correspondent_comments: ['basic', 'premium', 'legacy'],
    correspondent_behind_scenes: ['premium', 'legacy'],
    correspondent_suggestions: ['legacy'],
    identity_deep_dive: ['basic', 'premium', 'legacy'],
    identity_interactive: ['premium', 'legacy'],
    identity_custom_maps: ['legacy'],
  };

  const allowedTiers = featureMatrix[feature] || [];
  return allowedTiers.includes(userTier);
}