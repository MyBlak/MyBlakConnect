import { 
  newsletters, type Newsletter, type InsertNewsletter, 
  type Platform, type Story, type Location, type Testimonial,
  users, type User, type InsertUser,
  adminRoles, type AdminRole,
  userSessions, type UserSession,
  userSubscriptions, type UserSubscription,
  adminLogs, type AdminLog,
  vendors, type Vendor, type InsertVendor,
  products, type Product, type InsertProduct,
  categories, type Category,
  customers, type Customer, type InsertCustomer,
  orders, type Order, type InsertOrder,
  orderItems, type OrderItem,
  cartItems, type CartItem, insertCartItemSchema
} from "@shared/schema";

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
  
  // Subscription management
  createSubscription(subscription: { userId: string; tier: string; stripeSubscriptionId?: string; currentPeriodStart: Date; currentPeriodEnd: Date }): Promise<UserSubscription>;
  getUserSubscription(userId: string): Promise<UserSubscription | undefined>;
  updateSubscription(userId: string, updates: Partial<{ tier: string; status: string; currentPeriodEnd: Date }>): Promise<UserSubscription>;
  
  // Admin logging
  logAdminAction(log: { adminId: string; action: string; targetType?: string; targetId?: string; details?: any; ipAddress?: string }): Promise<AdminLog>;
  getAdminLogs(adminId?: string, limit?: number): Promise<AdminLog[]>;
  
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
}

import { db } from "./db";
import { eq, gt, desc, and, or, ilike, inArray } from "drizzle-orm";

export class DatabaseStorage implements IStorage {
  // User authentication operations
  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(users).values({
      id: crypto.randomUUID(),
      ...user,
    }).returning();
    return newUser;
  }

  async getUserById(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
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

  // Admin operations
  async createAdminRole(adminRole: { userId: string; adminType: string; assignedRegions?: string[] }): Promise<AdminRole> {
    const [newAdminRole] = await db.insert(adminRoles).values({
      id: crypto.randomUUID(),
      ...adminRole,
    }).returning();
    return newAdminRole;
  }

  async getAdminRole(userId: string): Promise<AdminRole | undefined> {
    const [adminRole] = await db.select().from(adminRoles).where(eq(adminRoles.userId, userId));
    return adminRole;
  }

  async updateAdminRole(userId: string, updates: Partial<{ adminType: string; assignedRegions: string[]; isActive: boolean }>): Promise<AdminRole> {
    const [adminRole] = await db
      .update(adminRoles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(adminRoles.userId, userId))
      .returning();
    return adminRole;
  }

  // Session management
  async createSession(session: { userId: string; tokenHash: string; expiresAt: Date; userAgent?: string; ipAddress?: string }): Promise<UserSession> {
    const [newSession] = await db.insert(userSessions).values({
      id: crypto.randomUUID(),
      ...session,
    }).returning();
    return newSession;
  }

  async getValidSession(tokenHash: string): Promise<UserSession | undefined> {
    const [session] = await db
      .select()
      .from(userSessions)
      .where(and(eq(userSessions.tokenHash, tokenHash), gt(userSessions.expiresAt, new Date())));
    return session;
  }

  async invalidateSession(tokenHash: string): Promise<void> {
    await db.delete(userSessions).where(eq(userSessions.tokenHash, tokenHash));
  }

  async invalidateUserSessions(userId: string): Promise<void> {
    await db.delete(userSessions).where(eq(userSessions.userId, userId));
  }

  // Subscription management
  async createSubscription(subscription: { userId: string; tier: string; stripeSubscriptionId?: string; currentPeriodStart: Date; currentPeriodEnd: Date }): Promise<UserSubscription> {
    const [newSubscription] = await db.insert(userSubscriptions).values({
      id: crypto.randomUUID(),
      ...subscription,
    }).returning();
    return newSubscription;
  }

  async getUserSubscription(userId: string): Promise<UserSubscription | undefined> {
    const [subscription] = await db.select().from(userSubscriptions).where(eq(userSubscriptions.userId, userId));
    return subscription;
  }

  async updateSubscription(userId: string, updates: Partial<{ tier: string; status: string; currentPeriodEnd: Date }>): Promise<UserSubscription> {
    const [subscription] = await db
      .update(userSubscriptions)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(userSubscriptions.userId, userId))
      .returning();
    return subscription;
  }

  // Admin logging
  async logAdminAction(log: { adminId: string; action: string; targetType?: string; targetId?: string; details?: any; ipAddress?: string }): Promise<AdminLog> {
    const [newLog] = await db.insert(adminLogs).values({
      id: crypto.randomUUID(),
      ...log,
    }).returning();
    return newLog;
  }

  async getAdminLogs(adminId?: string, limit = 100): Promise<AdminLog[]> {
    let query = db.select().from(adminLogs);
    
    if (adminId) {
      query = query.where(eq(adminLogs.adminId, adminId));
    }
    
    return query.orderBy(desc(adminLogs.createdAt)).limit(limit);
  }

  async createNewsletterSubscription(insertNewsletter: InsertNewsletter): Promise<Newsletter> {
    const [newsletter] = await db.insert(newsletters).values(insertNewsletter).returning();
    return newsletter;
  }

  async getNewsletterByEmail(email: string): Promise<Newsletter | undefined> {
    const [newsletter] = await db.select().from(newsletters).where(eq(newsletters.email, email));
    return newsletter;
  }

  // Vendors
  async createVendor(vendor: InsertVendor): Promise<Vendor> {
    const [newVendor] = await db.insert(vendors).values(vendor).returning();
    return newVendor;
  }

  async getVendor(id: string): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(vendors).where(eq(vendors.id, id));
    return vendor;
  }

  async getVendorByEmail(email: string): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(vendors).where(eq(vendors.email, email));
    return vendor;
  }

  async getVendorBySlug(slug: string): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(vendors).where(eq(vendors.storeSlug, slug));
    return vendor;
  }

  async updateVendor(id: string, updates: Partial<InsertVendor>): Promise<Vendor> {
    const [updatedVendor] = await db.update(vendors).set({ ...updates, updatedAt: new Date() }).where(eq(vendors.id, id)).returning();
    return updatedVendor;
  }

  async getVendors(limit = 20, offset = 0): Promise<Vendor[]> {
    return await db.select().from(vendors).where(eq(vendors.isActive, true)).limit(limit).offset(offset);
  }

  // Categories
  async getCategories(): Promise<Category[]> {
    return await db.select().from(categories);
  }

  async createCategory(category: { name: string; slug: string; description?: string; parentId?: number; icon?: string }): Promise<Category> {
    const [newCategory] = await db.insert(categories).values(category).returning();
    return newCategory;
  }

  // Products
  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db.insert(products).values(product).returning();
    return newProduct;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.slug, slug));
    return product;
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
    const conditions = [eq(products.isActive, true)];
    
    if (filters?.vendorId) {
      conditions.push(eq(products.vendorId, filters.vendorId));
    }
    if (filters?.categoryId) {
      conditions.push(eq(products.categoryId, filters.categoryId));
    }
    if (filters?.featured) {
      conditions.push(eq(products.isFeatured, true));
    }
    if (filters?.search) {
      conditions.push(
        or(
          ilike(products.name, `%${filters.search}%`),
          ilike(products.description, `%${filters.search}%`)
        )!
      );
    }
    
    return await db.select().from(products)
      .where(and(...conditions))
      .limit(filters?.limit || 20)
      .offset(filters?.offset || 0);
  }

  async updateProduct(id: string, updates: Partial<InsertProduct>): Promise<Product> {
    const [updatedProduct] = await db.update(products).set({ ...updates, updatedAt: new Date() }).where(eq(products.id, id)).returning();
    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<void> {
    await db.update(products).set({ isActive: false }).where(eq(products.id, id));
  }

  // Customers
  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const [newCustomer] = await db.insert(customers).values(customer).returning();
    return newCustomer;
  }

  async getCustomer(id: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.id, id));
    return customer;
  }

  async getCustomerByEmail(email: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.email, email));
    return customer;
  }

  async updateCustomer(id: string, updates: Partial<InsertCustomer>): Promise<Customer> {
    const [updatedCustomer] = await db.update(customers).set({ ...updates, updatedAt: new Date() }).where(eq(customers.id, id)).returning();
    return updatedCustomer;
  }

  // Orders
  async createOrder(order: InsertOrder): Promise<Order> {
    const [newOrder] = await db.insert(orders).values(order).returning();
    return newOrder;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(orders).where(eq(orders.id, id));
    return order;
  }

  async getOrdersByCustomer(customerId: string): Promise<Order[]> {
    return await db.select().from(orders).where(eq(orders.customerId, customerId));
  }

  async getOrdersByVendor(vendorId: string): Promise<Order[]> {
    const result = await db.select({
      id: orders.id,
      customerId: orders.customerId,
      orderNumber: orders.orderNumber,
      status: orders.status,
      totalAmount: orders.totalAmount,
      shippingAmount: orders.shippingAmount,
      taxAmount: orders.taxAmount,
      stripePaymentIntentId: orders.stripePaymentIntentId,
      shippingAddress: orders.shippingAddress,
      billingAddress: orders.billingAddress,
      customerEmail: orders.customerEmail,
      customerName: orders.customerName,
      notes: orders.notes,
      createdAt: orders.createdAt,
      updatedAt: orders.updatedAt,
    }).from(orders)
      .innerJoin(orderItems, eq(orders.id, orderItems.orderId))
      .where(eq(orderItems.vendorId, vendorId));
    
    return result;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order> {
    const [updatedOrder] = await db.update(orders).set({ status, updatedAt: new Date() }).where(eq(orders.id, id)).returning();
    return updatedOrder;
  }

  // Cart
  async addToCart(item: { customerId?: string; productId: string; quantity: number; sessionId?: string }): Promise<CartItem> {
    // Check if item already exists in cart
    let existingItem;
    if (item.customerId) {
      [existingItem] = await db.select().from(cartItems)
        .where(and(eq(cartItems.customerId, item.customerId), eq(cartItems.productId, item.productId)));
    } else if (item.sessionId) {
      [existingItem] = await db.select().from(cartItems)
        .where(and(eq(cartItems.sessionId, item.sessionId), eq(cartItems.productId, item.productId)));
    }

    if (existingItem) {
      // Update quantity
      const [updatedItem] = await db.update(cartItems)
        .set({ quantity: existingItem.quantity + item.quantity, updatedAt: new Date() })
        .where(eq(cartItems.id, existingItem.id))
        .returning();
      return updatedItem;
    } else {
      // Add new item
      const [newItem] = await db.insert(cartItems).values(item).returning();
      return newItem;
    }
  }

  async getCartItems(customerId?: string, sessionId?: string): Promise<CartItem[]> {
    if (customerId) {
      return await db.select().from(cartItems).where(eq(cartItems.customerId, customerId));
    } else if (sessionId) {
      return await db.select().from(cartItems).where(eq(cartItems.sessionId, sessionId));
    }
    return [];
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem> {
    const [updatedItem] = await db.update(cartItems)
      .set({ quantity, updatedAt: new Date() })
      .where(eq(cartItems.id, id))
      .returning();
    return updatedItem;
  }

  async removeFromCart(id: string): Promise<void> {
    await db.delete(cartItems).where(eq(cartItems.id, id));
  }

  async clearCart(customerId?: string, sessionId?: string): Promise<void> {
    if (customerId) {
      await db.delete(cartItems).where(eq(cartItems.customerId, customerId));
    } else if (sessionId) {
      await db.delete(cartItems).where(eq(cartItems.sessionId, sessionId));
    }
  }

  async getPlatforms(): Promise<Platform[]> {
    return [
      {
        id: "tv",
        name: "MyBlak TV",
        description: "Stream authentic African content, documentaries, and original programming celebrating our diverse cultures.",
        icon: "fas fa-tv",
        image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        link: "/tv"
      },
      {
        id: "marketplace",
        name: "Marketplace",
        description: "Discover authentic African products, support local artisans, and connect with businesses across the continent.",
        icon: "fas fa-shopping-bag",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        link: "/marketplace"
      },
      {
        id: "language",
        name: "Language Hub",
        description: "Learn and preserve African languages through interactive courses and cultural immersion experiences.",
        icon: "fas fa-language",
        image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        link: "/languages"
      },
      {
        id: "research",
        name: "Research Center",
        description: "Access scholarly articles, historical archives, and cutting-edge research about Africa and its diaspora.",
        icon: "fas fa-microscope",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        link: "/research"
      },
      {
        id: "correspondents",
        name: "Correspondents",
        description: "Connect with local journalists and correspondents sharing authentic stories from across Africa.",
        icon: "fas fa-newspaper",
        image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        link: "/correspondents"
      },
      {
        id: "community",
        name: "Community",
        description: "Join discussions, network with professionals, and participate in cultural events and initiatives.",
        icon: "fas fa-users",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        link: "/community"
      }
    ];
  }

  async getStories(): Promise<Story[]> {
    return [
      {
        id: "tech-lagos",
        title: "Tech Revolution in Lagos",
        excerpt: "How young African entrepreneurs are building the next generation of fintech solutions, transforming financial access across the continent.",
        category: "Innovation",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        link: "/stories/tech-lagos"
      },
      {
        id: "ancient-arts",
        title: "Preserving Ancient Arts",
        excerpt: "Meet the artisans keeping traditional African textile arts alive while innovating for modern markets worldwide.",
        category: "Culture",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        link: "/stories/ancient-arts"
      },
      {
        id: "rhythms-unity",
        title: "Rhythms of Unity",
        excerpt: "Exploring how African music continues to influence global sounds while maintaining its authentic cultural roots.",
        category: "Music",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        link: "/stories/rhythms-unity"
      }
    ];
  }

  async getLocations(): Promise<Location[]> {
    return [
      {
        id: "lagos",
        name: "Lagos, Nigeria",
        description: "Economic powerhouse with thriving tech scene",
        stories: 12,
        coordinates: [6.5244, 3.3792]
      },
      {
        id: "nairobi",
        name: "Nairobi, Kenya",
        description: "Innovation hub of East Africa",
        stories: 8,
        coordinates: [-1.2921, 36.8219]
      },
      {
        id: "cape-town",
        name: "Cape Town, South Africa",
        description: "Cultural diversity and natural beauty",
        stories: 15,
        coordinates: [-33.9249, 18.4241]
      }
    ];
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return [
      {
        id: "amara",
        name: "Amara Okafor",
        role: "Tech Entrepreneur",
        quote: "MyBlak has been instrumental in connecting me with other African innovators. The platform's marketplace helped me reach customers across the continent.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        rating: 5
      },
      {
        id: "kofi",
        name: "Kofi Asante",
        role: "Cultural Historian",
        quote: "The Research Center is a treasure trove of African history. I've contributed several papers and connected with scholars worldwide.",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        rating: 5
      },
      {
        id: "fatima",
        name: "Fatima Diallo",
        role: "Language Teacher",
        quote: "Through the Language Hub, I'm helping preserve Wolof while learning Amharic. The cultural exchange is incredible.",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b898?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        rating: 5
      }
    ];
  }
}

export const storage = new DatabaseStorage();
