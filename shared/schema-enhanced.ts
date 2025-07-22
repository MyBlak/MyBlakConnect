import {
  pgTable,
  text,
  varchar,
  timestamp,
  jsonb,
  index,
  integer,
  decimal,
  boolean,
  uuid,
  serial,
  primaryKey,
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

// ===== AUTH & USER MANAGEMENT =====

// Session storage table for auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Users table with enhanced roles and cultural background
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  password: varchar("password", { length: 255 }),
  firstName: varchar("first_name", { length: 100 }),
  lastName: varchar("last_name", { length: 100 }),
  profileImageUrl: varchar("profile_image_url", { length: 500 }),
  role: varchar("role", { length: 50 }).notNull().default("buyer"),
  tier: varchar("tier", { length: 50 }).notNull().default("free"),
  culturalBackground: jsonb("cultural_background"),
  isVerified: boolean("is_verified").default(false),
  isActive: boolean("is_active").default(true),
  lastLoginAt: timestamp("last_login_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User profiles for extended information
export const userProfiles = pgTable("user_profiles", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id).notNull().unique(),
  bio: text("bio"),
  interests: jsonb("interests"),
  languages: jsonb("languages"),
  culturalBackground: jsonb("cultural_background"),
  achievements: jsonb("achievements"),
  preferences: jsonb("preferences"),
  socialLinks: jsonb("social_links"),
  location: jsonb("location"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Admin roles for hierarchical management
export const adminRoles = pgTable("admin_roles", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  adminType: varchar("admin_type", { length: 50 }).notNull(),
  assignedRegions: jsonb("assigned_regions"),
  permissions: jsonb("permissions"),
  isActive: boolean("is_active").default(true),
  assignedBy: uuid("assigned_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// Admin activity logs
export const adminLogs = pgTable("admin_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  adminId: uuid("admin_id").references(() => users.id).notNull(),
  action: varchar("action", { length: 100 }).notNull(),
  targetType: varchar("target_type", { length: 50 }),
  targetId: varchar("target_id", { length: 100 }),
  details: jsonb("details"),
  ipAddress: varchar("ip_address", { length: 45 }),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").defaultNow(),
});

// User sessions for authentication tracking
export const userSessions = pgTable("user_sessions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  tokenHash: varchar("token_hash", { length: 255 }).notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  userAgent: text("user_agent"),
  ipAddress: varchar("ip_address", { length: 45 }),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// ===== TV PLATFORM =====

// TV content
export const tvContent = pgTable("tv_content", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 50 }).notNull(),
  videoUrl: varchar("video_url", { length: 500 }),
  thumbnailUrl: varchar("thumbnail_url", { length: 500 }),
  duration: integer("duration"),
  culturalOrigin: varchar("cultural_origin", { length: 100 }),
  language: varchar("language", { length: 50 }).default("English"),
  subtitles: jsonb("subtitles"),
  tags: jsonb("tags"),
  metadata: jsonb("metadata"),
  creatorId: uuid("creator_id").references(() => users.id),
  isPublished: boolean("is_published").default(false),
  isFeatured: boolean("is_featured").default(false),
  educationalValue: text("educational_value"),
  viewCount: integer("view_count").default(0),
  likeCount: integer("like_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// TV interactions (views, likes, bookmarks)
export const tvInteractions = pgTable("tv_interactions", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  contentId: uuid("content_id").references(() => tvContent.id).notNull(),
  interactionType: varchar("interaction_type", { length: 20 }).notNull(),
  watchProgress: integer("watch_progress").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// ===== MARKETPLACE PLATFORM =====

// Categories for marketplace products
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).unique().notNull(),
  description: text("description"),
  parentId: integer("parent_id"),
  icon: varchar("icon", { length: 100 }),
  culturalSignificance: text("cultural_significance"),
  displayOrder: integer("display_order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Vendors/Sellers
export const vendors = pgTable("vendors", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  businessName: varchar("business_name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).unique().notNull(),
  description: text("description"),
  originStory: text("origin_story"),
  culturalHeritage: jsonb("cultural_heritage"),
  location: jsonb("location"),
  contactInfo: jsonb("contact_info"),
  bankDetails: jsonb("bank_details"),
  verification: jsonb("verification"),
  socialLinks: jsonb("social_links"),
  logoUrl: varchar("logo_url", { length: 500 }),
  bannerUrl: varchar("banner_url", { length: 500 }),
  isVerified: boolean("is_verified").default(false),
  isActive: boolean("is_active").default(true),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0.00"),
  totalSales: integer("total_sales").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Products
export const products = pgTable("products", {
  id: uuid("id").primaryKey().defaultRandom(),
  vendorId: uuid("vendor_id").references(() => vendors.id).notNull(),
  categoryId: integer("category_id").references(() => categories.id).notNull(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).unique().notNull(),
  description: text("description"),
  culturalStory: text("cultural_story"),
  tribalOrigin: varchar("tribal_origin", { length: 100 }),
  traditionalUse: text("traditional_use"),
  images: jsonb("images").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("USD"),
  inventory: integer("inventory").default(0),
  sku: varchar("sku", { length: 100 }),
  specifications: jsonb("specifications"),
  shippingInfo: jsonb("shipping_info"),
  tags: jsonb("tags"),
  isActive: boolean("is_active").default(true),
  isFeatured: boolean("is_featured").default(false),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0.00"),
  reviewCount: integer("review_count").default(0),
  salesCount: integer("sales_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Customers
export const customers = pgTable("customers", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  shippingAddresses: jsonb("shipping_addresses"),
  billingAddress: jsonb("billing_address"),
  phoneNumber: varchar("phone_number", { length: 20 }),
  preferences: jsonb("preferences"),
  loyaltyPoints: integer("loyalty_points").default(0),
  totalSpent: decimal("total_spent", { precision: 10, scale: 2 }).default("0.00"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Orders
export const orders = pgTable("orders", {
  id: uuid("id").primaryKey().defaultRandom(),
  orderNumber: varchar("order_number", { length: 20 }).unique().notNull(),
  customerId: uuid("customer_id").references(() => customers.id).notNull(),
  vendorId: uuid("vendor_id").references(() => vendors.id).notNull(),
  status: varchar("status", { length: 20 }).notNull().default("pending"),
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  tax: decimal("tax", { precision: 10, scale: 2 }).default("0.00"),
  shipping: decimal("shipping", { precision: 10, scale: 2 }).default("0.00"),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("USD"),
  paymentMethod: varchar("payment_method", { length: 50 }),
  paymentStatus: varchar("payment_status", { length: 20 }).default("pending"),
  stripePaymentIntentId: varchar("stripe_payment_intent_id", { length: 255 }),
  shippingAddress: jsonb("shipping_address"),
  billingAddress: jsonb("billing_address"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Order items
export const orderItems = pgTable("order_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  orderId: uuid("order_id").references(() => orders.id).notNull(),
  productId: uuid("product_id").references(() => products.id).notNull(),
  quantity: integer("quantity").notNull(),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
  totalPrice: decimal("total_price", { precision: 10, scale: 2 }).notNull(),
  selectedOptions: jsonb("selected_options"),
  createdAt: timestamp("created_at").defaultNow(),
});

// ===== RESEARCH PLATFORM =====

// Research articles
export const researchArticles = pgTable("research_articles", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: varchar("title", { length: 300 }).notNull(),
  abstract: text("abstract"),
  content: text("content"),
  authors: jsonb("authors").notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  tags: jsonb("tags"),
  culturalContext: jsonb("cultural_context"),
  region: varchar("region", { length: 100 }),
  language: varchar("language", { length: 50 }).default("English"),
  citations: jsonb("citations"),
  pdfUrl: varchar("pdf_url", { length: 500 }),
  imageUrl: varchar("image_url", { length: 500 }),
  isPublished: boolean("is_published").default(false),
  isPeerReviewed: boolean("is_peer_reviewed").default(false),
  viewCount: integer("view_count").default(0),
  citationCount: integer("citation_count").default(0),
  contributorId: uuid("contributor_id").references(() => users.id),
  verifiedBy: uuid("verified_by").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// ===== LANGUAGE HUB PLATFORM =====

// Language courses
export const languageCourses = pgTable("language_courses", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 200 }).notNull(),
  language: varchar("language", { length: 100 }).notNull(),
  dialectVariant: varchar("dialect_variant", { length: 100 }),
  level: varchar("level", { length: 20 }).notNull(),
  description: text("description"),
  culturalContext: text("cultural_context"),
  totalLessons: integer("total_lessons").default(0),
  estimatedHours: integer("estimated_hours"),
  imageUrl: varchar("image_url", { length: 500 }),
  instructorId: uuid("instructor_id").references(() => users.id),
  isActive: boolean("is_active").default(true),
  isFeatured: boolean("is_featured").default(false),
  enrollmentCount: integer("enrollment_count").default(0),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0.00"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Language lessons
export const languageLessons = pgTable("language_lessons", {
  id: uuid("id").primaryKey().defaultRandom(),
  courseId: uuid("course_id").references(() => languageCourses.id).notNull(),
  lessonNumber: integer("lesson_number").notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  content: jsonb("content").notNull(),
  vocabulary: jsonb("vocabulary"),
  exercises: jsonb("exercises"),
  audioUrl: varchar("audio_url", { length: 500 }),
  videoUrl: varchar("video_url", { length: 500 }),
  duration: integer("duration"),
  culturalNotes: text("cultural_notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Language progress tracking
export const languageProgress = pgTable("language_progress", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  courseId: uuid("course_id").references(() => languageCourses.id).notNull(),
  currentLesson: integer("current_lesson").default(1),
  completedLessons: jsonb("completed_lessons").default([]),
  points: integer("points").default(0),
  streak: integer("streak").default(0),
  lastActivityAt: timestamp("last_activity_at"),
  completionPercentage: integer("completion_percentage").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// ===== CORRESPONDENTS PLATFORM =====

// Correspondent stories
export const correspondentStories = pgTable("correspondent_stories", {
  id: uuid("id").primaryKey().defaultRandom(),
  authorId: uuid("author_id").references(() => users.id).notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  subtitle: varchar("subtitle", { length: 300 }),
  content: text("content").notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  location: jsonb("location").notNull(),
  tags: jsonb("tags"),
  images: jsonb("images"),
  videoUrl: varchar("video_url", { length: 500 }),
  status: varchar("status", { length: 20 }).default("draft"),
  isVerified: boolean("is_verified").default(false),
  verifiedBy: uuid("verified_by").references(() => users.id),
  earnings: decimal("earnings", { precision: 10, scale: 2 }).default("0.00"),
  viewCount: integer("view_count").default(0),
  shareCount: integer("share_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  publishedAt: timestamp("published_at"),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// ===== TRUE IDENTITY PLATFORM =====

// Cultural heritage profiles
export const culturalHeritageProfiles = pgTable("cultural_heritage_profiles", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id).notNull().unique(),
  ancestralOrigins: jsonb("ancestral_origins"),
  tribalAffiliations: jsonb("tribal_affiliations"),
  languages: jsonb("languages"),
  traditions: jsonb("traditions"),
  familyHistory: text("family_history"),
  culturalPractices: jsonb("cultural_practices"),
  significantEvents: jsonb("significant_events"),
  heritageDocuments: jsonb("heritage_documents"),
  dnaResults: jsonb("dna_results"),
  journeyProgress: integer("journey_progress").default(0),
  privacySettings: jsonb("privacy_settings"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// ===== COMMUNITY FEATURES =====

// Community posts
export const communityPosts = pgTable("community_posts", {
  id: uuid("id").primaryKey().defaultRandom(),
  authorId: uuid("author_id").references(() => users.id).notNull(),
  content: text("content").notNull(),
  images: jsonb("images"),
  tags: jsonb("tags"),
  culturalContext: varchar("cultural_context", { length: 100 }),
  location: jsonb("location"),
  visibility: varchar("visibility", { length: 20 }).default("public"),
  likeCount: integer("like_count").default(0),
  commentCount: integer("comment_count").default(0),
  shareCount: integer("share_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Post comments
export const postComments = pgTable("post_comments", {
  id: uuid("id").primaryKey().defaultRandom(),
  postId: uuid("post_id").references(() => communityPosts.id).notNull(),
  authorId: uuid("author_id").references(() => users.id).notNull(),
  content: text("content").notNull(),
  parentId: uuid("parent_id"),
  likeCount: integer("like_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Post likes
export const postLikes = pgTable("post_likes", {
  userId: uuid("user_id").references(() => users.id).notNull(),
  postId: uuid("post_id").references(() => communityPosts.id).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.userId, table.postId] }),
}));

// User follows
export const userFollows = pgTable("user_follows", {
  followerId: uuid("follower_id").references(() => users.id).notNull(),
  followingId: uuid("following_id").references(() => users.id).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
}, (table) => ({
  pk: primaryKey({ columns: [table.followerId, table.followingId] }),
}));

// ===== GENERAL CONTENT =====

// Newsletter subscriptions
export const newsletters = pgTable("newsletters", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  firstName: varchar("first_name", { length: 100 }),
  lastName: varchar("last_name", { length: 100 }),
  preferences: jsonb("preferences"),
  isActive: boolean("is_active").default(true),
  source: varchar("source", { length: 50 }).default("website"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  interests: jsonb("interests"),
});

// Global content (for platform-wide content)
export const globalContent = pgTable("global_content", {
  id: uuid("id").primaryKey().defaultRandom(),
  contentType: varchar("content_type", { length: 50 }).notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  content: text("content"),
  metadata: jsonb("metadata"),
  isActive: boolean("is_active").default(true),
  displayOrder: integer("display_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// ===== TYPE EXPORTS =====

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type UserProfile = typeof userProfiles.$inferSelect;
export type InsertUserProfile = typeof userProfiles.$inferInsert;
export type AdminRole = typeof adminRoles.$inferSelect;
export type InsertAdminRole = typeof adminRoles.$inferInsert;
export type AdminLog = typeof adminLogs.$inferSelect;
export type InsertAdminLog = typeof adminLogs.$inferInsert;
export type TvContent = typeof tvContent.$inferSelect;
export type InsertTvContent = typeof tvContent.$inferInsert;
export type TvInteraction = typeof tvInteractions.$inferSelect;
export type InsertTvInteraction = typeof tvInteractions.$inferInsert;
export type Category = typeof categories.$inferSelect;
export type InsertCategory = typeof categories.$inferInsert;
export type Vendor = typeof vendors.$inferSelect;
export type InsertVendor = typeof vendors.$inferInsert;
export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;
export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = typeof customers.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;
export type OrderItem = typeof orderItems.$inferSelect;
export type InsertOrderItem = typeof orderItems.$inferInsert;
export type ResearchArticle = typeof researchArticles.$inferSelect;
export type InsertResearchArticle = typeof researchArticles.$inferInsert;
export type LanguageCourse = typeof languageCourses.$inferSelect;
export type InsertLanguageCourse = typeof languageCourses.$inferInsert;
export type LanguageLesson = typeof languageLessons.$inferSelect;
export type InsertLanguageLesson = typeof languageLessons.$inferInsert;
export type LanguageProgress = typeof languageProgress.$inferSelect;
export type InsertLanguageProgress = typeof languageProgress.$inferInsert;
export type CorrespondentStory = typeof correspondentStories.$inferSelect;
export type InsertCorrespondentStory = typeof correspondentStories.$inferInsert;
export type CulturalHeritageProfile = typeof culturalHeritageProfiles.$inferSelect;
export type InsertCulturalHeritageProfile = typeof culturalHeritageProfiles.$inferInsert;
export type CommunityPost = typeof communityPosts.$inferSelect;
export type InsertCommunityPost = typeof communityPosts.$inferInsert;
export type PostComment = typeof postComments.$inferSelect;
export type InsertPostComment = typeof postComments.$inferInsert;
export type Newsletter = typeof newsletters.$inferSelect;
export type InsertNewsletter = typeof newsletters.$inferInsert;
export type GlobalContent = typeof globalContent.$inferSelect;
export type InsertGlobalContent = typeof globalContent.$inferInsert;

// ===== SCHEMA EXPORTS =====

export const insertUserSchema = createInsertSchema(users);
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