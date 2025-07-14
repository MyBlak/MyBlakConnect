import { User } from "@shared/schema";

// Tier-based access control system for MyBlak platforms
export interface TierFeatures {
  tv: string[];
  marketplace: string[];
  research: string[];
  language: string[];
  correspondents: string[];
  true_identity: string[];
}

export interface TierLimits {
  dailyDownloads: number;
  monthlyUploads: number;
  storageQuota: number; // in GB
  premiumContent: boolean;
  genealogyDepth: number; // generations for True Identity
  languageCourses: number;
  researchPapers: number;
}

// Define tier access permissions
export const TIER_PERMISSIONS: Record<string, { features: TierFeatures; limits: TierLimits }> = {
  free: {
    features: {
      tv: ["browse", "watch_basic", "like", "comment"],
      marketplace: ["browse", "purchase", "basic_search"],
      research: ["browse_abstracts", "basic_search"],
      language: ["basic_lessons", "pronunciation_guide"],
      correspondents: ["read_stories", "basic_submissions"],
      true_identity: ["browse_countries", "basic_cultural_info"]
    },
    limits: {
      dailyDownloads: 3,
      monthlyUploads: 5,
      storageQuota: 0.5,
      premiumContent: false,
      genealogyDepth: 2,
      languageCourses: 2,
      researchPapers: 5
    }
  },
  basic: {
    features: {
      tv: ["browse", "watch_basic", "watch_premium", "like", "comment", "playlist"],
      marketplace: ["browse", "purchase", "advanced_search", "wishlist", "reviews"],
      research: ["full_papers", "advanced_search", "citations", "bookmark"],
      language: ["full_courses", "certificates", "progress_tracking", "cultural_context"],
      correspondents: ["submit_stories", "earnings_basic"],
      true_identity: ["detailed_regions", "cultural_practices", "family_search"]
    },
    limits: {
      dailyDownloads: 10,
      monthlyUploads: 20,
      storageQuota: 2,
      premiumContent: true,
      genealogyDepth: 5,
      languageCourses: 10,
      researchPapers: 25
    }
  },
  premium: {
    features: {
      tv: ["all_content", "offline_download", "exclusive_premieres", "director_commentary"],
      marketplace: ["seller_tools", "analytics", "priority_support", "bulk_operations"],
      research: ["academic_tools", "peer_review", "collaboration", "advanced_analytics"],
      language: ["all_languages", "live_tutoring", "gamification", "community_challenges"],
      correspondents: ["premium_submissions", "enhanced_earnings", "assignment_priorities"],
      true_identity: ["genealogy_tools", "dna_integration", "family_tree_builder", "oral_history"]
    },
    limits: {
      dailyDownloads: 50,
      monthlyUploads: 100,
      storageQuota: 10,
      premiumContent: true,
      genealogyDepth: 10,
      languageCourses: -1, // unlimited
      researchPapers: 100
    }
  },
  legacy_plus: {
    features: {
      tv: ["all_premium_features", "beta_access", "content_creation_tools"],
      marketplace: ["enterprise_tools", "white_label", "api_access"],
      research: ["archival_access", "digitization_tools", "publication_support"],
      language: ["dialect_preservation", "language_creation_tools", "translation_api"],
      correspondents: ["documentary_projects", "media_partnerships", "revenue_sharing"],
      true_identity: ["ancestral_mapping", "heritage_documentation", "legacy_preservation"]
    },
    limits: {
      dailyDownloads: -1, // unlimited
      monthlyUploads: -1, // unlimited
      storageQuota: 100,
      premiumContent: true,
      genealogyDepth: -1, // unlimited
      languageCourses: -1, // unlimited
      researchPapers: -1 // unlimited
    }
  }
};

export function hasFeatureAccess(user: User, platform: string, feature: string): boolean {
  const userTier = user.tier || 'free';
  const tierConfig = TIER_PERMISSIONS[userTier];
  
  if (!tierConfig) return false;
  
  const platformFeatures = tierConfig.features[platform as keyof TierFeatures];
  return platformFeatures ? platformFeatures.includes(feature) : false;
}

export function checkTierLimit(user: User, limitType: keyof TierLimits, currentUsage: number): boolean {
  const userTier = user.tier || 'free';
  const tierConfig = TIER_PERMISSIONS[userTier];
  
  if (!tierConfig) return false;
  
  const limit = tierConfig.limits[limitType];
  return limit === -1 || currentUsage < limit;
}

export function getTierFeatures(tier: string): TierFeatures | null {
  const tierConfig = TIER_PERMISSIONS[tier];
  return tierConfig ? tierConfig.features : null;
}

export function getTierLimits(tier: string): TierLimits | null {
  const tierConfig = TIER_PERMISSIONS[tier];
  return tierConfig ? tierConfig.limits : null;
}

// Content access middleware
export function requireTierAccess(requiredTier: string) {
  return (req: any, res: any, next: any) => {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const userTier = user.tier || 'free';
    const tierHierarchy = ['free', 'basic', 'premium', 'legacy_plus'];
    const userTierLevel = tierHierarchy.indexOf(userTier);
    const requiredTierLevel = tierHierarchy.indexOf(requiredTier);

    if (userTierLevel < requiredTierLevel) {
      return res.status(403).json({ 
        message: "Upgrade required", 
        currentTier: userTier,
        requiredTier,
        upgradeUrl: "/upgrade"
      });
    }

    next();
  };
}

// Platform-specific access checks
export function requirePlatformFeature(platform: string, feature: string) {
  return (req: any, res: any, next: any) => {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ message: "Authentication required" });
    }

    if (!hasFeatureAccess(user, platform, feature)) {
      return res.status(403).json({ 
        message: "Feature not available in your tier", 
        platform,
        feature,
        currentTier: user.tier,
        upgradeUrl: "/upgrade"
      });
    }

    next();
  };
}

export default {
  TIER_PERMISSIONS,
  hasFeatureAccess,
  checkTierLimit,
  getTierFeatures,
  getTierLimits,
  requireTierAccess,
  requirePlatformFeature
};