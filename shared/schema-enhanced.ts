import {
  pgTable,
  text,
  varchar,
  timestamp,
  jsonb,
  index,
  boolean,
  integer,
  decimal,
  uuid,
  serial,
  date,
  time,
  real,
  primaryKey,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

// ===== CORE USER MANAGEMENT =====

// Enhanced Users table with comprehensive fields
export const users = pgTable("users", {
  id: varchar("id", { length: 100 }).primaryKey(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  username: varchar("username", { length: 100 }).unique(),
  firstName: varchar("first_name", { length: 100 }),
  lastName: varchar("last_name", { length: 100 }),
  profileImageUrl: varchar("profile_image_url", { length: 500 }),
  role: varchar("role", { length: 50 }).default("user").notNull(), // user, vendor, admin, super_admin
  tier: varchar("tier", { length: 50 }).default("basic").notNull(), // basic, premium, pro
  isActive: boolean("is_active").default(true).notNull(),
  isVerified: boolean("is_verified").default(false).notNull(),
  lastLoginAt: timestamp("last_login_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// User Profiles with cultural background
export const userProfiles = pgTable("user_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  bio: text("bio"),
  culturalBackground: varchar("cultural_background", { length: 100 }),
  languages: jsonb("languages").default([]).notNull(), // Array of languages
  location: varchar("location", { length: 200 }),
  interests: jsonb("interests").default([]).notNull(), // Array of interests
  preferences: jsonb("preferences").default({}).notNull(), // User preferences object
  achievements: jsonb("achievements").default([]).notNull(), // Array of achievements
  socialLinks: jsonb("social_links").default({}).notNull(), // Social media links
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Authentication & Sessions
export const userSessions = pgTable("user_sessions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  tokenHash: varchar("token_hash", { length: 255 }).notNull(),
  userAgent: varchar("user_agent", { length: 500 }),
  ipAddress: varchar("ip_address", { length: 45 }),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Admin roles and permissions
export const adminRoles = pgTable("admin_roles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  adminType: varchar("admin_type", { length: 50 }).notNull(), // super_admin, platform_admin, content_moderator
  permissions: jsonb("permissions").default([]).notNull(), // Array of permissions
  assignedRegions: jsonb("assigned_regions").default([]).notNull(), // Regions they manage
  isActive: boolean("is_active").default(true).notNull(),
  assignedBy: uuid("assigned_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Admin action logs
export const adminLogs = pgTable("admin_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  adminId: uuid("admin_id").references(() => users.id).notNull(),
  action: varchar("action", { length: 100 }).notNull(),
  targetType: varchar("target_type", { length: 50 }),
  targetId: varchar("target_id", { length: 255 }),
  details: jsonb("details").default({}).notNull(),
  ipAddress: varchar("ip_address", { length: 45 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ===== TV PLATFORM =====

// Enhanced TV Content
export const tvContent = pgTable("tv_content", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 300 }).unique().notNull(),
  description: text("description"),
  category: varchar("category", { length: 100 }).notNull(),
  videoUrl: varchar("video_url", { length: 500 }),
  thumbnailUrl: varchar("thumbnail_url", { length: 500 }),
  duration: integer("duration"), // in seconds
  views: integer("views").default(0).notNull(),
  likes: integer("likes").default(0).notNull(),
  rating: real("rating").default(0).notNull(),
  ratingCount: integer("rating_count").default(0).notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  isPremium: boolean("is_premium").default(false).notNull(),
  culturalOrigin: varchar("cultural_origin", { length: 100 }),
  language: varchar("language", { length: 50 }).default("English").notNull(),
  educationalValue: text("educational_value"),
  ageRating: varchar("age_rating", { length: 10 }).default("PG").notNull(),
  releaseYear: integer("release_year"),
  creatorId: uuid("creator_id").references(() => users.id),
  tags: jsonb("tags").default([]).notNull(),
  metadata: jsonb("metadata").default({}).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// TV Content interactions
export const tvInteractions = pgTable("tv_interactions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  contentId: uuid("content_id").references(() => tvContent.id, { onDelete: "cascade" }).notNull(),
  interactionType: varchar("interaction_type", { length: 20 }).notNull(), // like, view, bookmark, share, rate
  rating: integer("rating"), // 1-5 stars for ratings
  watchProgress: integer("watch_progress").default(0), // seconds watched
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ===== MARKETPLACE PLATFORM =====

// Enhanced Vendors
export const vendors = pgTable("vendors", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  businessName: varchar("business_name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 250 }).unique().notNull(),
  description: text("description"),
  culturalHeritage: varchar("cultural_heritage", { length: 100 }),
  originStory: text("origin_story"),
  specializations: jsonb("specializations").default([]).notNull(),
  isVerified: boolean("is_verified").default(false).notNull(),
  verificationLevel: varchar("verification_level", { length: 50 }).default("none"), // none, basic, premium, heritage
  rating: real("rating").default(0).notNull(),
  reviewCount: integer("review_count").default(0).notNull(),
  totalSales: integer("total_sales").default(0).notNull(),
  businessAddress: text("business_address"),
  contactInfo: jsonb("contact_info").default({}).notNull(),
  socialMedia: jsonb("social_media").default({}).notNull(),
  bankingInfo: jsonb("banking_info").default({}).notNull(), // Encrypted
  businessLicense: varchar("business_license", { length: 100 }),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Product Categories with hierarchy
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 120 }).unique().notNull(),
  description: text("description"),
  parentId: integer("parent_id").references(() => categories.id),
  icon: varchar("icon", { length: 100 }),
  culturalContext: text("cultural_context"),
  isActive: boolean("is_active").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Enhanced Products
export const products = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey(),
  vendorId: uuid("vendor_id").references(() => vendors.id, { onDelete: "cascade" }).notNull(),
  categoryId: integer("category_id").references(() => categories.id).notNull(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 250 }).unique().notNull(),
  description: text("description").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  compareAtPrice: decimal("compare_at_price", { precision: 10, scale: 2 }),
  costPrice: decimal("cost_price", { precision: 10, scale: 2 }),
  sku: varchar("sku", { length: 100 }).unique(),
  inventory: integer("inventory").default(0).notNull(),
  images: jsonb("images").default([]).notNull(),
  culturalTags: jsonb("cultural_tags").default([]).notNull(),
  tribalOrigins: jsonb("tribal_origins").default([]).notNull(),
  traditionalUses: text("traditional_uses"),
  materials: jsonb("materials").default([]).notNull(),
  dimensions: jsonb("dimensions").default({}).notNull(),
  weight: real("weight"),
  isHandmade: boolean("is_handmade").default(false).notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  seoTitle: varchar("seo_title", { length: 255 }),
  seoDescription: text("seo_description"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Enhanced Customers
export const customers = pgTable("customers", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  shippingAddresses: jsonb("shipping_addresses").default([]).notNull(),
  billingAddresses: jsonb("billing_addresses").default([]).notNull(),
  preferences: jsonb("preferences").default({}).notNull(),
  loyaltyPoints: integer("loyalty_points").default(0).notNull(),
  totalOrders: integer("total_orders").default(0).notNull(),
  totalSpent: decimal("total_spent", { precision: 12, scale: 2 }).default("0.00").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Enhanced Orders
export const orders = pgTable("orders", {
  id: uuid("id").defaultRandom().primaryKey(),
  customerId: uuid("customer_id").references(() => customers.id).notNull(),
  orderNumber: varchar("order_number", { length: 50 }).unique().notNull(),
  status: varchar("status", { length: 50 }).default("pending").notNull(),
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  taxAmount: decimal("tax_amount", { precision: 10, scale: 2 }).default("0.00").notNull(),
  shippingAmount: decimal("shipping_amount", { precision: 10, scale: 2 }).default("0.00").notNull(),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("USD").notNull(),
  paymentStatus: varchar("payment_status", { length: 50 }).default("pending").notNull(),
  paymentMethod: varchar("payment_method", { length: 50 }),
  shippingAddress: jsonb("shipping_address").notNull(),
  billingAddress: jsonb("billing_address").notNull(),
  notes: text("notes"),
  fulfillmentStatus: varchar("fulfillment_status", { length: 50 }).default("unfulfilled").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Order Items
export const orderItems = pgTable("order_items", {
  id: uuid("id").defaultRandom().primaryKey(),
  orderId: uuid("order_id").references(() => orders.id, { onDelete: "cascade" }).notNull(),
  productId: uuid("product_id").references(() => products.id).notNull(),
  vendorId: uuid("vendor_id").references(() => vendors.id).notNull(),
  quantity: integer("quantity").notNull(),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
  totalPrice: decimal("total_price", { precision: 10, scale: 2 }).notNull(),
  productSnapshot: jsonb("product_snapshot").notNull(), // Product details at time of order
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ===== RESEARCH PLATFORM =====

// Research Articles
export const researchArticles = pgTable("research_articles", {
  id: uuid("id").defaultRandom().primaryKey(),
  authorId: uuid("author_id").references(() => users.id).notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  slug: varchar("slug", { length: 350 }).unique().notNull(),
  abstract: text("abstract").notNull(),
  content: text("content").notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  culturalRegion: varchar("cultural_region", { length: 100 }),
  researchType: varchar("research_type", { length: 50 }).notNull(), // academic, traditional, oral_history
  sources: jsonb("sources").default([]).notNull(),
  keywords: jsonb("keywords").default([]).notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  isPeerReviewed: boolean("is_peer_reviewed").default(false).notNull(),
  downloadCount: integer("download_count").default(0).notNull(),
  citationCount: integer("citation_count").default(0).notNull(),
  views: integer("views").default(0).notNull(),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Research Citations
export const researchCitations = pgTable("research_citations", {
  id: uuid("id").defaultRandom().primaryKey(),
  citingArticleId: uuid("citing_article_id").references(() => researchArticles.id, { onDelete: "cascade" }).notNull(),
  citedArticleId: uuid("cited_article_id").references(() => researchArticles.id, { onDelete: "cascade" }).notNull(),
  citationType: varchar("citation_type", { length: 50 }).default("reference").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ===== LANGUAGE HUB PLATFORM =====

// Language Courses
export const languageCourses = pgTable("language_courses", {
  id: uuid("id").defaultRandom().primaryKey(),
  creatorId: uuid("creator_id").references(() => users.id).notNull(),
  language: varchar("language", { length: 100 }).notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 250 }).unique().notNull(),
  description: text("description").notNull(),
  level: varchar("level", { length: 50 }).notNull(), // beginner, intermediate, advanced
  culturalContext: text("cultural_context"),
  thumbnailUrl: varchar("thumbnail_url", { length: 500 }),
  estimatedHours: integer("estimated_hours"),
  isPublished: boolean("is_published").default(false).notNull(),
  isPremium: boolean("is_premium").default(false).notNull(),
  enrollmentCount: integer("enrollment_count").default(0).notNull(),
  rating: real("rating").default(0).notNull(),
  ratingCount: integer("rating_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Language Lessons
export const languageLessons = pgTable("language_lessons", {
  id: uuid("id").defaultRandom().primaryKey(),
  courseId: uuid("course_id").references(() => languageCourses.id, { onDelete: "cascade" }).notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 250 }).notNull(),
  content: text("content").notNull(),
  audioUrl: varchar("audio_url", { length: 500 }),
  videoUrl: varchar("video_url", { length: 500 }),
  exercises: jsonb("exercises").default([]).notNull(),
  vocabulary: jsonb("vocabulary").default([]).notNull(),
  culturalNotes: text("cultural_notes"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Language Learning Progress
export const languageProgress = pgTable("language_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  courseId: uuid("course_id").references(() => languageCourses.id, { onDelete: "cascade" }).notNull(),
  lessonId: uuid("lesson_id").references(() => languageLessons.id, { onDelete: "cascade" }),
  progressType: varchar("progress_type", { length: 50 }).notNull(), // course_enrollment, lesson_completion, exercise_score
  completionPercentage: integer("completion_percentage").default(0).notNull(),
  score: integer("score"),
  timeSpent: integer("time_spent").default(0), // in minutes
  streakDays: integer("streak_days").default(0).notNull(),
  lastActivity: timestamp("last_activity"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ===== CORRESPONDENTS PLATFORM =====

// Correspondent Stories
export const correspondentStories = pgTable("correspondent_stories", {
  id: uuid("id").defaultRandom().primaryKey(),
  authorId: uuid("author_id").references(() => users.id).notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  slug: varchar("slug", { length: 350 }).unique().notNull(),
  content: text("content").notNull(),
  excerpt: text("excerpt"),
  category: varchar("category", { length: 100 }).notNull(),
  location: varchar("location", { length: 200 }),
  culturalRegion: varchar("cultural_region", { length: 100 }),
  mediaFiles: jsonb("media_files").default([]).notNull(),
  tags: jsonb("tags").default([]).notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  views: integer("views").default(0).notNull(),
  likes: integer("likes").default(0).notNull(),
  commissionEarned: decimal("commission_earned", { precision: 10, scale: 2 }).default("0.00").notNull(),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ===== TRUE IDENTITY PLATFORM =====

// Cultural Heritage Profiles
export const culturalHeritageProfiles = pgTable("cultural_heritage_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  primaryHeritage: varchar("primary_heritage", { length: 100 }).notNull(),
  heritagePercentages: jsonb("heritage_percentages").default({}).notNull(),
  tribalAffiliations: jsonb("tribal_affiliations").default([]).notNull(),
  ancestralRegions: jsonb("ancestral_regions").default([]).notNull(),
  familyStories: text("family_stories"),
  traditionalPractices: jsonb("traditional_practices").default([]).notNull(),
  languagesSpoken: jsonb("languages_spoken").default([]).notNull(),
  culturalArtifacts: jsonb("cultural_artifacts").default([]).notNull(),
  isPublic: boolean("is_public").default(false).notNull(),
  verificationStatus: varchar("verification_status", { length: 50 }).default("unverified").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ===== CONTENT MANAGEMENT =====

// Global Content (for landing page, stories, etc.)
export const globalContent = pgTable("global_content", {
  id: uuid("id").defaultRandom().primaryKey(),
  platform: varchar("platform", { length: 50 }).notNull(),
  contentType: varchar("content_type", { length: 50 }).notNull(), // story, testimonial, location, announcement
  title: varchar("title", { length: 300 }).notNull(),
  content: text("content").notNull(),
  mediaUrl: varchar("media_url", { length: 500 }),
  metadata: jsonb("metadata").default({}).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ===== COMMUNITY & SOCIAL =====

// Community Posts
export const communityPosts = pgTable("community_posts", {
  id: uuid("id").defaultRandom().primaryKey(),
  authorId: uuid("author_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  content: text("content").notNull(),
  mediaFiles: jsonb("media_files").default([]).notNull(),
  culturalContext: varchar("cultural_context", { length: 100 }),
  location: varchar("location", { length: 200 }),
  tags: jsonb("tags").default([]).notNull(),
  isHighlight: boolean("is_highlight").default(false).notNull(),
  likes: integer("likes").default(0).notNull(),
  comments: integer("comments").default(0).notNull(),
  shares: integer("shares").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Post Comments
export const postComments = pgTable("post_comments", {
  id: uuid("id").defaultRandom().primaryKey(),
  postId: uuid("post_id").references(() => communityPosts.id, { onDelete: "cascade" }).notNull(),
  authorId: uuid("author_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  content: text("content").notNull(),
  parentId: uuid("parent_id").references(() => postComments.id), // For threaded comments
  likes: integer("likes").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Post Interactions (likes, shares, etc.)
export const postInteractions = pgTable("post_interactions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  postId: uuid("post_id").references(() => communityPosts.id, { onDelete: "cascade" }).notNull(),
  interactionType: varchar("interaction_type", { length: 20 }).notNull(), // like, share, bookmark
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  unique: primaryKey({ columns: [table.userId, table.postId, table.interactionType] }),
}));

// User Following System
export const userFollows = pgTable("user_follows", {
  id: uuid("id").defaultRandom().primaryKey(),
  followerId: uuid("follower_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  followingId: uuid("following_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  unique: primaryKey({ columns: [table.followerId, table.followingId] }),
}));

// ===== NEWSLETTER & COMMUNICATIONS =====

// Newsletter Subscriptions
export const newsletters = pgTable("newsletters", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  firstName: varchar("first_name", { length: 100 }),
  lastName: varchar("last_name", { length: 100 }),
  preferences: jsonb("preferences").default({}).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  source: varchar("source", { length: 100 }), // Where they signed up from
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ===== PLATFORM ANALYTICS =====

// Platform Analytics
export const platformAnalytics = pgTable("platform_analytics", {
  id: uuid("id").defaultRandom().primaryKey(),
  platform: varchar("platform", { length: 50 }).notNull(),
  metric: varchar("metric", { length: 100 }).notNull(),
  value: decimal("value", { precision: 15, scale: 2 }).notNull(),
  metadata: jsonb("metadata").default({}).notNull(),
  date: date("date").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ===== RELATIONS =====

export const usersRelations = relations(users, ({ one, many }) => ({
  profile: one(userProfiles),
  sessions: many(userSessions),
  adminRole: one(adminRoles),
  adminLogs: many(adminLogs),
  customerProfile: one(customers),
  vendorProfile: one(vendors),
  heritageProfile: one(culturalHeritageProfiles),
  tvContent: many(tvContent),
  tvInteractions: many(tvInteractions),
  researchArticles: many(researchArticles),
  languageCourses: many(languageCourses),
  languageProgress: many(languageProgress),
  correspondentStories: many(correspondentStories),
  communityPosts: many(communityPosts),
  postComments: many(postComments),
  postInteractions: many(postInteractions),
  following: many(userFollows, { relationName: "follower" }),
  followers: many(userFollows, { relationName: "following" }),
}));

export const vendorsRelations = relations(vendors, ({ one, many }) => ({
  user: one(users, { fields: [vendors.userId], references: [users.id] }),
  products: many(products),
  orderItems: many(orderItems),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  vendor: one(vendors, { fields: [products.vendorId], references: [vendors.id] }),
  category: one(categories, { fields: [products.categoryId], references: [categories.id] }),
  orderItems: many(orderItems),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  customer: one(customers, { fields: [orders.customerId], references: [customers.id] }),
  items: many(orderItems),
}));

export const tvContentRelations = relations(tvContent, ({ one, many }) => ({
  creator: one(users, { fields: [tvContent.creatorId], references: [users.id] }),
  interactions: many(tvInteractions),
}));

export const languageCoursesRelations = relations(languageCourses, ({ one, many }) => ({
  creator: one(users, { fields: [languageCourses.creatorId], references: [users.id] }),
  lessons: many(languageLessons),
  progress: many(languageProgress),
}));

export const communityPostsRelations = relations(communityPosts, ({ one, many }) => ({
  author: one(users, { fields: [communityPosts.authorId], references: [users.id] }),
  comments: many(postComments),
  interactions: many(postInteractions),
}));

// ===== EXPORT TYPES =====

// User types
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type UserProfile = typeof userProfiles.$inferSelect;
export type InsertUserProfile = typeof userProfiles.$inferInsert;

// Admin types
export type AdminRole = typeof adminRoles.$inferSelect;
export type InsertAdminRole = typeof adminRoles.$inferInsert;
export type AdminLog = typeof adminLogs.$inferSelect;
export type InsertAdminLog = typeof adminLogs.$inferInsert;

// TV Platform types
export type TvContent = typeof tvContent.$inferSelect;
export type InsertTvContent = typeof tvContent.$inferInsert;
export type TvInteraction = typeof tvInteractions.$inferSelect;
export type InsertTvInteraction = typeof tvInteractions.$inferInsert;

// Marketplace types
export type Vendor = typeof vendors.$inferSelect;
export type InsertVendor = typeof vendors.$inferInsert;
export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;
export type Category = typeof categories.$inferSelect;
export type InsertCategory = typeof categories.$inferInsert;
export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = typeof customers.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;
export type OrderItem = typeof orderItems.$inferSelect;
export type InsertOrderItem = typeof orderItems.$inferInsert;

// Research types
export type ResearchArticle = typeof researchArticles.$inferSelect;
export type InsertResearchArticle = typeof researchArticles.$inferInsert;

// Language Hub types
export type LanguageCourse = typeof languageCourses.$inferSelect;
export type InsertLanguageCourse = typeof languageCourses.$inferInsert;
export type LanguageLesson = typeof languageLessons.$inferSelect;
export type InsertLanguageLesson = typeof languageLessons.$inferInsert;
export type LanguageProgress = typeof languageProgress.$inferSelect;
export type InsertLanguageProgress = typeof languageProgress.$inferInsert;

// Correspondents types
export type CorrespondentStory = typeof correspondentStories.$inferSelect;
export type InsertCorrespondentStory = typeof correspondentStories.$inferInsert;

// True Identity types
export type CulturalHeritageProfile = typeof culturalHeritageProfiles.$inferSelect;
export type InsertCulturalHeritageProfile = typeof culturalHeritageProfiles.$inferInsert;

// Community types
export type CommunityPost = typeof communityPosts.$inferSelect;
export type InsertCommunityPost = typeof communityPosts.$inferInsert;
export type PostComment = typeof postComments.$inferSelect;
export type InsertPostComment = typeof postComments.$inferInsert;

// Newsletter types
export type Newsletter = typeof newsletters.$inferSelect;
export type InsertNewsletter = typeof newsletters.$inferInsert;

// Content types
export type GlobalContent = typeof globalContent.$inferSelect;
export type InsertGlobalContent = typeof globalContent.$inferInsert;

// ===== ZOD SCHEMAS =====

export const insertUserSchema = createInsertSchema(users);
export const selectUserSchema = createSelectSchema(users);
export const insertUserProfileSchema = createInsertSchema(userProfiles);
export const insertAdminRoleSchema = createInsertSchema(adminRoles);
export const insertTvContentSchema = createInsertSchema(tvContent);
export const insertVendorSchema = createInsertSchema(vendors);
export const insertProductSchema = createInsertSchema(products);
export const insertCustomerSchema = createInsertSchema(customers);
export const insertOrderSchema = createInsertSchema(orders);
export const insertResearchArticleSchema = createInsertSchema(researchArticles);
export const insertLanguageCourseSchema = createInsertSchema(languageCourses);
export const insertCorrespondentStorySchema = createInsertSchema(correspondentStories);
export const insertCulturalHeritageProfileSchema = createInsertSchema(culturalHeritageProfiles);
export const insertCommunityPostSchema = createInsertSchema(communityPosts);
export const insertNewsletterSchema = createInsertSchema(newsletters);
export const insertGlobalContentSchema = createInsertSchema(globalContent);