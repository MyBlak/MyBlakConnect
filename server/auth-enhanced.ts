import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import type { Request, Response, NextFunction } from "express";
import type { User } from "@shared/schema-enhanced";

// JWT secret - in production this should be from environment
const JWT_SECRET = process.env.JWT_SECRET || "your-super-secret-jwt-key-for-myblak-2025";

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

// Password hashing
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return await bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return await bcrypt.compare(password, hashedPassword);
}

// JWT token generation
export function generateToken(userId: string, email?: string, role?: string, tier?: string): string {
  const payload: Partial<JWTPayload> = {
    userId,
    email: email || "",
    role: role || "user",
    tier: tier || "basic"
  };

  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: "7d", // Token expires in 7 days
    issuer: "myblak-platform",
    audience: "myblak-users"
  });
}

// JWT token verification
export function verifyToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET, {
      issuer: "myblak-platform",
      audience: "myblak-users"
    }) as JWTPayload;
    return decoded;
  } catch (error) {
    console.error("Token verification failed:", error);
    return null;
  }
}

// Authentication middleware
export const authenticateToken = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({ message: "Access token required" });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    // Attach user info to request (minimal info from token)
    req.user = {
      id: decoded.userId,
      email: decoded.email,
      role: decoded.role,
      tier: decoded.tier,
    } as User;

    next();
  } catch (error) {
    console.error("Authentication error:", error);
    return res.status(401).json({ message: "Authentication failed" });
  }
};

// Role-based authorization
export const requireRole = (allowedRoles: string[]) => {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required" });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: "Insufficient permissions",
        required: allowedRoles,
        current: req.user.role
      });
    }

    next();
  };
};

// Tier-based authorization
export const requireTier = (minimumTier: string) => {
  const tierHierarchy = {
    "basic": 1,
    "premium": 2,
    "pro": 3,
    "elite": 4
  };

  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const userTierLevel = tierHierarchy[req.user.tier as keyof typeof tierHierarchy] || 0;
    const requiredTierLevel = tierHierarchy[minimumTier as keyof typeof tierHierarchy] || 0;

    if (userTierLevel < requiredTierLevel) {
      return res.status(403).json({ 
        message: "Tier upgrade required",
        required: minimumTier,
        current: req.user.tier
      });
    }

    next();
  };
};

// Admin authorization
export const requireAdmin = (adminTypes?: string[]) => {
  return async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ message: "Authentication required" });
    }

    // Check if user has admin role
    const adminRoles = ["admin", "super_admin", "platform_admin", "content_moderator"];
    if (!adminRoles.includes(req.user.role)) {
      return res.status(403).json({ message: "Admin access required" });
    }

    // If specific admin types are required, check them
    if (adminTypes && adminTypes.length > 0) {
      if (!adminTypes.includes(req.user.role)) {
        return res.status(403).json({ 
          message: "Specific admin privileges required",
          required: adminTypes,
          current: req.user.role
        });
      }
    }

    next();
  };
};

// Feature access control
export function hasFeatureAccess(userTier: string, feature: string): boolean {
  const featureMatrix = {
    "basic": ["tv_watch", "research_read", "marketplace_browse", "community_read"],
    "premium": ["tv_watch", "tv_download", "research_read", "research_download", "marketplace_browse", "marketplace_buy", "community_read", "community_post"],
    "pro": ["tv_watch", "tv_download", "tv_upload", "research_read", "research_download", "research_submit", "marketplace_browse", "marketplace_buy", "marketplace_sell", "community_read", "community_post", "community_moderate"],
    "elite": ["all_features"]
  };

  const userFeatures = featureMatrix[userTier as keyof typeof featureMatrix] || [];
  return userFeatures.includes("all_features") || userFeatures.includes(feature);
}

// Rate limiting helper
export const createRateLimit = (windowMs: number, max: number) => {
  const requests = new Map();

  return (req: Request, res: Response, next: NextFunction) => {
    const key = req.ip;
    const now = Date.now();
    const windowStart = now - windowMs;

    // Clean old entries
    for (const [ip, timestamps] of requests.entries()) {
      requests.set(ip, timestamps.filter((time: number) => time > windowStart));
      if (requests.get(ip).length === 0) {
        requests.delete(ip);
      }
    }

    // Check current requests
    const userRequests = requests.get(key) || [];
    if (userRequests.length >= max) {
      return res.status(429).json({ 
        message: "Too many requests",
        retryAfter: Math.ceil(windowMs / 1000)
      });
    }

    // Add current request
    userRequests.push(now);
    requests.set(key, userRequests);

    next();
  };
};

// Validation helpers
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push("Password must be at least 8 characters long");
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push("Password must contain at least one uppercase letter");
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push("Password must contain at least one lowercase letter");
  }
  
  if (!/\d/.test(password)) {
    errors.push("Password must contain at least one number");
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push("Password must contain at least one special character");
  }

  return {
    valid: errors.length === 0,
    errors
  };
};

// Security headers middleware
export const securityHeaders = (req: Request, res: Response, next: NextFunction) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' https:;");
  next();
};