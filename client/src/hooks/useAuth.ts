import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { apiRequest } from '@/lib/queryClient';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'user' | 'seller' | 'correspondent' | 'admin';
  tier: 'free' | 'basic' | 'premium' | 'legacy';
  profileImageUrl?: string;
  createdAt: string;
  lastLogin?: string;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  hasRole: (role: string) => boolean;
  hasTier: (tier: string) => boolean;
  hasFeatureAccess: (feature: string) => boolean;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: 'user' | 'seller' | 'correspondent';
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Feature access matrix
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

  useEffect(() => {
    // Check for existing token in localStorage
    const storedToken = localStorage.getItem('auth_token');
    if (storedToken) {
      setToken(storedToken);
      fetchUserProfile(storedToken);
    } else {
      setIsLoading(false);
    }
  }, []);

  const fetchUserProfile = async (authToken: string) => {
    try {
      const response = await fetch('/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${authToken}`,
        },
      });

      if (response.ok) {
        const data = await response.json();
        setUser(data.user);
      } else {
        // Token is invalid, remove it
        localStorage.removeItem('auth_token');
        setToken(null);
      }
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
      localStorage.removeItem('auth_token');
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Login failed');
      }

      const data = await response.json();
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('auth_token', data.token);
    } catch (error) {
      throw error;
    }
  };

  const register = async (registerData: RegisterData) => {
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(registerData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Registration failed');
      }

      const data = await response.json();
      setUser(data.user);
      setToken(data.token);
      localStorage.setItem('auth_token', data.token);
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      if (token) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      setToken(null);
      localStorage.removeItem('auth_token');
    }
  };

  const updateProfile = async (updates: Partial<User>) => {
    try {
      const response = await fetch('/api/auth/me', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(updates),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Profile update failed');
      }

      const data = await response.json();
      setUser(data.user);
    } catch (error) {
      throw error;
    }
  };

  const hasRole = (role: string): boolean => {
    return user?.role === role;
  };

  const hasTier = (tier: string): boolean => {
    const tierHierarchy = { free: 0, basic: 1, premium: 2, legacy: 3 };
    const userTierLevel = tierHierarchy[user?.tier as keyof typeof tierHierarchy] || 0;
    const requiredTierLevel = tierHierarchy[tier as keyof typeof tierHierarchy] || 0;
    return userTierLevel >= requiredTierLevel;
  };

  const hasFeatureAccess = (feature: string): boolean => {
    if (!user) return false;
    const allowedTiers = featureMatrix[feature] || [];
    return allowedTiers.includes(user.tier);
  };

  const value: AuthContextType = {
    user,
    token,
    isLoading,
    login,
    register,
    logout,
    updateProfile,
    hasRole,
    hasTier,
    hasFeatureAccess,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}