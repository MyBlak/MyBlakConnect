import { 
  pgTable, 
  varchar, 
  text, 
  boolean, 
  timestamp, 
  integer, 
  decimal, 
  jsonb, 
  real,
  serial,
  uuid,
  primaryKey,
  index
} from "drizzle-orm/pg-core";
import { relations, sql } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// ===== CORE USER MANAGEMENT =====

// Users table (keeping existing varchar ID structure)
export const users = pgTable("users", {
  id: varchar("id", { length: 100 }).primaryKey(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  username: varchar("username", { length: 100 }).unique(),
  firstName: varchar("first_name", { length: 100 }),
  lastName: varchar("last_name", { length: 100 }),
  profileImageUrl: varchar("profile_image_url", { length: 500 }),
  role: varchar("role", { length: 50 }).default("buyer").notNull(),
  tier: varchar("tier", { length: 50 }).default("basic").notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  isVerified: boolean("is_verified").default(false).notNull(),
  lastLoginAt: timestamp("last_login_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// User Profiles
export const userProfiles = pgTable("user_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: varchar("user_id", { length: 100 }).references(() => users.id, { onDelete: "cascade" }).notNull(),
  bio: text("bio"),
  culturalBackground: varchar("cultural_background", { length: 100 }),
  languages: jsonb("languages").default([]).notNull(),
  location: varchar("location", { length: 200 }),
  interests: jsonb("interests").default([]).notNull(),
  preferences: jsonb("preferences").default({}).notNull(),
  achievements: jsonb("achievements").default([]).notNull(),
  socialLinks: jsonb("social_links").default({}).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// TV Content
export const tvContent = pgTable("tv_content", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 300 }).unique().notNull(),
  description: text("description"),
  category: varchar("category", { length: 100 }).notNull(),
  videoUrl: varchar("video_url", { length: 500 }),
  thumbnailUrl: varchar("thumbnail_url", { length: 500 }),
  duration: integer("duration"),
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
  creatorId: varchar("creator_id", { length: 100 }).references(() => users.id),
  tags: jsonb("tags").default([]).notNull(),
  metadata: jsonb("metadata").default({}).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// TV Interactions
export const tvInteractions = pgTable("tv_interactions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: varchar("user_id", { length: 100 }).references(() => users.id, { onDelete: "cascade" }).notNull(),
  contentId: uuid("content_id").references(() => tvContent.id, { onDelete: "cascade" }).notNull(),
  interactionType: varchar("interaction_type", { length: 20 }).notNull(),
  rating: integer("rating"),
  watchProgress: integer("watch_progress").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Newsletter subscriptions
export const newsletters = pgTable("newsletters", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  firstName: varchar("first_name", { length: 100 }),
  lastName: varchar("last_name", { length: 100 }),
  preferences: jsonb("preferences").default({}).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  source: varchar("source", { length: 100 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Admin roles
export const adminRoles = pgTable("admin_roles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: varchar("user_id", { length: 100 }).references(() => users.id, { onDelete: "cascade" }).notNull(),
  adminType: varchar("admin_type", { length: 50 }).notNull(),
  permissions: jsonb("permissions").default([]).notNull(),
  assignedRegions: jsonb("assigned_regions").default([]).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  assignedBy: varchar("assigned_by", { length: 100 }).references(() => users.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Admin logs
export const adminLogs = pgTable("admin_logs", {
  id: uuid("id").defaultRandom().primaryKey(),
  adminId: varchar("admin_id", { length: 100 }).references(() => users.id).notNull(),
  action: varchar("action", { length: 100 }).notNull(),
  targetType: varchar("target_type", { length: 50 }),
  targetId: varchar("target_id", { length: 255 }),
  details: jsonb("details").default({}).notNull(),
  ipAddress: varchar("ip_address", { length: 45 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// ===== MARKETPLACE TABLES (SIMPLIFIED) =====

// Categories
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  description: text("description"),
  culturalTags: jsonb("cultural_tags").default([]).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Vendors
export const vendors = pgTable("vendors", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: varchar("user_id", { length: 100 }).references(() => users.id, { onDelete: "cascade" }).notNull(),
  businessName: varchar("business_name", { length: 200 }).notNull(),
  description: text("description"),
  culturalIdentity: varchar("cultural_identity", { length: 100 }),
  originStory: text("origin_story"),
  verificationStatus: varchar("verification_status", { length: 50 }).default("pending").notNull(),
  specializations: jsonb("specializations").default([]).notNull(),
  contactInfo: jsonb("contact_info").default({}).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Products
export const products = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey(),
  vendorId: uuid("vendor_id").references(() => vendors.id, { onDelete: "cascade" }).notNull(),
  categoryId: integer("category_id").references(() => categories.id),
  name: varchar("name", { length: 200 }).notNull(),
  description: text("description"),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  culturalContext: varchar("cultural_context", { length: 100 }),
  tribalOrigin: varchar("tribal_origin", { length: 100 }),
  traditionalUse: text("traditional_use"),
  images: jsonb("images").default([]).notNull(),
  inventoryCount: integer("inventory_count").default(0).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Customers
export const customers = pgTable("customers", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: varchar("user_id", { length: 100 }).references(() => users.id, { onDelete: "cascade" }).notNull().unique(),
  shippingAddress: jsonb("shipping_address").default({}).notNull(),
  billingAddress: jsonb("billing_address").default({}).notNull(),
  preferences: jsonb("preferences").default({}).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Orders
export const orders = pgTable("orders", {
  id: uuid("id").defaultRandom().primaryKey(),
  customerId: uuid("customer_id").references(() => customers.id).notNull(),
  vendorId: uuid("vendor_id").references(() => vendors.id).notNull(),
  status: varchar("status", { length: 50 }).default("pending").notNull(),
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  items: jsonb("items").notNull(),
  shippingInfo: jsonb("shipping_info").default({}).notNull(),
  paymentInfo: jsonb("payment_info").default({}).notNull(),
  fulfillmentStatus: varchar("fulfillment_status", { length: 50 }).default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ===== ADDITIONAL PLATFORM TABLES (SIMPLIFIED) =====

// Research Articles
export const researchArticles = pgTable("research_articles", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 300 }).notNull(),
  slug: varchar("slug", { length: 350 }).unique().notNull(),
  content: text("content").notNull(),
  summary: text("summary"),
  authorId: varchar("author_id", { length: 100 }).references(() => users.id),
  category: varchar("category", { length: 100 }).notNull(),
  tags: jsonb("tags").default([]).notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  viewCount: integer("view_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Language Courses
export const languageCourses = pgTable("language_courses", {
  id: uuid("id").defaultRandom().primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  language: varchar("language", { length: 50 }).notNull(),
  difficulty: varchar("difficulty", { length: 20 }).notNull(),
  instructorId: varchar("instructor_id", { length: 100 }).references(() => users.id),
  isPublished: boolean("is_published").default(false).notNull(),
  lessonCount: integer("lesson_count").default(0).notNull(),
  enrollmentCount: integer("enrollment_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Language Lessons
export const languageLessons = pgTable("language_lessons", {
  id: uuid("id").defaultRandom().primaryKey(),
  courseId: uuid("course_id").references(() => languageCourses.id, { onDelete: "cascade" }).notNull(),
  title: varchar("title", { length: 200 }).notNull(),
  content: text("content").notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Language Progress
export const languageProgress = pgTable("language_progress", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: varchar("user_id", { length: 100 }).references(() => users.id, { onDelete: "cascade" }).notNull(),
  courseId: uuid("course_id").references(() => languageCourses.id, { onDelete: "cascade" }).notNull(),
  lessonId: uuid("lesson_id").references(() => languageLessons.id, { onDelete: "cascade" }),
  progress: integer("progress").default(0).notNull(),
  isCompleted: boolean("is_completed").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Correspondent Stories
export const correspondentStories = pgTable("correspondent_stories", {
  id: uuid("id").defaultRandom().primaryKey(),
  authorId: varchar("author_id", { length: 100 }).references(() => users.id).notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  content: text("content").notNull(),
  location: varchar("location", { length: 200 }),
  category: varchar("category", { length: 100 }).notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  viewCount: integer("view_count").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Cultural Heritage Profiles
export const culturalHeritageProfiles = pgTable("cultural_heritage_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: varchar("user_id", { length: 100 }).references(() => users.id, { onDelete: "cascade" }).notNull(),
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

// Community Posts
export const communityPosts = pgTable("community_posts", {
  id: uuid("id").defaultRandom().primaryKey(),
  authorId: varchar("author_id", { length: 100 }).references(() => users.id, { onDelete: "cascade" }).notNull(),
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
  authorId: varchar("author_id", { length: 100 }).references(() => users.id, { onDelete: "cascade" }).notNull(),
  content: text("content").notNull(),
  parentId: uuid("parent_id").references(() => postComments.id),
  likes: integer("likes").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Global Content
export const globalContent = pgTable("global_content", {
  id: uuid("id").defaultRandom().primaryKey(),
  platform: varchar("platform", { length: 50 }).notNull(),
  contentType: varchar("content_type", { length: 50 }).notNull(),
  title: varchar("title", { length: 300 }).notNull(),
  content: text("content").notNull(),
  mediaUrl: varchar("media_url", { length: 500 }),
  metadata: jsonb("metadata").default({}).notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  sortOrder: integer("sort_order").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ===== SCHEMA EXPORTS =====

// Type exports
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type UserProfile = typeof userProfiles.$inferSelect;
export type InsertUserProfile = typeof userProfiles.$inferInsert;
export type TvContent = typeof tvContent.$inferSelect;
export type InsertTvContent = typeof tvContent.$inferInsert;
export type TvInteraction = typeof tvInteractions.$inferSelect;
export type InsertTvInteraction = typeof tvInteractions.$inferInsert;
export type Newsletter = typeof newsletters.$inferSelect;
export type InsertNewsletter = typeof newsletters.$inferInsert;
export type AdminRole = typeof adminRoles.$inferSelect;
export type InsertAdminRole = typeof adminRoles.$inferInsert;
export type AdminLog = typeof adminLogs.$inferSelect;
export type InsertAdminLog = typeof adminLogs.$inferInsert;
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
export type GlobalContent = typeof globalContent.$inferSelect;
export type InsertGlobalContent = typeof globalContent.$inferInsert;

// Zod schemas for validation
export const userInsertSchema = createInsertSchema(users);
export const tvContentInsertSchema = createInsertSchema(tvContent);
export const newsletterInsertSchema = createInsertSchema(newsletters);