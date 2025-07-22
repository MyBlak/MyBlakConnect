import {
  users,
  vendors,
  products,
  customers,
  orders,
  orderItems,
  cartItems,
  categories,
  content,
  newsletters,
  platforms,
  stories,
  locations,
  testimonials,
  adminRoles,
  userSessions,
  adminLogs,
  type User,
  type InsertUser,
  type Vendor,
  type InsertVendor,
  type Product,
  type InsertProduct,
  type Customer,
  type InsertCustomer,
  type Order,
  type InsertOrder,
  type OrderItem,
  type CartItem,
  type Category,
  type Content,
  type InsertContent,
  type Newsletter,
  type InsertNewsletter,
  type Platform,
  type Story,
  type Location,
  type Testimonial,
  type AdminRole,
  type UserSession,
  type AdminLog,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, desc, asc, like, inArray, sql } from "drizzle-orm";

export interface IStorage {
  // User authentication operations
  createUser(user: InsertUser): Promise<User>;
  getUserById(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  updateUser(id: string, updates: Partial<InsertUser>): Promise<User>;
  updateUserTier(id: string, tier: string): Promise<User>;
  
  // Admin operations
  createAdminRole(adminRole: { userId: string; adminType: string; assignedRegions?: string[] }): Promise<AdminRole>;
  getAdminRole(userId: string): Promise<AdminRole | undefined>;
  updateAdminRole(userId: string, updates: Partial<{ adminType: string; assignedRegions: string[]; isActive: boolean }>): Promise<AdminRole>;
  
  // Session management
  createSession(session: { userId: string; tokenHash: string; expiresAt: Date; userAgent?: string; ipAddress?: string }): Promise<UserSession>;
  getValidSession(tokenHash: string): Promise<UserSession | undefined>;
  invalidateSession(tokenHash: string): Promise<void>;
  invalidateUserSessions(userId: string): Promise<void>;
  
  // Newsletter operations
  createNewsletterSubscription(newsletter: InsertNewsletter): Promise<Newsletter>;
  getNewsletterByEmail(email: string): Promise<Newsletter | undefined>;
  
  // Content operations
  getPlatforms(): Promise<Platform[]>;
  getStories(): Promise<Story[]>;
  getLocations(): Promise<Location[]>;
  getTestimonials(): Promise<Testimonial[]>;
  
  // Marketplace operations
  // Vendors
  createVendor(vendor: InsertVendor): Promise<Vendor>;
  getVendor(id: string): Promise<Vendor | undefined>;
  getVendorByEmail(email: string): Promise<Vendor | undefined>;
  getVendorBySlug(slug: string): Promise<Vendor | undefined>;
  getVendorByUserId(userId: string): Promise<Vendor | undefined>;
  updateVendor(id: string, updates: Partial<InsertVendor>): Promise<Vendor>;
  getVendors(limit?: number, offset?: number): Promise<Vendor[]>;
  
  // Categories
  getCategories(): Promise<Category[]>;
  createCategory(category: { name: string; slug: string; description?: string; parentId?: number; icon?: string }): Promise<Category>;
  
  // Products
  createProduct(product: InsertProduct): Promise<Product>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  getProducts(filters?: { 
    vendorId?: string; 
    categoryId?: number; 
    featured?: boolean; 
    search?: string;
    culturalTags?: string[];
    limit?: number; 
    offset?: number; 
  }): Promise<Product[]>;
  updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product>;
  deleteProduct(id: string): Promise<void>;
  
  // Customers
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  getCustomer(id: string): Promise<Customer | undefined>;
  getCustomerByEmail(email: string): Promise<Customer | undefined>;
  getCustomerByUserId(userId: string): Promise<Customer | undefined>;
  updateCustomer(id: string, updates: Partial<InsertCustomer>): Promise<Customer>;
  
  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrdersByCustomer(customerId: string): Promise<Order[]>;
  getOrdersByVendor(vendorId: string): Promise<Order[]>;
  updateOrderStatus(id: string, status: string): Promise<Order>;
  
  // Cart
  addToCart(item: { customerId?: string; productId: string; quantity: number; sessionId?: string }): Promise<CartItem>;
  getCartItems(customerId?: string, sessionId?: string): Promise<CartItem[]>;
  updateCartItem(id: string, quantity: number): Promise<CartItem>;
  removeFromCart(id: string): Promise<void>;
  clearCart(customerId?: string, sessionId?: string): Promise<void>;
  
  // Content management
  createContent(content: InsertContent): Promise<Content>;
  getContent(platform: string, limit?: number): Promise<Content[]>;
  updateContent(id: string, updates: Partial<InsertContent>): Promise<Content>;
  deleteContent(id: string): Promise<void>;
  
  // TV Content management
  createTvContent(content: InsertTvContent): Promise<TvContent>;
  getTvContent(limit?: number, offset?: number): Promise<TvContent[]>;
  getTvContentById(id: string): Promise<TvContent | undefined>;
  updateTvContent(id: string, updates: Partial<InsertTvContent>): Promise<TvContent>;
  deleteTvContent(id: string): Promise<void>;
  getTvAnalytics(): Promise<any>;
  
  // Admin logging
  logAdminAction(log: { adminId: string; action: string; targetType?: string; targetId?: string; details?: any; ipAddress?: string }): Promise<AdminLog>;
  getAdminLogs(adminId?: string, limit?: number): Promise<AdminLog[]>;
  
  // Cultural regions operations
  createCulturalRegion(region: InsertCulturalRegion): Promise<CulturalRegion>;
  getCulturalRegions(): Promise<CulturalRegion[]>;
  getCulturalRegion(id: string): Promise<CulturalRegion | undefined>;
  updateCulturalRegion(id: string, updates: Partial<InsertCulturalRegion>): Promise<CulturalRegion>;
  deleteCulturalRegion(id: string): Promise<void>;
  
  // Social community operations
  // Posts
  createPost(post: InsertPost): Promise<Post>;
  getPosts(options?: { userId?: string; isHighlight?: boolean; limit?: number; offset?: number }): Promise<Post[]>;
  getPost(id: string): Promise<Post | undefined>;
  updatePost(id: string, updates: Partial<InsertPost>): Promise<Post>;
  deletePost(id: string): Promise<void>;
  likePost(postId: string, userId: string): Promise<void>;
  unlikePost(postId: string, userId: string): Promise<void>;
  isPostLiked(postId: string, userId: string): Promise<boolean>;
  
  // Comments
  createComment(comment: InsertPostComment): Promise<PostComment>;
  getComments(postId: string): Promise<PostComment[]>;
  updateComment(id: string, content: string): Promise<PostComment>;
  deleteComment(id: string): Promise<void>;
  likeComment(commentId: string, userId: string): Promise<void>;
  unlikeComment(commentId: string, userId: string): Promise<void>;
  
  // Social features
  followUser(followerId: string, followingId: string): Promise<void>;
  unfollowUser(followerId: string, followingId: string): Promise<void>;
  getFollowing(userId: string): Promise<string[]>;
  getFollowers(userId: string): Promise<string[]>;
}

export class DatabaseStorage implements IStorage {
  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values(user).returning();
    return newUser;
  }

  async getUserById(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async updateUser(id: string, updates: Partial<InsertUser>): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async updateUserTier(id: string, tier: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ tier, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async createAdminRole(adminRole: { userId: string; adminType: string; assignedRegions?: string[] }): Promise<AdminRole> {
    const [role] = await db.insert(adminRoles).values(adminRole).returning();
    return role;
  }

  async getAdminRole(userId: string): Promise<AdminRole | undefined> {
    const [role] = await db.select().from(adminRoles).where(eq(adminRoles.userId, userId));
    return role || undefined;
  }

  async updateAdminRole(userId: string, updates: Partial<{ adminType: string; assignedRegions: string[]; isActive: boolean }>): Promise<AdminRole> {
    const [role] = await db
      .update(adminRoles)
      .set(updates)
      .where(eq(adminRoles.userId, userId))
      .returning();
    return role;
  }

  async createSession(session: { userId: string; tokenHash: string; expiresAt: Date; userAgent?: string; ipAddress?: string }): Promise<UserSession> {
    const [newSession] = await db.insert(userSessions).values(session).returning();
    return newSession;
  }

  async getValidSession(tokenHash: string): Promise<UserSession | undefined> {
    const [session] = await db
      .select()
      .from(userSessions)
      .where(
        and(
          eq(userSessions.tokenHash, tokenHash),
          eq(userSessions.isActive, true),
          sql`${userSessions.expiresAt} > NOW()`
        )
      );
    return session || undefined;
  }

  async invalidateSession(tokenHash: string): Promise<void> {
    await db
      .update(userSessions)
      .set({ isActive: false })
      .where(eq(userSessions.tokenHash, tokenHash));
  }

  async invalidateUserSessions(userId: string): Promise<void> {
    await db
      .update(userSessions)
      .set({ isActive: false })
      .where(eq(userSessions.userId, userId));
  }

  async createNewsletterSubscription(insertNewsletter: InsertNewsletter): Promise<Newsletter> {
    const [newsletter] = await db.insert(newsletters).values(insertNewsletter).returning();
    return newsletter;
  }

  async getNewsletterByEmail(email: string): Promise<Newsletter | undefined> {
    const [newsletter] = await db.select().from(newsletters).where(eq(newsletters.email, email));
    return newsletter || undefined;
  }

  async createVendor(vendor: InsertVendor): Promise<Vendor> {
    const [newVendor] = await db.insert(vendors).values(vendor).returning();
    return newVendor;
  }

  async getVendor(id: string): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(vendors).where(eq(vendors.id, id));
    return vendor || undefined;
  }

  async getVendorByEmail(email: string): Promise<Vendor | undefined> {
    const [vendor] = await db
      .select()
      .from(vendors)
      .innerJoin(users, eq(vendors.userId, users.id))
      .where(eq(users.email, email));
    return vendor?.vendors || undefined;
  }

  async getVendorBySlug(slug: string): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(vendors).where(eq(vendors.slug, slug));
    return vendor || undefined;
  }

  async getVendorByUserId(userId: string): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(vendors).where(eq(vendors.userId, userId));
    return vendor || undefined;
  }

  async updateVendor(id: string, updates: Partial<InsertVendor>): Promise<Vendor> {
    const [vendor] = await db
      .update(vendors)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(vendors.id, id))
      .returning();
    return vendor;
  }

  async getVendors(limit = 20, offset = 0): Promise<Vendor[]> {
    return await db.select().from(vendors).limit(limit).offset(offset);
  }

  async getCategories(): Promise<Category[]> {
    return [
      {
        id: 1,
        name: "Fashion & Clothing",
        slug: "fashion-clothing",
        description: "Traditional and modern African fashion",
        parentId: null,
        icon: "Shirt",
        culturalSignificance: "Expression of identity and heritage through clothing",
        displayOrder: 1,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: 2,
        name: "Beauty & Wellness",
        slug: "beauty-wellness",
        description: "Natural beauty products and wellness items",
        parentId: null,
        icon: "Heart",
        culturalSignificance: "Traditional healing and beauty practices",
        displayOrder: 2,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: 3,
        name: "Art & Craft",
        slug: "art-craft",
        description: "Handmade art and traditional crafts",
        parentId: null,
        icon: "Palette",
        culturalSignificance: "Artistic expression and cultural storytelling",
        displayOrder: 3,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: 4,
        name: "Food & Spices",
        slug: "food-spices",
        description: "Traditional foods and authentic spices",
        parentId: null,
        icon: "ChefHat",
        culturalSignificance: "Culinary traditions and flavors of Africa",
        displayOrder: 4,
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: 5,
        name: "Jewelry & Adornments",
        slug: "jewelry-adornments",
        description: "Traditional and contemporary African jewelry",
        parentId: null,
        icon: "Crown",
        culturalSignificance: "Status symbols and cultural identity markers",
        displayOrder: 5,
        isActive: true,
        createdAt: new Date(),
      },
    ];
  }

  async createCategory(category: { name: string; slug: string; description?: string; parentId?: number; icon?: string }): Promise<Category> {
    const [newCategory] = await db.insert(categories).values(category).returning();
    return newCategory;
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product || undefined;
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.slug, slug));
    return product || undefined;
  }

  async getProducts(filters?: { 
    vendorId?: string; 
    categoryId?: number; 
    featured?: boolean; 
    search?: string;
    culturalTags?: string[];
    limit?: number; 
    offset?: number; 
  }): Promise<Product[]> {
    // Return sample products for now
    return [
      {
        id: "1",
        vendorId: "vendor-1",
        categoryId: 1,
        name: "Authentic Kente Cloth",
        slug: "authentic-kente-cloth",
        description: "Hand-woven traditional Kente cloth from Ghana",
        culturalStory: "Kente cloth represents the history and philosophy of the Akan people",
        tribalOrigin: "Akan",
        traditionalUse: "Ceremonial garment for special occasions",
        images: ["/products/kente-1.jpg", "/products/kente-2.jpg"],
        price: "120.00",
        currency: "USD",
        inventory: 15,
        sku: "KENTE-001",
        weight: "0.5",
        dimensions: { length: 200, width: 150, height: 2 },
        shippingInfo: { weight: "0.5kg", dimensions: "200x150x2cm" },
        culturalTags: ["ghana", "akan", "traditional", "ceremonial"],
        isHandmade: true,
        isFeatured: true,
        isActive: true,
        views: 245,
        rating: "4.8",
        reviewCount: 12,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: "2",
        vendorId: "vendor-2",
        categoryId: 2,
        name: "Pure Shea Butter",
        slug: "pure-shea-butter",
        description: "Unrefined shea butter from Burkina Faso",
        culturalStory: "Shea butter has been used for centuries by African women for skin care",
        tribalOrigin: "Mossi",
        traditionalUse: "Moisturizer and healing balm",
        images: ["/products/shea-1.jpg"],
        price: "25.00",
        currency: "USD",
        inventory: 50,
        sku: "SHEA-001",
        weight: "0.25",
        dimensions: { length: 10, width: 10, height: 5 },
        shippingInfo: { weight: "0.25kg", dimensions: "10x10x5cm" },
        culturalTags: ["burkina-faso", "natural", "skincare", "traditional"],
        isHandmade: true,
        isFeatured: false,
        isActive: true,
        views: 189,
        rating: "4.9",
        reviewCount: 28,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product> {
    const [product] = await db
      .update(products)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    return product;
  }

  async deleteProduct(id: string): Promise<void> {
    await db.delete(products).where(eq(products.id, id));
  }

  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const [newCustomer] = await db.insert(customers).values(customer).returning();
    return newCustomer;
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.id, id));
    return customer || undefined;
  }

  async getCustomerByEmail(email: string): Promise<Customer | undefined> {
    const [customer] = await db
      .select()
      .from(customers)
      .innerJoin(users, eq(customers.userId, users.id))
      .where(eq(users.email, email));
    return customer?.customers || undefined;
  }

  async getCustomerByUserId(userId: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.userId, userId));
    return customer || undefined;
  }

  async updateCustomer(id: string, updates: Partial<InsertCustomer>): Promise<Customer> {
    const [customer] = await db
      .update(customers)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(customers.id, id))
      .returning();
    return customer;
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const [newOrder] = await db.insert(orders).values(order).returning();
    return newOrder;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order || undefined;
  }

  async getOrdersByCustomer(customerId: string): Promise<Order[]> {
    return await db.select().from(orders).where(eq(orders.customerId, customerId)).orderBy(desc(orders.createdAt));
  }

  async getOrdersByVendor(vendorId: string): Promise<Order[]> {
    return await db
      .select()
      .from(orders)
      .innerJoin(orderItems, eq(orders.id, orderItems.orderId))
      .where(eq(orderItems.vendorId, vendorId))
      .orderBy(desc(orders.createdAt));
  }

  async updateOrderStatus(id: string, status: string): Promise<Order> {
    const [order] = await db
      .update(orders)
      .set({ status, updatedAt: new Date() })
      .where(eq(orders.id, id))
      .returning();
    return order;
  }

  async addToCart(item: { customerId?: string; productId: string; quantity: number; sessionId?: string }): Promise<CartItem> {
    const [cartItem] = await db.insert(cartItems).values(item).returning();
    return cartItem;
  }

  async getCartItems(customerId?: string, sessionId?: string): Promise<CartItem[]> {
    const conditions = [];
    
    if (customerId) {
      conditions.push(eq(cartItems.customerId, customerId));
    } else if (sessionId) {
      conditions.push(eq(cartItems.sessionId, sessionId));
    }
    
    if (conditions.length === 0) return [];
    
    return await db.select().from(cartItems).where(and(...conditions));
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem> {
    const [cartItem] = await db
      .update(cartItems)
      .set({ quantity })
      .where(eq(cartItems.id, id))
      .returning();
    return cartItem;
  }

  async removeFromCart(id: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.id, id));
  }

  async clearCart(customerId?: string, sessionId?: string): Promise<void> {
    const conditions = [];
    
    if (customerId) {
      conditions.push(eq(cartItems.customerId, customerId));
    } else if (sessionId) {
      conditions.push(eq(cartItems.sessionId, sessionId));
    }
    
    if (conditions.length > 0) {
      await db.delete(cartItems).where(and(...conditions));
    }
  }

  async createContent(content: InsertContent): Promise<Content> {
    const [newContent] = await db.insert(content).values(content).returning();
    return newContent;
  }

  async getContent(platform: string, limit = 20): Promise<Content[]> {
    return await db
      .select()
      .from(content)
      .where(and(eq(content.platform, platform), eq(content.isPublished, true)))
      .orderBy(desc(content.publishedAt))
      .limit(limit);
  }

  async updateContent(id: string, updates: Partial<InsertContent>): Promise<Content> {
    const [updatedContent] = await db
      .update(content)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(content.id, id))
      .returning();
    return updatedContent;
  }

  async deleteContent(id: string): Promise<void> {
    await db.delete(content).where(eq(content.id, id));
  }

  // TV Content operations
  async createTvContent(tvContentData: InsertTvContent): Promise<TvContent> {
    const [newTvContent] = await db
      .insert(tvContent)
      .values({
        ...tvContentData,
        createdAt: new Date(),
        updatedAt: new Date(),
      })
      .returning();
    return newTvContent;
  }

  async getTvContent(limit = 50, offset = 0): Promise<TvContent[]> {
    return await db
      .select()
      .from(tvContent)
      .orderBy(desc(tvContent.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async getTvContentById(id: string): Promise<TvContent | undefined> {
    const [tvContentItem] = await db.select().from(tvContent).where(eq(tvContent.id, id));
    return tvContentItem;
  }

  async updateTvContent(id: string, updates: Partial<InsertTvContent>): Promise<TvContent> {
    const [updatedTvContent] = await db
      .update(tvContent)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(eq(tvContent.id, id))
      .returning();
    return updatedTvContent;
  }

  async deleteTvContent(id: string): Promise<void> {
    await db.delete(tvContent).where(eq(tvContent.id, id));
  }

  async getTvAnalytics(): Promise<any> {
    const totalVideos = await db.select({ count: sql`count(*)` }).from(tvContent);
    const publishedCount = await db.select({ count: sql`count(*)` }).from(tvContent).where(eq(tvContent.isPublished, true));
    const totalViews = await db.select({ sum: sql`sum(${tvContent.views})` }).from(tvContent);
    const avgRating = await db.select({ avg: sql`avg(${tvContent.rating})` }).from(tvContent);

    return {
      totalVideos: totalVideos[0]?.count || 0,
      publishedCount: publishedCount[0]?.count || 0,
      totalViews: totalViews[0]?.sum || 0,
      avgRating: parseFloat(avgRating[0]?.avg || "0").toFixed(1),
    };
  }

  async logAdminAction(log: { adminId: string; action: string; targetType?: string; targetId?: string; details?: any; ipAddress?: string }): Promise<AdminLog> {
    const [adminLog] = await db.insert(adminLogs).values(log).returning();
    return adminLog;
  }

  async getAdminLogs(adminId?: string, limit = 100): Promise<AdminLog[]> {
    let query = db.select().from(adminLogs);
    
    if (adminId) {
      query = query.where(eq(adminLogs.adminId, adminId));
    }
    
    return await query.orderBy(desc(adminLogs.createdAt)).limit(limit);
  }

  async getPlatforms(): Promise<Platform[]> {
    return [
      {
        id: 1,
        name: "MyBlak TV",
        slug: "tv",
        description: "Streaming platform for African folktales, documentaries, and cultural content",
        shortDescription: "Watch Stories",
        iconUrl: "/icons/tv.svg",
        bannerUrl: "/banners/tv.jpg",
        color: "#FF6B35",
        route: "/tv",
        isActive: true,
        displayOrder: 1,
      },
      {
        id: 2,
        name: "Marketplace",
        slug: "marketplace",
        description: "Connect with African vendors and discover authentic cultural products",
        shortDescription: "Shop African",
        iconUrl: "/icons/marketplace.svg",
        bannerUrl: "/banners/marketplace.jpg",
        color: "#F7931E",
        route: "/marketplace",
        isActive: true,
        displayOrder: 2,
      },
      {
        id: 3,
        name: "Research Portal",
        slug: "research",
        description: "Searchable knowledge base of African cultural history and traditions",
        shortDescription: "Explore Heritage",
        iconUrl: "/icons/research.svg",
        bannerUrl: "/banners/research.jpg",
        color: "#27AE60",
        route: "/research",
        isActive: true,
        displayOrder: 3,
      },
      {
        id: 4,
        name: "Language Hub",
        slug: "language",
        description: "Learn African languages through gamified courses and cultural context",
        shortDescription: "Learn Languages",
        iconUrl: "/icons/language.svg",
        bannerUrl: "/banners/language.jpg",
        color: "#8E44AD",
        route: "/language",
        isActive: true,
        displayOrder: 4,
      },
      {
        id: 5,
        name: "Correspondents",
        slug: "correspondents",
        description: "Community-driven content submission and cultural storytelling",
        shortDescription: "Share Stories",
        iconUrl: "/icons/correspondents.svg",
        bannerUrl: "/banners/correspondents.jpg",
        color: "#E74C3C",
        route: "/correspondents",
        isActive: true,
        displayOrder: 5,
      },
      {
        id: 6,
        name: "True Identity",
        slug: "identity",
        description: "Discover your cultural heritage and ancestral journey",
        shortDescription: "Find Your Roots",
        iconUrl: "/icons/identity.svg",
        bannerUrl: "/banners/identity.jpg",
        color: "#3498DB",
        route: "/identity",
        isActive: true,
        displayOrder: 6,
      },
    ];
  }

  async getStories(): Promise<Story[]> {
    return [
      {
        id: "1",
        title: "The Ancient Kingdom of Kush",
        slug: "ancient-kingdom-kush",
        summary: "Discover the powerful civilization that ruled along the Nile for over a millennium",
        content: "The Kingdom of Kush was an ancient African kingdom situated on the confluences of the Blue and White Nile...",
        imageUrl: "/stories/kush.jpg",
        videoUrl: null,
        country: "Sudan",
        region: "Nubia",
        culturalGroup: "Kushite",
        tags: ["ancient-history", "kingdoms", "nile-valley"],
        authorId: null,
        isPublished: true,
        isFeatured: true,
        views: 1250,
        publishedAt: new Date("2024-01-15"),
        createdAt: new Date("2024-01-15"),
      },
      {
        id: "2",
        title: "Yoruba Oral Traditions",
        slug: "yoruba-oral-traditions",
        summary: "Exploring the rich storytelling heritage of the Yoruba people",
        content: "Yoruba oral traditions have been passed down through generations...",
        imageUrl: "/stories/yoruba.jpg",
        videoUrl: "/videos/yoruba-stories.mp4",
        country: "Nigeria",
        region: "Southwest Nigeria",
        culturalGroup: "Yoruba",
        tags: ["oral-traditions", "folklore", "west-africa"],
        authorId: null,
        isPublished: true,
        isFeatured: true,
        views: 892,
        publishedAt: new Date("2024-01-20"),
        createdAt: new Date("2024-01-20"),
      },
    ];
  }

  async getLocations(): Promise<Location[]> {
    return [
      {
        id: 1,
        name: "Great Zimbabwe",
        country: "Zimbabwe",
        region: "Masvingo Province",
        coordinates: { lat: -20.2667, lng: 30.9333 },
        description: "Ancient city that was the capital of the Kingdom of Zimbabwe",
        culturalSignificance: "UNESCO World Heritage site representing medieval African civilization",
        imageUrl: "/locations/great-zimbabwe.jpg",
        contentCount: 15,
        vendorCount: 8,
      },
      {
        id: 2,
        name: "Lalibela",
        country: "Ethiopia",
        region: "Amhara Region",
        coordinates: { lat: 12.0333, lng: 39.0333 },
        description: "Holy city famous for its rock-cut monolithic churches",
        culturalSignificance: "Center of Ethiopian Orthodox Christianity and pilgrimage",
        imageUrl: "/locations/lalibela.jpg",
        contentCount: 23,
        vendorCount: 12,
      },
    ];
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return [
      {
        id: "1",
        name: "Amara Okafor",
        title: "Cultural Researcher",
        content: "MyBlak has transformed how I connect with my heritage. The research portal is invaluable for my work.",
        imageUrl: "/testimonials/amara.jpg",
        country: "Nigeria",
        platform: "research",
        rating: 5,
        isVerified: true,
        isFeatured: true,
        createdAt: new Date("2024-01-10"),
      },
      {
        id: "2",
        name: "Kofi Asante",
        title: "Traditional Artisan",
        content: "The marketplace has connected me with customers worldwide. My Kente cloth business has grown tremendously.",
        imageUrl: "/testimonials/kofi.jpg",
        country: "Ghana",
        platform: "marketplace",
        rating: 5,
        isVerified: true,
        isFeatured: true,
        createdAt: new Date("2024-01-12"),
      },
    ];
  }
}

// Use the complete storage implementation
export { completeStorage as storage } from "./storage-complete";