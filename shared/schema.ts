import {
  pgTable,
  text,
  varchar,
  timestamp,
  jsonb,
  index,
  serial,
  integer,
  boolean,
  decimal,
} from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table.
// (IMPORTANT) This table is mandatory for Replit Auth, don't drop it.
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Enhanced User storage table with JWT authentication support
export const users = pgTable("users", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  email: varchar("email").unique().notNull(),
  password: varchar("password"), // For local auth
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  role: varchar("role", { enum: ["user", "seller", "correspondent", "admin"] }).default("user").notNull(),
  tier: varchar("tier", { enum: ["free", "basic", "premium", "legacy"] }).default("free").notNull(),
  phone: varchar("phone"),
  country: varchar("country"),
  region: varchar("region"),
  culturalBackground: varchar("cultural_background"),
  preferredLanguage: varchar("preferred_language").default("English"),
  isEmailVerified: boolean("is_email_verified").default(false),
  isPhoneVerified: boolean("is_phone_verified").default(false),
  isActive: boolean("is_active").default(true),
  lastLogin: timestamp("last_login"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Admin roles table for detailed admin permissions
export const adminRoles = pgTable("admin_roles", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  adminType: varchar("admin_type", { 
    enum: ["super_admin", "marketplace_admin", "tv_admin", "research_admin", 
           "language_admin", "correspondent_admin", "true_identity_admin", 
           "finance_admin", "support_agent"] 
  }).notNull(),
  assignedRegions: text("assigned_regions").array(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User subscriptions for tier management
export const userSubscriptions = pgTable("user_subscriptions", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  tier: varchar("tier", { enum: ["basic", "premium", "legacy"] }).notNull(),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  status: varchar("status", { enum: ["active", "canceled", "past_due", "unpaid"] }).default("active"),
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User sessions for JWT token management
export const userSessions = pgTable("user_sessions", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  tokenHash: varchar("token_hash").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  userAgent: text("user_agent"),
  ipAddress: varchar("ip_address"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Admin action logs for audit trail
export const adminLogs = pgTable("admin_logs", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  adminId: varchar("admin_id").references(() => users.id).notNull(),
  action: varchar("action").notNull(),
  targetType: varchar("target_type"), // user, product, content, etc.
  targetId: varchar("target_id"),
  details: jsonb("details"),
  ipAddress: varchar("ip_address"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type AdminRole = typeof adminRoles.$inferSelect;
export type UserSubscription = typeof userSubscriptions.$inferSelect;
export type UserSession = typeof userSessions.$inferSelect;
export type AdminLog = typeof adminLogs.$inferSelect;

// Newsletter subscriptions
export const newsletters = pgTable("newsletters", {
  id: serial("id").primaryKey(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  status: varchar("status").default("active"),
  source: varchar("source").default("website"),
  preferences: jsonb("preferences"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Enhanced Categories with cultural context
export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  description: text("description"),
  parentId: integer("parent_id"),
  icon: varchar("icon", { length: 10 }),
  culturalContext: text("cultural_context"), // Historical and cultural significance
  primaryRegions: text("primary_regions").array(), // Regions where this category is prominent
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Enhanced Vendors with comprehensive seller features
export const vendors = pgTable("vendors", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(), // Links to users table
  name: varchar("name", { length: 100 }).notNull(),
  email: varchar("email", { length: 100 }).notNull().unique(),
  phone: varchar("phone", { length: 20 }),
  storeName: varchar("store_name", { length: 100 }).notNull(),
  storeDescription: text("store_description"),
  storeSlug: varchar("store_slug", { length: 100 }).notNull().unique(),
  culturalIdentity: text("cultural_identity"), // e.g., "Igbo Traditional Weaving", "Tuareg Silverwork"
  originStory: text("origin_story"), // Vendor's cultural heritage story
  specializations: text("specializations").array(), // Product categories they focus on
  country: varchar("country", { length: 50 }).notNull(),
  region: varchar("region", { length: 50 }),
  culturalBackground: varchar("cultural_background", { length: 100 }),
  languages: text("languages").array(),
  profileImage: text("profile_image"),
  storeBanner: text("store_banner"),
  businessLicense: text("business_license"), // Document verification
  identityDocument: text("identity_document"), // ID verification
  bankAccount: text("bank_account"), // Encrypted payment info
  mobileWallet: text("mobile_wallet"), // Mobile money details
  shippingZones: text("shipping_zones").array(),
  averageRating: decimal("average_rating", { precision: 3, scale: 2 }).default("0.00"),
  totalSales: decimal("total_sales", { precision: 12, scale: 2 }).default("0.00"),
  isVerified: boolean("is_verified").default(false),
  isActive: boolean("is_active").default(true),
  verificationStatus: varchar("verification_status").default("pending"), // pending, verified, rejected
  onboardingCompleted: boolean("onboarding_completed").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Enhanced Products with category-specific fields and cultural storytelling
export const products = pgTable("products", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  vendorId: varchar("vendor_id").notNull(),
  categoryId: integer("category_id").notNull(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  description: text("description").notNull(),
  story: text("story"), // Cultural story and significance
  originStory: text("origin_story"), // Deep cultural heritage story
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  compareAtPrice: decimal("compare_at_price", { precision: 10, scale: 2 }),
  sku: varchar("sku", { length: 100 }),
  inventory: integer("inventory").default(0),
  images: text("images").array(),
  culturalTags: text("cultural_tags").array(), // Yoruba, Igbo, Hausa, etc.
  tribalOrigin: varchar("tribal_origin"), // Specific tribe/ethnic group
  traditionalUse: text("traditional_use"), // How it's traditionally used
  materials: text("materials").array(),
  craftingTechnique: text("crafting_technique"), // Traditional methods used
  craftingTime: varchar("crafting_time"),
  artisanStory: text("artisan_story"),
  regionOfOrigin: varchar("region_of_origin"),
  countryOfOrigin: varchar("country_of_origin"),
  languageOfOrigin: varchar("language_of_origin"),
  seasonalAvailability: varchar("seasonal_availability"),
  // Category-specific fields
  sizeOptions: text("size_options").array(), // Fashion
  colorOptions: text("color_options").array(),
  fabricType: varchar("fabric_type"), // Fashion
  careInstructions: text("care_instructions"), // Fashion
  expiryDate: timestamp("expiry_date"), // Food
  storageInstructions: text("storage_instructions"), // Food
  ingredients: text("ingredients").array(), // Beauty/Food
  skinTypeCompatibility: text("skin_type_compatibility").array(), // Beauty
  artMedium: varchar("art_medium"), // Art
  yearCreated: integer("year_created"), // Art
  artistBio: text("artist_bio"), // Art
  metalType: varchar("metal_type"), // Jewelry
  gemstones: text("gemstones").array(), // Jewelry
  symbolism: text("symbolism"), // Cultural meaning
  isActive: boolean("is_active").default(true),
  isFeatured: boolean("is_featured").default(false),
  weight: decimal("weight", { precision: 8, scale: 2 }),
  dimensions: varchar("dimensions"),
  shippingInfo: text("shipping_info"),
  averageRating: decimal("average_rating", { precision: 3, scale: 2 }).default("0.00"),
  totalViews: integer("total_views").default(0),
  totalSales: integer("total_sales").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Enhanced Customers with cultural interests
export const customers = pgTable("customers", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull(), // Links to users table
  email: varchar("email", { length: 100 }).notNull().unique(),
  firstName: varchar("first_name", { length: 50 }).notNull(),
  lastName: varchar("last_name", { length: 50 }).notNull(),
  phone: varchar("phone", { length: 20 }),
  culturalInterests: text("cultural_interests").array(), // Preferred cultural categories
  preferredRegions: text("preferred_regions").array(), // Regions of interest
  shippingAddress: jsonb("shipping_address"),
  billingAddress: jsonb("billing_address"),
  totalOrders: integer("total_orders").default(0),
  totalSpent: decimal("total_spent", { precision: 12, scale: 2 }).default("0.00"),
  loyaltyPoints: integer("loyalty_points").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Enhanced Orders with fulfillment tracking
export const orders = pgTable("orders", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  customerId: varchar("customer_id").notNull(),
  vendorId: varchar("vendor_id").notNull(),
  orderNumber: varchar("order_number").notNull().unique(),
  status: varchar("status").default("pending"), // pending, confirmed, processing, shipped, delivered, cancelled
  fulfillmentStatus: varchar("fulfillment_status").default("unfulfilled"), // unfulfilled, partial, fulfilled
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  shippingCost: decimal("shipping_cost", { precision: 10, scale: 2 }).default("0.00"),
  tax: decimal("tax", { precision: 10, scale: 2 }).default("0.00"),
  commission: decimal("commission", { precision: 10, scale: 2 }).default("0.00"), // MyBlak commission
  totalAmount: decimal("total_amount", { precision: 10, scale: 2 }).notNull(),
  vendorEarnings: decimal("vendor_earnings", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency").default("USD"),
  paymentMethod: varchar("payment_method"),
  paymentStatus: varchar("payment_status").default("pending"),
  trackingNumber: varchar("tracking_number"),
  estimatedDelivery: timestamp("estimated_delivery"),
  actualDelivery: timestamp("actual_delivery"),
  shippingAddress: jsonb("shipping_address"),
  billingAddress: jsonb("billing_address"),
  customerNotes: text("customer_notes"),
  vendorNotes: text("vendor_notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const orderItems = pgTable("order_items", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  orderId: varchar("order_id").notNull(),
  productId: varchar("product_id").notNull(),
  quantity: integer("quantity").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  totalPrice: decimal("total_price", { precision: 10, scale: 2 }).notNull(),
  selectedOptions: jsonb("selected_options"), // Size, color, etc.
});

// Enhanced Cart with selected options
export const cartItems = pgTable("cart_items", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  customerId: varchar("customer_id"),
  sessionId: varchar("session_id"),
  productId: varchar("product_id").notNull(),
  quantity: integer("quantity").notNull().default(1),
  price: decimal("price", { precision: 10, scale: 2 }).notNull(),
  selectedOptions: jsonb("selected_options"), // Size, color, etc.
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Product Reviews
export const reviews = pgTable("reviews", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  productId: varchar("product_id").notNull(),
  customerId: varchar("customer_id").notNull(),
  rating: integer("rating").notNull(), // 1-5 stars
  title: varchar("title", { length: 200 }),
  comment: text("comment"),
  isVerifiedPurchase: boolean("is_verified_purchase").default(false),
  isApproved: boolean("is_approved").default(true),
  helpfulVotes: integer("helpful_votes").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

// Wishlist
export const wishlistItems = pgTable("wishlist_items", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  customerId: varchar("customer_id").notNull(),
  productId: varchar("product_id").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Vendor Analytics
export const vendorAnalytics = pgTable("vendor_analytics", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  vendorId: varchar("vendor_id").notNull(),
  date: timestamp("date").notNull(),
  productViews: integer("product_views").default(0),
  storeViews: integer("store_views").default(0),
  orders: integer("orders").default(0),
  revenue: decimal("revenue", { precision: 12, scale: 2 }).default("0.00"),
  cartAdditions: integer("cart_additions").default(0),
  cartAbandonment: integer("cart_abandonment").default(0),
});

// Messages between customers and vendors
export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().notNull().default(sql`gen_random_uuid()`),
  senderId: varchar("sender_id").notNull(),
  receiverId: varchar("receiver_id").notNull(),
  productId: varchar("product_id"), // Optional - if message is about a specific product
  orderId: varchar("order_id"), // Optional - if message is about an order
  subject: varchar("subject", { length: 200 }),
  message: text("message").notNull(),
  isRead: boolean("is_read").default(false),
  messageType: varchar("message_type").default("inquiry"), // inquiry, order_update, support
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const vendorsRelations = relations(vendors, ({ many, one }) => ({
  products: many(products),
  orders: many(orders),
  user: one(users, { fields: [vendors.userId], references: [users.id] }),
}));

export const categoriesRelations = relations(categories, ({ many, one }) => ({
  products: many(products),
  parent: one(categories, { fields: [categories.parentId], references: [categories.id] }),
  children: many(categories),
}));

export const productsRelations = relations(products, ({ one, many }) => ({
  vendor: one(vendors, { fields: [products.vendorId], references: [vendors.id] }),
  category: one(categories, { fields: [products.categoryId], references: [categories.id] }),
  orderItems: many(orderItems),
  cartItems: many(cartItems),
  reviews: many(reviews),
  wishlistItems: many(wishlistItems),
}));

export const customersRelations = relations(customers, ({ many, one }) => ({
  orders: many(orders),
  cartItems: many(cartItems),
  reviews: many(reviews),
  wishlistItems: many(wishlistItems),
  user: one(users, { fields: [customers.userId], references: [users.id] }),
}));

export const ordersRelations = relations(orders, ({ one, many }) => ({
  customer: one(customers, { fields: [orders.customerId], references: [customers.id] }),
  vendor: one(vendors, { fields: [orders.vendorId], references: [vendors.id] }),
  orderItems: many(orderItems),
}));

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, { fields: [orderItems.orderId], references: [orders.id] }),
  product: one(products, { fields: [orderItems.productId], references: [products.id] }),
}));

export const cartItemsRelations = relations(cartItems, ({ one }) => ({
  product: one(products, { fields: [cartItems.productId], references: [products.id] }),
  customer: one(customers, { fields: [cartItems.customerId], references: [customers.id] }),
}));

export const reviewsRelations = relations(reviews, ({ one }) => ({
  product: one(products, { fields: [reviews.productId], references: [products.id] }),
  customer: one(customers, { fields: [reviews.customerId], references: [customers.id] }),
}));

// Zod schemas for validation
export const insertNewsletterSchema = createInsertSchema(newsletters).pick({
  email: true,
  preferences: true,
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  lastLogin: true,
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  role: z.enum(["user", "seller", "correspondent"]).default("user"),
});

export const insertVendorSchema = createInsertSchema(vendors).omit({
  id: true,
  averageRating: true,
  totalSales: true,
  createdAt: true,
  updatedAt: true,
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  averageRating: true,
  totalViews: true,
  totalSales: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCustomerSchema = createInsertSchema(customers).omit({
  id: true,
  totalOrders: true,
  totalSpent: true,
  loyaltyPoints: true,
  createdAt: true,
  updatedAt: true,
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  orderNumber: true,
  createdAt: true,
  updatedAt: true,
});

export const insertCartItemSchema = createInsertSchema(cartItems).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  isVerifiedPurchase: true,
  isApproved: true,
  helpfulVotes: true,
  createdAt: true,
});

// Type exports
export type InsertNewsletter = z.infer<typeof insertNewsletterSchema>;
export type Newsletter = typeof newsletters.$inferSelect;

export type InsertVendor = z.infer<typeof insertVendorSchema>;
export type Vendor = typeof vendors.$inferSelect;

export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

export type InsertCustomer = z.infer<typeof insertCustomerSchema>;
export type Customer = typeof customers.$inferSelect;

export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;

export type CartItem = typeof cartItems.$inferSelect;
export type Category = typeof categories.$inferSelect;
export type Review = typeof reviews.$inferSelect;
export type WishlistItem = typeof wishlistItems.$inferSelect;
export type VendorAnalytics = typeof vendorAnalytics.$inferSelect;
export type Message = typeof messages.$inferSelect;

// Static data interfaces (for content that doesn't need database storage)
export interface Platform {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  link: string;
}

export interface Story {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  link: string;
}

export interface Location {
  id: string;
  name: string;
  description: string;
  stories: number;
  coordinates: [number, number];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}