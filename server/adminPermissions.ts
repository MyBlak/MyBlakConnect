// Admin role definitions and permissions configuration
export const ADMIN_ROLES = {
  SUPER_ADMIN: 'super_admin',
  MARKETPLACE_ADMIN: 'marketplace_admin',
  TV_CONTENT_ADMIN: 'tv_content_admin',
  RESEARCH_ADMIN: 'research_admin',
  LANGUAGE_ADMIN: 'language_admin',
  CORRESPONDENT_ADMIN: 'correspondent_admin',
  TRUE_IDENTITY_ADMIN: 'true_identity_admin',
  FINANCE_ADMIN: 'finance_admin',
  SUPPORT_AGENT: 'support_agent',
} as const;

export type AdminRole = typeof ADMIN_ROLES[keyof typeof ADMIN_ROLES];

// Platform identifiers
export const PLATFORMS = {
  MARKETPLACE: 'marketplace',
  TV: 'tv',
  RESEARCH: 'research',
  LANGUAGE: 'language',
  CORRESPONDENTS: 'correspondents',
  TRUE_IDENTITY: 'true_identity',
  FINANCE: 'finance',
  USERS: 'users',
  SETTINGS: 'settings',
} as const;

export type Platform = typeof PLATFORMS[keyof typeof PLATFORMS];

// Permission actions
export const PERMISSIONS = {
  VIEW: 'view',
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  APPROVE: 'approve',
  PUBLISH: 'publish',
  MANAGE_USERS: 'manage_users',
  MANAGE_PAYMENTS: 'manage_payments',
  EXPORT_DATA: 'export_data',
  SYSTEM_SETTINGS: 'system_settings',
} as const;

export type Permission = typeof PERMISSIONS[keyof typeof PERMISSIONS];

// Role permission mappings
export const ROLE_PERMISSIONS: Record<AdminRole, {
  platforms: Platform[];
  permissions: Record<Platform, Permission[]>;
  description: string;
}> = {
  [ADMIN_ROLES.SUPER_ADMIN]: {
    platforms: Object.values(PLATFORMS),
    permissions: {
      [PLATFORMS.MARKETPLACE]: Object.values(PERMISSIONS),
      [PLATFORMS.TV]: Object.values(PERMISSIONS),
      [PLATFORMS.RESEARCH]: Object.values(PERMISSIONS),
      [PLATFORMS.LANGUAGE]: Object.values(PERMISSIONS),
      [PLATFORMS.CORRESPONDENTS]: Object.values(PERMISSIONS),
      [PLATFORMS.TRUE_IDENTITY]: Object.values(PERMISSIONS),
      [PLATFORMS.FINANCE]: Object.values(PERMISSIONS),
      [PLATFORMS.USERS]: Object.values(PERMISSIONS),
      [PLATFORMS.SETTINGS]: Object.values(PERMISSIONS),
    },
    description: 'Full control of the MyBlak ecosystem. Can manage all users, platforms, content, and settings.',
  },
  
  [ADMIN_ROLES.MARKETPLACE_ADMIN]: {
    platforms: [PLATFORMS.MARKETPLACE],
    permissions: {
      [PLATFORMS.MARKETPLACE]: [
        PERMISSIONS.VIEW,
        PERMISSIONS.CREATE,
        PERMISSIONS.UPDATE,
        PERMISSIONS.DELETE,
        PERMISSIONS.APPROVE,
        PERMISSIONS.PUBLISH,
        PERMISSIONS.MANAGE_USERS,
        PERMISSIONS.EXPORT_DATA,
      ],
      [PLATFORMS.TV]: [],
      [PLATFORMS.RESEARCH]: [],
      [PLATFORMS.LANGUAGE]: [],
      [PLATFORMS.CORRESPONDENTS]: [],
      [PLATFORMS.TRUE_IDENTITY]: [],
      [PLATFORMS.FINANCE]: [PERMISSIONS.VIEW], // Can view financial data related to marketplace
      [PLATFORMS.USERS]: [PERMISSIONS.VIEW], // Can view vendor profiles
      [PLATFORMS.SETTINGS]: [],
    },
    description: 'Manages sellers, product listings, approvals, disputes, and earnings.',
  },
  
  [ADMIN_ROLES.TV_CONTENT_ADMIN]: {
    platforms: [PLATFORMS.TV],
    permissions: {
      [PLATFORMS.MARKETPLACE]: [],
      [PLATFORMS.TV]: [
        PERMISSIONS.VIEW,
        PERMISSIONS.CREATE,
        PERMISSIONS.UPDATE,
        PERMISSIONS.DELETE,
        PERMISSIONS.PUBLISH,
        PERMISSIONS.APPROVE,
        PERMISSIONS.EXPORT_DATA,
      ],
      [PLATFORMS.RESEARCH]: [PERMISSIONS.VIEW], // Can view research for content creation
      [PLATFORMS.LANGUAGE]: [],
      [PLATFORMS.CORRESPONDENTS]: [PERMISSIONS.VIEW], // Can view correspondent content
      [PLATFORMS.TRUE_IDENTITY]: [],
      [PLATFORMS.FINANCE]: [],
      [PLATFORMS.USERS]: [PERMISSIONS.VIEW], // Can view content creators
      [PLATFORMS.SETTINGS]: [],
    },
    description: 'Uploads, schedules, and moderates TV content. Manages video tags and subscriptions.',
  },
  
  [ADMIN_ROLES.RESEARCH_ADMIN]: {
    platforms: [PLATFORMS.RESEARCH],
    permissions: {
      [PLATFORMS.MARKETPLACE]: [],
      [PLATFORMS.TV]: [],
      [PLATFORMS.RESEARCH]: [
        PERMISSIONS.VIEW,
        PERMISSIONS.CREATE,
        PERMISSIONS.UPDATE,
        PERMISSIONS.DELETE,
        PERMISSIONS.APPROVE,
        PERMISSIONS.PUBLISH,
        PERMISSIONS.MANAGE_USERS,
        PERMISSIONS.EXPORT_DATA,
      ],
      [PLATFORMS.LANGUAGE]: [],
      [PLATFORMS.CORRESPONDENTS]: [],
      [PLATFORMS.TRUE_IDENTITY]: [PERMISSIONS.VIEW, PERMISSIONS.UPDATE], // Can contribute to identity content
      [PLATFORMS.FINANCE]: [],
      [PLATFORMS.USERS]: [PERMISSIONS.VIEW], // Can view researcher profiles
      [PLATFORMS.SETTINGS]: [],
    },
    description: 'Reviews submitted research, publishes verified entries, and manages contributor access.',
  },
  
  [ADMIN_ROLES.LANGUAGE_ADMIN]: {
    platforms: [PLATFORMS.LANGUAGE],
    permissions: {
      [PLATFORMS.MARKETPLACE]: [],
      [PLATFORMS.TV]: [],
      [PLATFORMS.RESEARCH]: [PERMISSIONS.VIEW], // Can reference research
      [PLATFORMS.LANGUAGE]: [
        PERMISSIONS.VIEW,
        PERMISSIONS.CREATE,
        PERMISSIONS.UPDATE,
        PERMISSIONS.DELETE,
        PERMISSIONS.APPROVE,
        PERMISSIONS.PUBLISH,
        PERMISSIONS.MANAGE_USERS,
        PERMISSIONS.EXPORT_DATA,
      ],
      [PLATFORMS.CORRESPONDENTS]: [],
      [PLATFORMS.TRUE_IDENTITY]: [],
      [PLATFORMS.FINANCE]: [],
      [PLATFORMS.USERS]: [PERMISSIONS.VIEW], // Can view instructor profiles
      [PLATFORMS.SETTINGS]: [],
    },
    description: 'Approves and manages language content, quizzes, and instructor contributions.',
  },
  
  [ADMIN_ROLES.CORRESPONDENT_ADMIN]: {
    platforms: [PLATFORMS.CORRESPONDENTS],
    permissions: {
      [PLATFORMS.MARKETPLACE]: [],
      [PLATFORMS.TV]: [PERMISSIONS.CREATE], // Can submit content to TV
      [PLATFORMS.RESEARCH]: [],
      [PLATFORMS.LANGUAGE]: [],
      [PLATFORMS.CORRESPONDENTS]: [
        PERMISSIONS.VIEW,
        PERMISSIONS.CREATE,
        PERMISSIONS.UPDATE,
        PERMISSIONS.DELETE,
        PERMISSIONS.APPROVE,
        PERMISSIONS.PUBLISH,
        PERMISSIONS.MANAGE_USERS,
        PERMISSIONS.MANAGE_PAYMENTS,
        PERMISSIONS.EXPORT_DATA,
      ],
      [PLATFORMS.TRUE_IDENTITY]: [PERMISSIONS.CREATE], // Can contribute stories
      [PLATFORMS.FINANCE]: [PERMISSIONS.VIEW], // Can view payout info
      [PLATFORMS.USERS]: [PERMISSIONS.VIEW, PERMISSIONS.UPDATE], // Can verify contributors
      [PLATFORMS.SETTINGS]: [],
    },
    description: 'Reviews story/media submissions, verifies contributor accounts, and processes payouts.',
  },
  
  [ADMIN_ROLES.TRUE_IDENTITY_ADMIN]: {
    platforms: [PLATFORMS.TRUE_IDENTITY],
    permissions: {
      [PLATFORMS.MARKETPLACE]: [PERMISSIONS.VIEW], // Can link to vendors
      [PLATFORMS.TV]: [PERMISSIONS.VIEW], // Can link to content
      [PLATFORMS.RESEARCH]: [PERMISSIONS.VIEW], // Can reference research
      [PLATFORMS.LANGUAGE]: [PERMISSIONS.VIEW], // Can link to language content
      [PLATFORMS.CORRESPONDENTS]: [PERMISSIONS.VIEW], // Can use stories
      [PLATFORMS.TRUE_IDENTITY]: [
        PERMISSIONS.VIEW,
        PERMISSIONS.CREATE,
        PERMISSIONS.UPDATE,
        PERMISSIONS.DELETE,
        PERMISSIONS.APPROVE,
        PERMISSIONS.PUBLISH,
        PERMISSIONS.EXPORT_DATA,
      ],
      [PLATFORMS.FINANCE]: [],
      [PLATFORMS.USERS]: [PERMISSIONS.VIEW],
      [PLATFORMS.SETTINGS]: [],
    },
    description: 'Curates and approves content tied to town/village profiles, local monarchies, and migration histories.',
  },
  
  [ADMIN_ROLES.FINANCE_ADMIN]: {
    platforms: [PLATFORMS.FINANCE],
    permissions: {
      [PLATFORMS.MARKETPLACE]: [PERMISSIONS.VIEW, PERMISSIONS.MANAGE_PAYMENTS],
      [PLATFORMS.TV]: [PERMISSIONS.VIEW, PERMISSIONS.MANAGE_PAYMENTS],
      [PLATFORMS.RESEARCH]: [],
      [PLATFORMS.LANGUAGE]: [PERMISSIONS.VIEW],
      [PLATFORMS.CORRESPONDENTS]: [PERMISSIONS.VIEW, PERMISSIONS.MANAGE_PAYMENTS],
      [PLATFORMS.TRUE_IDENTITY]: [],
      [PLATFORMS.FINANCE]: Object.values(PERMISSIONS),
      [PLATFORMS.USERS]: [PERMISSIONS.VIEW, PERMISSIONS.UPDATE], // Can update payment info
      [PLATFORMS.SETTINGS]: [PERMISSIONS.VIEW, PERMISSIONS.UPDATE], // Can manage payment settings
    },
    description: 'Manages payouts, subscription plans, vendor withdrawals, and payment gateway settings.',
  },
  
  [ADMIN_ROLES.SUPPORT_AGENT]: {
    platforms: [PLATFORMS.USERS],
    permissions: {
      [PLATFORMS.MARKETPLACE]: [PERMISSIONS.VIEW],
      [PLATFORMS.TV]: [PERMISSIONS.VIEW],
      [PLATFORMS.RESEARCH]: [PERMISSIONS.VIEW],
      [PLATFORMS.LANGUAGE]: [PERMISSIONS.VIEW],
      [PLATFORMS.CORRESPONDENTS]: [PERMISSIONS.VIEW],
      [PLATFORMS.TRUE_IDENTITY]: [PERMISSIONS.VIEW],
      [PLATFORMS.FINANCE]: [],
      [PLATFORMS.USERS]: [PERMISSIONS.VIEW, PERMISSIONS.UPDATE], // Can assist users
      [PLATFORMS.SETTINGS]: [],
    },
    description: 'Has limited access to handle flagged content, resolve disputes, and assist users.',
  },
};

// Helper function to check if a user has permission
export function hasPermission(
  adminRole: AdminRole | null,
  platform: Platform,
  permission: Permission
): boolean {
  if (!adminRole) return false;
  
  const roleConfig = ROLE_PERMISSIONS[adminRole];
  if (!roleConfig) return false;
  
  const platformPermissions = roleConfig.permissions[platform];
  return platformPermissions?.includes(permission) || false;
}

// Helper function to get accessible platforms for a role
export function getAccessiblePlatforms(adminRole: AdminRole | null): Platform[] {
  if (!adminRole) return [];
  
  const roleConfig = ROLE_PERMISSIONS[adminRole];
  if (!roleConfig) return [];
  
  // Super admin gets all platforms plus dashboard
  if (adminRole === ADMIN_ROLES.SUPER_ADMIN) {
    // Use Set to ensure unique values
    const allPlatforms = new Set(['dashboard', ...Object.values(PLATFORMS)]);
    return Array.from(allPlatforms) as Platform[];
  }
  
  // Return platforms where the admin has at least VIEW permission
  const platforms = Object.entries(roleConfig.permissions)
    .filter(([_, permissions]) => permissions.length > 0)
    .map(([platform]) => platform as Platform);
    
  // Always include dashboard for all admins
  return ['dashboard', ...platforms] as Platform[];
}

// Helper function to check if admin can access a specific route
export function canAccessRoute(adminRole: AdminRole | null, route: string): boolean {
  if (!adminRole) return false;
  
  // Super admin can access everything
  if (adminRole === ADMIN_ROLES.SUPER_ADMIN) return true;
  
  // Map routes to platforms
  const routePlatformMap: Record<string, Platform> = {
    '/admin/marketplace': PLATFORMS.MARKETPLACE,
    '/admin/tv-content': PLATFORMS.TV,
    '/admin/research': PLATFORMS.RESEARCH,
    '/admin/languages': PLATFORMS.LANGUAGE,
    '/admin/correspondents': PLATFORMS.CORRESPONDENTS,
    '/admin/true-identity': PLATFORMS.TRUE_IDENTITY,
    '/admin/finance': PLATFORMS.FINANCE,
    '/admin/users': PLATFORMS.USERS,
    '/admin/settings': PLATFORMS.SETTINGS,
  };
  
  // Extract base route
  const baseRoute = Object.keys(routePlatformMap).find(r => route.startsWith(r));
  if (!baseRoute) return false;
  
  const platform = routePlatformMap[baseRoute];
  return hasPermission(adminRole, platform, PERMISSIONS.VIEW);
}