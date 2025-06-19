import React, { useState, useEffect, createContext, useContext, ReactNode } from 'react';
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
  isAuthenticated: boolean;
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

const TIER_HIERARCHY = {
  'free': 0,
  'basic': 1,
  'premium': 2,
  'legacy': 3
};

const FEATURE_ACCESS = {
  'marketplace_sell': ['seller', 'admin'],
  'admin_panel': ['admin'],
  'correspondent_submit': ['correspondent', 'admin'],
  'premium_content': ['premium', 'legacy'],
  'basic_features': ['basic', 'premium', 'legacy']
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('auth_token');
    if (storedToken) {
      setToken(storedToken);
      fetchUser(storedToken);
    } else {
      setIsLoading(false);
    }
  }, []);

  const fetchUser = async (authToken: string) => {
    try {
      const userData = await apiRequest('GET', '/api/auth/me', undefined, {
        'Authorization': `Bearer ${authToken}`
      });
      setUser(userData);
    } catch (error) {
      console.error('Failed to fetch user:', error);
      localStorage.removeItem('auth_token');
      setToken(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);
      const responseData = await apiRequest('POST', '/api/auth/login', {
        email,
        password
      });
      
      const { token: newToken, user: userData } = responseData;
      setToken(newToken);
      setUser(userData);
      localStorage.setItem('auth_token', newToken);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (registerData: RegisterData) => {
    try {
      setIsLoading(true);
      const responseData = await apiRequest('POST', '/api/auth/register', registerData);
      
      const { token: newToken, user: userData } = responseData;
      setToken(newToken);
      setUser(userData);
      localStorage.setItem('auth_token', newToken);
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('auth_token');
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!token) throw new Error('Not authenticated');
    
    try {
      const userData = await apiRequest('PUT', '/api/auth/me', updates, {
        'Authorization': `Bearer ${token}`
      });
      setUser(userData);
    } catch (error) {
      console.error('Profile update failed:', error);
      throw error;
    }
  };

  const hasRole = (role: string): boolean => {
    return user?.role === role || user?.role === 'admin';
  };

  const hasTier = (tier: string): boolean => {
    if (!user) return false;
    const userTierLevel = TIER_HIERARCHY[user.tier as keyof typeof TIER_HIERARCHY];
    const requiredTierLevel = TIER_HIERARCHY[tier as keyof typeof TIER_HIERARCHY];
    return userTierLevel >= requiredTierLevel;
  };

  const hasFeatureAccess = (feature: string): boolean => {
    if (!user) return false;
    const allowedRoles = FEATURE_ACCESS[feature as keyof typeof FEATURE_ACCESS];
    if (!allowedRoles) return false;
    return allowedRoles.includes(user.role) || hasTier(user.tier);
  };

  const value: AuthContextType = {
    user,
    token,
    isLoading,
    isAuthenticated: !!user,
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