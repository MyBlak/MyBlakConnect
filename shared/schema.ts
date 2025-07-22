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
} from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { nanoid } from "nanoid";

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
  role: varchar("role", { length: 50 }).notNull().default("buyer"), // buyer, seller, admin, correspondent, researcher
  tier: varchar("tier", { length: 50 }).notNull().default("free"), // free, basic, premium, elite
  culturalBackground: jsonb("cultural_background"), // {country, tribe, languages, traditions}
  location: jsonb("location"), // {country, state, city, coordinates}
  isVerified: boolean("is_verified").default(false),
  isActive: boolean("is_active").default(true),
  lastLoginAt: timestamp("last_login_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Admin roles for hierarchical management
export const adminRoles = pgTable("admin_roles", {
  id: serial("id").primaryKey(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  adminType: varchar("admin_type", { length: 50 }).notNull(), // super_admin, platform_admin, regional_admin, content_moderator
  assignedRegions: jsonb("assigned_regions"), // array of regions/countries
  permissions: jsonb("permissions"), // detailed permissions object
  isActive: boolean("is_active").default(true),
  assignedBy: uuid("assigned_by").references(() => users.id),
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

// Categories for marketplace products
export const categories: any = pgTable("categories", {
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

// Vendors/Sellers with detailed cultural profiles
export const vendors = pgTable("vendors", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  businessName: varchar("business_name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).unique().notNull(),
  description: text("description"),
  originStory: text("origin_story"),
  culturalHeritage: jsonb("cultural_heritage"), // {tribe, traditions, specialties}
  location: jsonb("location"), // detailed location info
  contactInfo: jsonb("contact_info"), // phone, whatsapp, etc
  bankDetails: jsonb("bank_details"), // encrypted bank info for payouts
  verification: jsonb("verification"), // verification status and documents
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

// Products with cultural context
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
  images: jsonb("images").notNull(), // array of image URLs
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("USD"),
  inventory: integer("inventory").default(0),
  sku: varchar("sku", { length: 100 }),
  weight: decimal("weight", { precision: 8, scale: 2 }),
  dimensions: jsonb("dimensions"), // {length, width, height}
  shippingInfo: jsonb("shipping_info"),
  culturalTags: jsonb("cultural_tags"), // array of cultural keywords
  isHandmade: boolean("is_handmade").default(false),
  isFeatured: boolean("is_featured").default(false),
  isActive: boolean("is_active").default(true),
  views: integer("views").default(0),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0.00"),
  reviewCount: integer("review_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Customers (buyers)
export const customers = pgTable("customers", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id).notNull(),
  preferences: jsonb("preferences"), // cultural interests, preferred regions
  shippingAddresses: jsonb("shipping_addresses"),
  paymentMethods: jsonb("payment_methods"),
  wishlist: jsonb("wishlist"), // array of product IDs
  culturalInterests: jsonb("cultural_interests"),
  totalOrders: integer("total_orders").default(0),
  totalSpent: decimal("total_spent", { precision: 12, scale: 2 }).default("0.00"),
  loyaltyPoints: integer("loyalty_points").default(0),
  isVip: boolean("is_vip").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Orders
export const orders = pgTable("orders", {
  id: uuid("id").primaryKey().defaultRandom(),
  customerId: uuid("customer_id").references(() => customers.id).notNull(),
  orderNumber: varchar("order_number", { length: 50 }).unique().notNull(),
  status: varchar("status", { length: 50 }).notNull().default("pending"), // pending, confirmed, shipped, delivered, cancelled
  subtotal: decimal("subtotal", { precision: 12, scale: 2 }).notNull(),
  shipping: decimal("shipping", { precision: 10, scale: 2 }).default("0.00"),
  tax: decimal("tax", { precision: 10, scale: 2 }).default("0.00"),
  total: decimal("total", { precision: 12, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 3 }).default("USD"),
  shippingAddress: jsonb("shipping_address").notNull(),
  billingAddress: jsonb("billing_address"),
  paymentMethod: varchar("payment_method", { length: 50 }),
  paymentStatus: varchar("payment_status", { length: 50 }).default("pending"),
  stripePaymentIntentId: varchar("stripe_payment_intent_id", { length: 255 }),
  notes: text("notes"),
  trackingNumber: varchar("tracking_number", { length: 100 }),
  estimatedDelivery: timestamp("estimated_delivery"),
  deliveredAt: timestamp("delivered_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Order items
export const orderItems = pgTable("order_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  orderId: uuid("order_id").references(() => orders.id).notNull(),
  productId: uuid("product_id").references(() => products.id).notNull(),
  vendorId: uuid("vendor_id").references(() => vendors.id).notNull(),
  quantity: integer("quantity").notNull(),
  unitPrice: decimal("unit_price", { precision: 10, scale: 2 }).notNull(),
  totalPrice: decimal("total_price", { precision: 12, scale: 2 }).notNull(),
  productSnapshot: jsonb("product_snapshot"), // product details at time of purchase
  status: varchar("status", { length: 50 }).default("pending"),
});

// Shopping cart
export const cartItems = pgTable("cart_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  customerId: uuid("customer_id").references(() => customers.id),
  sessionId: varchar("session_id", { length: 255 }),
  productId: uuid("product_id").references(() => products.id).notNull(),
  quantity: integer("quantity").notNull().default(1),
  selectedOptions: jsonb("selected_options"), // color, size, etc
  addedAt: timestamp("added_at").defaultNow(),
});

// Content for platforms (TV, Research, etc.)
export const content = pgTable("content", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: varchar("title", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).unique().notNull(),
  description: text("description"),
  body: text("body"),
  contentType: varchar("content_type", { length: 50 }).notNull(), // video, article, audio, documentary
  platform: varchar("platform", { length: 50 }).notNull(), // tv, research, language_hub, correspondents
  category: varchar("category", { length: 100 }),
  tags: jsonb("tags"),
  culturalContext: jsonb("cultural_context"),
  mediaUrls: jsonb("media_urls"),
  thumbnailUrl: varchar("thumbnail_url", { length: 500 }),
  authorId: uuid("author_id").references(() => users.id),
  isPublished: boolean("is_published").default(false),
  isFeatured: boolean("is_featured").default(false),
  views: integer("views").default(0),
  likes: integer("likes").default(0),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// TV-specific content schema
export const tvContent = pgTable("tv_content", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: varchar("title", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).unique(),
  description: text("description"),
  thumbnail_url: varchar("thumbnail_url", { length: 500 }),
  video_url: varchar("video_url", { length: 500 }),
  duration: integer("duration"), // in seconds
  category: varchar("category", { length: 100 }).notNull(), // Documentary, Series, Film, etc.
  subcategory: varchar("subcategory", { length: 100 }), // Cultural, Historical, Educational, etc.
  cultural_origin: varchar("cultural_origin", { length: 100 }), // Yoruba, Igbo, Swahili, etc.
  language: varchar("language", { length: 50 }).default("English"),
  is_published: boolean("is_published").default(false),
  is_featured: boolean("is_featured").default(false),
  is_premium: boolean("is_premium").default(false),
  tags: jsonb("tags"),
  cast_members: jsonb("cast_members"),
  crew: jsonb("crew"),
  cultural_context: text("cultural_context"),
  educational_value: text("educational_value"),
  age_rating: varchar("age_rating", { length: 10 }).default("PG"),
  views: integer("views").default(0),
  likes: integer("likes").default(0),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0.00"),
  rating_count: integer("rating_count").default(0),
  release_year: integer("release_year"),
  creator_id: uuid("creator_id").references(() => users.id),
  published_at: timestamp("published_at"),
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow(),
});

// Newsletter subscriptions
export const newsletters = pgTable("newsletters", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  first_name: varchar("first_name", { length: 100 }),
  last_name: varchar("last_name", { length: 100 }),
  interests: jsonb("interests"), // cultural interests, platforms
  preferences: jsonb("preferences"),
  source: varchar("source", { length: 100 }),
  is_active: boolean("is_active").default(true),
  created_at: timestamp("created_at").defaultNow(),
  updated_at: timestamp("updated_at").defaultNow(),
});

// Platform definitions
export const platforms = pgTable("platforms", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).unique().notNull(),
  description: text("description"),
  shortDescription: varchar("short_description", { length: 200 }),
  iconUrl: varchar("icon_url", { length: 500 }),
  bannerUrl: varchar("banner_url", { length: 500 }),
  color: varchar("color", { length: 7 }),
  route: varchar("route", { length: 100 }),
  isActive: boolean("is_active").default(true),
  displayOrder: integer("display_order").default(0),
});

// Stories for cultural content
export const stories = pgTable("stories", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: varchar("title", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).unique().notNull(),
  summary: text("summary"),
  content: text("content"),
  imageUrl: varchar("image_url", { length: 500 }),
  videoUrl: varchar("video_url", { length: 500 }),
  country: varchar("country", { length: 100 }),
  region: varchar("region", { length: 100 }),
  culturalGroup: varchar("cultural_group", { length: 100 }),
  tags: jsonb("tags"),
  authorId: uuid("author_id").references(() => users.id),
  isPublished: boolean("is_published").default(false),
  isFeatured: boolean("is_featured").default(false),
  views: integer("views").default(0),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Geographic locations
export const locations = pgTable("locations", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  country: varchar("country", { length: 100 }).notNull(),
  region: varchar("region", { length: 100 }),
  coordinates: jsonb("coordinates"), // {lat, lng}
  description: text("description"),
  culturalSignificance: text("cultural_significance"),
  imageUrl: varchar("image_url", { length: 500 }),
  contentCount: integer("content_count").default(0),
  vendorCount: integer("vendor_count").default(0),
});

// Testimonials
export const testimonials = pgTable("testimonials", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: varchar("name", { length: 100 }).notNull(),
  title: varchar("title", { length: 150 }),
  content: text("content").notNull(),
  imageUrl: varchar("image_url", { length: 500 }),
  country: varchar("country", { length: 100 }),
  platform: varchar("platform", { length: 50 }),
  rating: integer("rating").default(5),
  isVerified: boolean("is_verified").default(false),
  isFeatured: boolean("is_featured").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Admin activity logs
export const adminLogs = pgTable("admin_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  adminId: uuid("admin_id").references(() => users.id).notNull(),
  action: varchar("action", { length: 100 }).notNull(),
  targetType: varchar("target_type", { length: 50 }),
  targetId: varchar("target_id", { length: 255 }),
  details: jsonb("details"),
  ipAddress: varchar("ip_address", { length: 45 }),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Cultural regions table for interactive map
export const culturalRegions = pgTable("cultural_regions", {
  id: varchar("id").primaryKey().$defaultFn(() => nanoid()),
  name: varchar("name").notNull(),
  slug: varchar("slug").notNull().unique(),
  description: text("description"),
  countries: jsonb("countries").$type<string[]>().default([]),
  position: jsonb("position").$type<{ x: number; y: number }>().notNull(),
  color: varchar("color").notNull(),
  majorTribes: jsonb("major_tribes").$type<string[]>().default([]),
  languages: jsonb("languages").$type<string[]>().default([]),
  livelihoods: jsonb("livelihoods").$type<string[]>().default([]),
  culturalPractices: jsonb("cultural_practices").$type<string[]>().default([]),
  population: varchar("population"),
  climate: varchar("climate"),
  famousFor: jsonb("famous_for").$type<string[]>().default([]),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

// Social community posts
export const posts = pgTable("posts", {
  id: varchar("id").primaryKey().$defaultFn(() => nanoid()),
  authorId: varchar("author_id").notNull().references(() => users.id),
  content: text("content").notNull(),
  imageUrl: varchar("image_url"),
  videoUrl: varchar("video_url"),
  tags: jsonb("tags").$type<string[]>().default([]),
  culturalContext: varchar("cultural_context"),
  location: varchar("location"),
  isHighlight: boolean("is_highlight").default(false),
  likesCount: integer("likes_count").default(0),
  commentsCount: integer("comments_count").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

// Post comments
export const postComments = pgTable("post_comments", {
  id: varchar("id").primaryKey().$defaultFn(() => nanoid()),
  postId: varchar("post_id").notNull().references(() => posts.id),
  authorId: varchar("author_id").notNull().references(() => users.id),
  content: text("content").notNull(),
  parentId: varchar("parent_id").references((): any => postComments.id),
  likesCount: integer("likes_count").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
});

// Post likes
export const postLikes = pgTable("post_likes", {
  id: varchar("id").primaryKey().$defaultFn(() => nanoid()),
  postId: varchar("post_id").notNull().references(() => posts.id),
  userId: varchar("user_id").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow()
});

// Comment likes
export const commentLikes = pgTable("comment_likes", {
  id: varchar("id").primaryKey().$defaultFn(() => nanoid()),
  commentId: varchar("comment_id").notNull().references(() => postComments.id),
  userId: varchar("user_id").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow()
});

// User follows for social features
export const userFollows = pgTable("user_follows", {
  id: varchar("id").primaryKey().$defaultFn(() => nanoid()),
  followerId: varchar("follower_id").notNull().references(() => users.id),
  followingId: varchar("following_id").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow()
});

// ===== RESEARCH PLATFORM TABLES =====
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

// ===== LANGUAGE HUB PLATFORM TABLES =====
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

// ===== CORRESPONDENTS PLATFORM TABLES =====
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

// ===== TRUE IDENTITY PLATFORM TABLES =====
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

// Type exports
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type AdminRole = typeof adminRoles.$inferSelect;
export type UserSession = typeof userSessions.$inferSelect;
export type Category = typeof categories.$inferSelect;
export type Vendor = typeof vendors.$inferSelect;
export type InsertVendor = typeof vendors.$inferInsert;
export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;
export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = typeof customers.$inferInsert;
export type Order = typeof orders.$inferSelect;
export type InsertOrder = typeof orders.$inferInsert;
export type OrderItem = typeof orderItems.$inferSelect;
export type CartItem = typeof cartItems.$inferSelect;
export type Content = typeof content.$inferSelect;
export type InsertContent = typeof content.$inferInsert;
export type TvContent = typeof tvContent.$inferSelect;
export type InsertTvContent = typeof tvContent.$inferInsert;
export type Newsletter = typeof newsletters.$inferSelect;
export type InsertNewsletter = typeof newsletters.$inferInsert;
export type Platform = typeof platforms.$inferSelect;
export type Story = typeof stories.$inferSelect;
export type Location = typeof locations.$inferSelect;
export type Testimonial = typeof testimonials.$inferSelect;
export type AdminLog = typeof adminLogs.$inferSelect;
export type CulturalRegion = typeof culturalRegions.$inferSelect;
export type InsertCulturalRegion = typeof culturalRegions.$inferInsert;
export type Post = typeof posts.$inferSelect;
export type InsertPost = typeof posts.$inferInsert;
export type PostComment = typeof postComments.$inferSelect;
export type InsertPostComment = typeof postComments.$inferInsert;
export type PostLike = typeof postLikes.$inferSelect;
export type CommentLike = typeof commentLikes.$inferSelect;
export type UserFollow = typeof userFollows.$inferSelect;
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
export type UserProfile = typeof userProfiles.$inferSelect;
export type InsertUserProfile = typeof userProfiles.$inferInsert;

// Zod schemas
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertVendorSchema = createInsertSchema(vendors).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertNewsletterSchema = createInsertSchema(newsletters).omit({
  id: true,
  subscribedAt: true,
});

export const insertContentSchema = createInsertSchema(content).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertTvContentSchema = createInsertSchema(tvContent).omit({
  id: true,
  views: true,
  likes: true,
  rating: true,
  ratingCount: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCulturalRegionSchema = createInsertSchema(culturalRegions).omit({
  id: true,
  createdAt: true,
  updatedAt: true
});

export const insertPostSchema = createInsertSchema(posts).omit({
  id: true,
  likesCount: true,
  commentsCount: true,
  createdAt: true,
  updatedAt: true
});

export const insertPostCommentSchema = createInsertSchema(postComments).omit({
  id: true,
  likesCount: true,
  createdAt: true,
  updatedAt: true
});

export type InsertUserType = z.infer<typeof insertUserSchema>;
export type InsertVendorType = z.infer<typeof insertVendorSchema>;
export type InsertProductType = z.infer<typeof insertProductSchema>;
export type InsertNewsletterType = z.infer<typeof insertNewsletterSchema>;
export type InsertContentType = z.infer<typeof insertContentSchema>;
export type InsertTvContentType = z.infer<typeof insertTvContentSchema>;
export type InsertCulturalRegionType = z.infer<typeof insertCulturalRegionSchema>;
export type InsertPostType = z.infer<typeof insertPostSchema>;
export type InsertPostCommentType = z.infer<typeof insertPostCommentSchema>;

// Insert schemas for new platform tables
export const insertResearchArticleSchema = createInsertSchema(researchArticles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertLanguageCourseSchema = createInsertSchema(languageCourses).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertLanguageLessonSchema = createInsertSchema(languageLessons).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertLanguageProgressSchema = createInsertSchema(languageProgress).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCorrespondentStorySchema = createInsertSchema(correspondentStories).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCulturalHeritageProfileSchema = createInsertSchema(culturalHeritageProfiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertUserProfileSchema = createInsertSchema(userProfiles).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

// Authentication schemas for validation
export const loginSchema = createInsertSchema(users).pick({
  email: true,
  password: true,
});

export const registerSchema = createInsertSchema(users).pick({
  email: true,
  password: true,
  firstName: true,
  lastName: true,
  role: true,
});