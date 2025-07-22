import { db } from "./db";
import { eq, desc, and, or, like, count, sql, asc } from "drizzle-orm";
import * as schema from "@shared/schema-enhanced";
import type {
  User, InsertUser, UserProfile, InsertUserProfile,
  AdminRole, InsertAdminRole, AdminLog, InsertAdminLog,
  TvContent, InsertTvContent, TvInteraction, InsertTvInteraction,
  Vendor, InsertVendor, Product, InsertProduct, Category, InsertCategory,
  Customer, InsertCustomer, Order, InsertOrder, OrderItem, InsertOrderItem,
  ResearchArticle, InsertResearchArticle,
  LanguageCourse, InsertLanguageCourse, LanguageLesson, InsertLanguageLesson,
  LanguageProgress, InsertLanguageProgress,
  CorrespondentStory, InsertCorrespondentStory,
  CulturalHeritageProfile, InsertCulturalHeritageProfile,
  CommunityPost, InsertCommunityPost, PostComment, InsertPostComment,
  Newsletter, InsertNewsletter, GlobalContent, InsertGlobalContent
} from "@shared/schema-enhanced";

export interface IEnhancedStorage {
  // ===== USER MANAGEMENT =====
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  deleteUser(id: string): Promise<boolean>;
  
  // User Profiles
  getUserProfile(userId: string): Promise<UserProfile | undefined>;
  createUserProfile(profile: InsertUserProfile): Promise<UserProfile>;
  updateUserProfile(userId: string, updates: Partial<UserProfile>): Promise<UserProfile | undefined>;
  
  // ===== ADMIN MANAGEMENT =====
  createAdminRole(role: InsertAdminRole): Promise<AdminRole>;
  getAdminRole(userId: string): Promise<AdminRole | undefined>;
  updateAdminRole(userId: string, updates: Partial<AdminRole>): Promise<AdminRole | undefined>;
  logAdminAction(log: InsertAdminLog): Promise<AdminLog>;
  getAdminLogs(limit?: number, offset?: number): Promise<AdminLog[]>;
  
  // ===== TV PLATFORM =====
  createTvContent(content: InsertTvContent): Promise<TvContent>;
  getTvContent(limit?: number, offset?: number): Promise<TvContent[]>;
  getTvContentById(id: string): Promise<TvContent | undefined>;
  updateTvContent(id: string, updates: Partial<TvContent>): Promise<TvContent | undefined>;
  deleteTvContent(id: string): Promise<boolean>;
  getTvContentByCategory(category: string, limit?: number): Promise<TvContent[]>;
  searchTvContent(query: string, limit?: number): Promise<TvContent[]>;
  
  // TV Interactions
  createTvInteraction(interaction: InsertTvInteraction): Promise<TvInteraction>;
  getTvInteractions(userId: string, contentId?: string): Promise<TvInteraction[]>;
  
  // ===== MARKETPLACE PLATFORM =====
  // Vendors
  createVendor(vendor: InsertVendor): Promise<Vendor>;
  getVendor(id: string): Promise<Vendor | undefined>;
  getVendors(limit?: number, offset?: number): Promise<Vendor[]>;
  updateVendor(id: string, updates: Partial<Vendor>): Promise<Vendor | undefined>;
  deleteVendor(id: string): Promise<boolean>;
  
  // Products
  createProduct(product: InsertProduct): Promise<Product>;
  getProduct(id: string): Promise<Product | undefined>;
  getProducts(limit?: number, offset?: number): Promise<Product[]>;
  getProductsByVendor(vendorId: string, limit?: number): Promise<Product[]>;
  getProductsByCategory(categoryId: number, limit?: number): Promise<Product[]>;
  updateProduct(id: string, updates: Partial<Product>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  searchProducts(query: string, limit?: number): Promise<Product[]>;
  
  // Categories
  createCategory(category: InsertCategory): Promise<Category>;
  getCategories(): Promise<Category[]>;
  getCategory(id: number): Promise<Category | undefined>;
  
  // Customers & Orders
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  getCustomer(userId: string): Promise<Customer | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  getOrders(customerId?: string, limit?: number): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  updateOrder(id: string, updates: Partial<Order>): Promise<Order | undefined>;
  
  // ===== RESEARCH PLATFORM =====
  createResearchArticle(article: InsertResearchArticle): Promise<ResearchArticle>;
  getResearchArticles(limit?: number, offset?: number): Promise<ResearchArticle[]>;
  getResearchArticle(id: string): Promise<ResearchArticle | undefined>;
  updateResearchArticle(id: string, updates: Partial<ResearchArticle>): Promise<ResearchArticle | undefined>;
  deleteResearchArticle(id: string): Promise<boolean>;
  searchResearchArticles(query: string, limit?: number): Promise<ResearchArticle[]>;
  
  // ===== LANGUAGE HUB PLATFORM =====
  createLanguageCourse(course: InsertLanguageCourse): Promise<LanguageCourse>;
  getLanguageCourses(limit?: number, offset?: number): Promise<LanguageCourse[]>;
  getLanguageCourse(id: string): Promise<LanguageCourse | undefined>;
  updateLanguageCourse(id: string, updates: Partial<LanguageCourse>): Promise<LanguageCourse | undefined>;
  deleteLanguageCourse(id: string): Promise<boolean>;
  
  createLanguageLesson(lesson: InsertLanguageLesson): Promise<LanguageLesson>;
  getLanguageLessons(courseId: string): Promise<LanguageLesson[]>;
  getLanguageLesson(id: string): Promise<LanguageLesson | undefined>;
  
  // Language Progress
  createLanguageProgress(progress: InsertLanguageProgress): Promise<LanguageProgress>;
  getLanguageProgress(userId: string, courseId?: string): Promise<LanguageProgress[]>;
  updateLanguageProgress(id: string, updates: Partial<LanguageProgress>): Promise<LanguageProgress | undefined>;
  
  // ===== CORRESPONDENTS PLATFORM =====
  createCorrespondentStory(story: InsertCorrespondentStory): Promise<CorrespondentStory>;
  getCorrespondentStories(limit?: number, offset?: number): Promise<CorrespondentStory[]>;
  getCorrespondentStory(id: string): Promise<CorrespondentStory | undefined>;
  updateCorrespondentStory(id: string, updates: Partial<CorrespondentStory>): Promise<CorrespondentStory | undefined>;
  deleteCorrespondentStory(id: string): Promise<boolean>;
  
  // ===== TRUE IDENTITY PLATFORM =====
  createCulturalHeritageProfile(profile: InsertCulturalHeritageProfile): Promise<CulturalHeritageProfile>;
  getCulturalHeritageProfile(userId: string): Promise<CulturalHeritageProfile | undefined>;
  updateCulturalHeritageProfile(userId: string, updates: Partial<CulturalHeritageProfile>): Promise<CulturalHeritageProfile | undefined>;
  
  // ===== COMMUNITY PLATFORM =====
  createCommunityPost(post: InsertCommunityPost): Promise<CommunityPost>;
  getCommunityPosts(limit?: number, offset?: number): Promise<CommunityPost[]>;
  getCommunityPost(id: string): Promise<CommunityPost | undefined>;
  updateCommunityPost(id: string, updates: Partial<CommunityPost>): Promise<CommunityPost | undefined>;
  deleteCommunityPost(id: string): Promise<boolean>;
  
  createPostComment(comment: InsertPostComment): Promise<PostComment>;
  getPostComments(postId: string): Promise<PostComment[]>;
  
  // ===== NEWSLETTER & CONTENT =====
  createNewsletter(newsletter: InsertNewsletter): Promise<Newsletter>;
  getNewsletters(limit?: number): Promise<Newsletter[]>;
  getNewsletterByEmail(email: string): Promise<Newsletter | undefined>;
  
  createGlobalContent(content: InsertGlobalContent): Promise<GlobalContent>;
  getGlobalContent(platform: string, contentType?: string): Promise<GlobalContent[]>;
  updateGlobalContent(id: string, updates: Partial<GlobalContent>): Promise<GlobalContent | undefined>;
  
  // ===== ANALYTICS & STATS =====
  getPlatformStats(): Promise<any>;
  getUserStats(): Promise<any>;
  getContentStats(): Promise<any>;
}

export class EnhancedDatabaseStorage implements IEnhancedStorage {
  // ===== USER MANAGEMENT =====
  
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.id, id));
    return user;
  }
  
  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.email, email));
    return user;
  }
  
  async createUser(user: InsertUser): Promise<User> {
    const [newUser] = await db.insert(schema.users).values(user).returning();
    return newUser;
  }
  
  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const [updatedUser] = await db.update(schema.users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.users.id, id))
      .returning();
    return updatedUser;
  }
  
  async deleteUser(id: string): Promise<boolean> {
    const result = await db.delete(schema.users).where(eq(schema.users.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }
  
  // User Profiles
  async getUserProfile(userId: string): Promise<UserProfile | undefined> {
    const [profile] = await db.select().from(schema.userProfiles)
      .where(eq(schema.userProfiles.userId, userId));
    return profile;
  }
  
  async createUserProfile(profile: InsertUserProfile): Promise<UserProfile> {
    const [newProfile] = await db.insert(schema.userProfiles).values(profile).returning();
    return newProfile;
  }
  
  async updateUserProfile(userId: string, updates: Partial<UserProfile>): Promise<UserProfile | undefined> {
    const [updatedProfile] = await db.update(schema.userProfiles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.userProfiles.userId, userId))
      .returning();
    return updatedProfile;
  }
  
  // ===== ADMIN MANAGEMENT =====
  
  async createAdminRole(role: InsertAdminRole): Promise<AdminRole> {
    const [newRole] = await db.insert(schema.adminRoles).values(role).returning();
    return newRole;
  }
  
  async getAdminRole(userId: string): Promise<AdminRole | undefined> {
    const [role] = await db.select().from(schema.adminRoles)
      .where(eq(schema.adminRoles.userId, userId));
    return role;
  }
  
  async updateAdminRole(userId: string, updates: Partial<AdminRole>): Promise<AdminRole | undefined> {
    const [updatedRole] = await db.update(schema.adminRoles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.adminRoles.userId, userId))
      .returning();
    return updatedRole;
  }
  
  async logAdminAction(log: InsertAdminLog): Promise<AdminLog> {
    const [newLog] = await db.insert(schema.adminLogs).values(log).returning();
    return newLog;
  }
  
  async getAdminLogs(limit = 100, offset = 0): Promise<AdminLog[]> {
    const logs = await db.select().from(schema.adminLogs)
      .orderBy(desc(schema.adminLogs.createdAt))
      .limit(limit)
      .offset(offset);
    return logs;
  }
  
  // ===== TV PLATFORM =====
  
  async createTvContent(content: InsertTvContent): Promise<TvContent> {
    const [newContent] = await db.insert(schema.tvContent).values(content).returning();
    return newContent;
  }
  
  async getTvContent(limit = 20, offset = 0): Promise<TvContent[]> {
    const content = await db.select({
      id: schema.tvContent.id,
      title: schema.tvContent.title,
      description: schema.tvContent.description,
      category: schema.tvContent.category,
      thumbnail_url: schema.tvContent.thumbnail_url,
      video_url: schema.tvContent.video_url,
      duration: schema.tvContent.duration,
      views: schema.tvContent.views,
      likes: schema.tvContent.likes,
      rating: schema.tvContent.rating,
      is_published: schema.tvContent.is_published,
      is_featured: schema.tvContent.is_featured,
      is_premium: schema.tvContent.is_premium,
      cultural_origin: schema.tvContent.cultural_origin,
      language: schema.tvContent.language,
      created_at: schema.tvContent.created_at,
      updated_at: schema.tvContent.updated_at
    }).from(schema.tvContent)
      .where(eq(schema.tvContent.is_published, true))
      .orderBy(desc(schema.tvContent.created_at))
      .limit(limit)
      .offset(offset);
    return content;
  }
  
  async getTvContentById(id: string): Promise<TvContent | undefined> {
    const [content] = await db.select({
      id: schema.tvContent.id,
      title: schema.tvContent.title,
      description: schema.tvContent.description,
      category: schema.tvContent.category,
      thumbnail_url: schema.tvContent.thumbnail_url,
      video_url: schema.tvContent.video_url,
      duration: schema.tvContent.duration,
      views: schema.tvContent.views,
      likes: schema.tvContent.likes,
      rating: schema.tvContent.rating,
      is_published: schema.tvContent.is_published,
      is_featured: schema.tvContent.is_featured,
      is_premium: schema.tvContent.is_premium,
      cultural_origin: schema.tvContent.cultural_origin,
      language: schema.tvContent.language,
      created_at: schema.tvContent.created_at,
      updated_at: schema.tvContent.updated_at
    }).from(schema.tvContent)
      .where(eq(schema.tvContent.id, id));
    return content;
  }
  
  async updateTvContent(id: string, updates: Partial<TvContent>): Promise<TvContent | undefined> {
    const [updatedContent] = await db.update(schema.tvContent)
      .set({ ...updates, updated_at: new Date() })
      .where(eq(schema.tvContent.id, id))
      .returning();
    return updatedContent;
  }
  
  async deleteTvContent(id: string): Promise<boolean> {
    const result = await db.delete(schema.tvContent).where(eq(schema.tvContent.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }
  
  async getTvContentByCategory(category: string, limit = 20): Promise<TvContent[]> {
    const content = await db.select({
      id: schema.tvContent.id,
      title: schema.tvContent.title,
      description: schema.tvContent.description,
      category: schema.tvContent.category,
      thumbnail_url: schema.tvContent.thumbnail_url,
      video_url: schema.tvContent.video_url,
      duration: schema.tvContent.duration,
      views: schema.tvContent.views,
      likes: schema.tvContent.likes,
      rating: schema.tvContent.rating,
      is_published: schema.tvContent.is_published,
      is_featured: schema.tvContent.is_featured,
      is_premium: schema.tvContent.is_premium,
      cultural_origin: schema.tvContent.cultural_origin,
      language: schema.tvContent.language,
      created_at: schema.tvContent.created_at,
      updated_at: schema.tvContent.updated_at
    }).from(schema.tvContent)
      .where(and(
        eq(schema.tvContent.category, category),
        eq(schema.tvContent.is_published, true)
      ))
      .orderBy(desc(schema.tvContent.created_at))
      .limit(limit);
    return content;
  }
  
  async searchTvContent(query: string, limit = 20): Promise<TvContent[]> {
    const content = await db.select().from(schema.tvContent)
      .where(and(
        or(
          like(schema.tvContent.title, `%${query}%`),
          like(schema.tvContent.description, `%${query}%`),
          like(schema.tvContent.culturalOrigin, `%${query}%`)
        ),
        eq(schema.tvContent.isPublished, true)
      ))
      .orderBy(desc(schema.tvContent.createdAt))
      .limit(limit);
    return content;
  }
  
  async createTvInteraction(interaction: InsertTvInteraction): Promise<TvInteraction> {
    const [newInteraction] = await db.insert(schema.tvInteractions).values(interaction).returning();
    return newInteraction;
  }
  
  async getTvInteractions(userId: string, contentId?: string): Promise<TvInteraction[]> {
    let query = db.select().from(schema.tvInteractions)
      .where(eq(schema.tvInteractions.userId, userId));
    
    if (contentId) {
      query = query.where(eq(schema.tvInteractions.contentId, contentId));
    }
    
    return await query.orderBy(desc(schema.tvInteractions.createdAt));
  }
  
  // ===== MARKETPLACE PLATFORM =====
  
  // Vendors
  async createVendor(vendor: InsertVendor): Promise<Vendor> {
    const [newVendor] = await db.insert(schema.vendors).values(vendor).returning();
    return newVendor;
  }
  
  async getVendor(id: string): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(schema.vendors)
      .where(eq(schema.vendors.id, id));
    return vendor;
  }
  
  async getVendors(limit = 20, offset = 0): Promise<Vendor[]> {
    const vendors = await db.select().from(schema.vendors)
      .where(eq(schema.vendors.isActive, true))
      .orderBy(desc(schema.vendors.createdAt))
      .limit(limit)
      .offset(offset);
    return vendors;
  }
  
  async updateVendor(id: string, updates: Partial<Vendor>): Promise<Vendor | undefined> {
    const [updatedVendor] = await db.update(schema.vendors)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.vendors.id, id))
      .returning();
    return updatedVendor;
  }
  
  async deleteVendor(id: string): Promise<boolean> {
    const result = await db.delete(schema.vendors).where(eq(schema.vendors.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }
  
  // Products
  async createProduct(product: InsertProduct): Promise<Product> {
    const [newProduct] = await db.insert(schema.products).values(product).returning();
    return newProduct;
  }
  
  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(schema.products)
      .where(eq(schema.products.id, id));
    return product;
  }
  
  async getProducts(limit = 20, offset = 0): Promise<Product[]> {
    const products = await db.select().from(schema.products)
      .where(eq(schema.products.isActive, true))
      .orderBy(desc(schema.products.createdAt))
      .limit(limit)
      .offset(offset);
    return products;
  }
  
  async getProductsByVendor(vendorId: string, limit = 20): Promise<Product[]> {
    const products = await db.select().from(schema.products)
      .where(and(
        eq(schema.products.vendorId, vendorId),
        eq(schema.products.isActive, true)
      ))
      .orderBy(desc(schema.products.createdAt))
      .limit(limit);
    return products;
  }
  
  async getProductsByCategory(categoryId: number, limit = 20): Promise<Product[]> {
    const products = await db.select().from(schema.products)
      .where(and(
        eq(schema.products.categoryId, categoryId),
        eq(schema.products.isActive, true)
      ))
      .orderBy(desc(schema.products.createdAt))
      .limit(limit);
    return products;
  }
  
  async updateProduct(id: string, updates: Partial<Product>): Promise<Product | undefined> {
    const [updatedProduct] = await db.update(schema.products)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.products.id, id))
      .returning();
    return updatedProduct;
  }
  
  async deleteProduct(id: string): Promise<boolean> {
    const result = await db.delete(schema.products).where(eq(schema.products.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }
  
  async searchProducts(query: string, limit = 20): Promise<Product[]> {
    const products = await db.select().from(schema.products)
      .where(and(
        or(
          like(schema.products.name, `%${query}%`),
          like(schema.products.description, `%${query}%`)
        ),
        eq(schema.products.isActive, true)
      ))
      .orderBy(desc(schema.products.createdAt))
      .limit(limit);
    return products;
  }
  
  // Categories
  async createCategory(category: InsertCategory): Promise<Category> {
    const [newCategory] = await db.insert(schema.categories).values(category).returning();
    return newCategory;
  }
  
  async getCategories(): Promise<Category[]> {
    const categories = await db.select().from(schema.categories)
      .where(eq(schema.categories.isActive, true))
      .orderBy(asc(schema.categories.sortOrder));
    return categories;
  }
  
  async getCategory(id: number): Promise<Category | undefined> {
    const [category] = await db.select().from(schema.categories)
      .where(eq(schema.categories.id, id));
    return category;
  }
  
  // Customers & Orders
  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const [newCustomer] = await db.insert(schema.customers).values(customer).returning();
    return newCustomer;
  }
  
  async getCustomer(userId: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(schema.customers)
      .where(eq(schema.customers.userId, userId));
    return customer;
  }
  
  async createOrder(order: InsertOrder): Promise<Order> {
    const [newOrder] = await db.insert(schema.orders).values(order).returning();
    return newOrder;
  }
  
  async getOrders(customerId?: string, limit = 20): Promise<Order[]> {
    let query = db.select().from(schema.orders);
    
    if (customerId) {
      query = query.where(eq(schema.orders.customerId, customerId));
    }
    
    return await query.orderBy(desc(schema.orders.createdAt)).limit(limit);
  }
  
  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(schema.orders)
      .where(eq(schema.orders.id, id));
    return order;
  }
  
  async updateOrder(id: string, updates: Partial<Order>): Promise<Order | undefined> {
    const [updatedOrder] = await db.update(schema.orders)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.orders.id, id))
      .returning();
    return updatedOrder;
  }
  
  // ===== RESEARCH PLATFORM =====
  
  async createResearchArticle(article: InsertResearchArticle): Promise<ResearchArticle> {
    const [newArticle] = await db.insert(schema.researchArticles).values(article).returning();
    return newArticle;
  }
  
  async getResearchArticles(limit = 20, offset = 0): Promise<ResearchArticle[]> {
    const articles = await db.select().from(schema.researchArticles)
      .where(eq(schema.researchArticles.isPublished, true))
      .orderBy(desc(schema.researchArticles.createdAt))
      .limit(limit)
      .offset(offset);
    return articles;
  }
  
  async getResearchArticle(id: string): Promise<ResearchArticle | undefined> {
    const [article] = await db.select().from(schema.researchArticles)
      .where(eq(schema.researchArticles.id, id));
    return article;
  }
  
  async updateResearchArticle(id: string, updates: Partial<ResearchArticle>): Promise<ResearchArticle | undefined> {
    const [updatedArticle] = await db.update(schema.researchArticles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.researchArticles.id, id))
      .returning();
    return updatedArticle;
  }
  
  async deleteResearchArticle(id: string): Promise<boolean> {
    const result = await db.delete(schema.researchArticles).where(eq(schema.researchArticles.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }
  
  async searchResearchArticles(query: string, limit = 20): Promise<ResearchArticle[]> {
    const articles = await db.select().from(schema.researchArticles)
      .where(and(
        or(
          like(schema.researchArticles.title, `%${query}%`),
          like(schema.researchArticles.abstract, `%${query}%`)
        ),
        eq(schema.researchArticles.isPublished, true)
      ))
      .orderBy(desc(schema.researchArticles.createdAt))
      .limit(limit);
    return articles;
  }
  
  // ===== LANGUAGE HUB PLATFORM =====
  
  async createLanguageCourse(course: InsertLanguageCourse): Promise<LanguageCourse> {
    const [newCourse] = await db.insert(schema.languageCourses).values(course).returning();
    return newCourse;
  }
  
  async getLanguageCourses(limit = 20, offset = 0): Promise<LanguageCourse[]> {
    const courses = await db.select().from(schema.languageCourses)
      .where(eq(schema.languageCourses.isPublished, true))
      .orderBy(desc(schema.languageCourses.createdAt))
      .limit(limit)
      .offset(offset);
    return courses;
  }
  
  async getLanguageCourse(id: string): Promise<LanguageCourse | undefined> {
    const [course] = await db.select().from(schema.languageCourses)
      .where(eq(schema.languageCourses.id, id));
    return course;
  }
  
  async updateLanguageCourse(id: string, updates: Partial<LanguageCourse>): Promise<LanguageCourse | undefined> {
    const [updatedCourse] = await db.update(schema.languageCourses)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.languageCourses.id, id))
      .returning();
    return updatedCourse;
  }
  
  async deleteLanguageCourse(id: string): Promise<boolean> {
    const result = await db.delete(schema.languageCourses).where(eq(schema.languageCourses.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }
  
  async createLanguageLesson(lesson: InsertLanguageLesson): Promise<LanguageLesson> {
    const [newLesson] = await db.insert(schema.languageLessons).values(lesson).returning();
    return newLesson;
  }
  
  async getLanguageLessons(courseId: string): Promise<LanguageLesson[]> {
    const lessons = await db.select().from(schema.languageLessons)
      .where(and(
        eq(schema.languageLessons.courseId, courseId),
        eq(schema.languageLessons.isPublished, true)
      ))
      .orderBy(asc(schema.languageLessons.sortOrder));
    return lessons;
  }
  
  async getLanguageLesson(id: string): Promise<LanguageLesson | undefined> {
    const [lesson] = await db.select().from(schema.languageLessons)
      .where(eq(schema.languageLessons.id, id));
    return lesson;
  }
  
  async createLanguageProgress(progress: InsertLanguageProgress): Promise<LanguageProgress> {
    const [newProgress] = await db.insert(schema.languageProgress).values(progress).returning();
    return newProgress;
  }
  
  async getLanguageProgress(userId: string, courseId?: string): Promise<LanguageProgress[]> {
    let query = db.select().from(schema.languageProgress)
      .where(eq(schema.languageProgress.userId, userId));
    
    if (courseId) {
      query = query.where(eq(schema.languageProgress.courseId, courseId));
    }
    
    return await query.orderBy(desc(schema.languageProgress.createdAt));
  }
  
  async updateLanguageProgress(id: string, updates: Partial<LanguageProgress>): Promise<LanguageProgress | undefined> {
    const [updatedProgress] = await db.update(schema.languageProgress)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.languageProgress.id, id))
      .returning();
    return updatedProgress;
  }
  
  // ===== CORRESPONDENTS PLATFORM =====
  
  async createCorrespondentStory(story: InsertCorrespondentStory): Promise<CorrespondentStory> {
    const [newStory] = await db.insert(schema.correspondentStories).values(story).returning();
    return newStory;
  }
  
  async getCorrespondentStories(limit = 20, offset = 0): Promise<CorrespondentStory[]> {
    const stories = await db.select().from(schema.correspondentStories)
      .where(eq(schema.correspondentStories.isPublished, true))
      .orderBy(desc(schema.correspondentStories.createdAt))
      .limit(limit)
      .offset(offset);
    return stories;
  }
  
  async getCorrespondentStory(id: string): Promise<CorrespondentStory | undefined> {
    const [story] = await db.select().from(schema.correspondentStories)
      .where(eq(schema.correspondentStories.id, id));
    return story;
  }
  
  async updateCorrespondentStory(id: string, updates: Partial<CorrespondentStory>): Promise<CorrespondentStory | undefined> {
    const [updatedStory] = await db.update(schema.correspondentStories)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.correspondentStories.id, id))
      .returning();
    return updatedStory;
  }
  
  async deleteCorrespondentStory(id: string): Promise<boolean> {
    const result = await db.delete(schema.correspondentStories).where(eq(schema.correspondentStories.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }
  
  // ===== TRUE IDENTITY PLATFORM =====
  
  async createCulturalHeritageProfile(profile: InsertCulturalHeritageProfile): Promise<CulturalHeritageProfile> {
    const [newProfile] = await db.insert(schema.culturalHeritageProfiles).values(profile).returning();
    return newProfile;
  }
  
  async getCulturalHeritageProfile(userId: string): Promise<CulturalHeritageProfile | undefined> {
    const [profile] = await db.select().from(schema.culturalHeritageProfiles)
      .where(eq(schema.culturalHeritageProfiles.userId, userId));
    return profile;
  }
  
  async updateCulturalHeritageProfile(userId: string, updates: Partial<CulturalHeritageProfile>): Promise<CulturalHeritageProfile | undefined> {
    const [updatedProfile] = await db.update(schema.culturalHeritageProfiles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.culturalHeritageProfiles.userId, userId))
      .returning();
    return updatedProfile;
  }
  
  // ===== COMMUNITY PLATFORM =====
  
  async createCommunityPost(post: InsertCommunityPost): Promise<CommunityPost> {
    const [newPost] = await db.insert(schema.communityPosts).values(post).returning();
    return newPost;
  }
  
  async getCommunityPosts(limit = 20, offset = 0): Promise<CommunityPost[]> {
    const posts = await db.select().from(schema.communityPosts)
      .orderBy(desc(schema.communityPosts.createdAt))
      .limit(limit)
      .offset(offset);
    return posts;
  }
  
  async getCommunityPost(id: string): Promise<CommunityPost | undefined> {
    const [post] = await db.select().from(schema.communityPosts)
      .where(eq(schema.communityPosts.id, id));
    return post;
  }
  
  async updateCommunityPost(id: string, updates: Partial<CommunityPost>): Promise<CommunityPost | undefined> {
    const [updatedPost] = await db.update(schema.communityPosts)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.communityPosts.id, id))
      .returning();
    return updatedPost;
  }
  
  async deleteCommunityPost(id: string): Promise<boolean> {
    const result = await db.delete(schema.communityPosts).where(eq(schema.communityPosts.id, id));
    return result.rowCount ? result.rowCount > 0 : false;
  }
  
  async createPostComment(comment: InsertPostComment): Promise<PostComment> {
    const [newComment] = await db.insert(schema.postComments).values(comment).returning();
    return newComment;
  }
  
  async getPostComments(postId: string): Promise<PostComment[]> {
    const comments = await db.select().from(schema.postComments)
      .where(eq(schema.postComments.postId, postId))
      .orderBy(asc(schema.postComments.createdAt));
    return comments;
  }
  
  // ===== NEWSLETTER & CONTENT =====
  
  async createNewsletter(newsletter: InsertNewsletter): Promise<Newsletter> {
    try {
      const insertData = {
        email: newsletter.email,
        ...(newsletter.first_name && { first_name: newsletter.first_name }),
        ...(newsletter.last_name && { last_name: newsletter.last_name }),
        ...(newsletter.interests && { interests: newsletter.interests }),
        ...(newsletter.preferences && { preferences: newsletter.preferences }),
        source: newsletter.source || 'website',
        is_active: newsletter.is_active ?? true
      };
      
      const [newNewsletter] = await db.insert(schema.newsletters)
        .values(insertData)
        .returning();
      return newNewsletter;
    } catch (error) {
      console.error("Error creating newsletter:", error);
      throw error;
    }
  }

  async getNewsletterByEmail(email: string): Promise<Newsletter | undefined> {
    try {
      const [newsletter] = await db.select().from(schema.newsletters)
        .where(eq(schema.newsletters.email, email));
      return newsletter;
    } catch (error) {
      console.error("Error getting newsletter by email:", error);
      return undefined;
    }
  }
  
  async getNewsletters(limit = 100): Promise<Newsletter[]> {
    const newsletters = await db.select().from(schema.newsletters)
      .where(eq(schema.newsletters.is_active, true))
      .orderBy(desc(schema.newsletters.created_at))
      .limit(limit);
    return newsletters;
  }
  
  async createGlobalContent(content: InsertGlobalContent): Promise<GlobalContent> {
    const [newContent] = await db.insert(schema.globalContent).values(content).returning();
    return newContent;
  }
  
  async getGlobalContent(platform: string, contentType?: string): Promise<GlobalContent[]> {
    let query = db.select().from(schema.globalContent)
      .where(and(
        eq(schema.globalContent.platform, platform),
        eq(schema.globalContent.isActive, true)
      ));
    
    if (contentType) {
      query = query.where(eq(schema.globalContent.contentType, contentType));
    }
    
    return await query.orderBy(asc(schema.globalContent.sortOrder));
  }
  
  async updateGlobalContent(id: string, updates: Partial<GlobalContent>): Promise<GlobalContent | undefined> {
    const [updatedContent] = await db.update(schema.globalContent)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.globalContent.id, id))
      .returning();
    return updatedContent;
  }
  
  // ===== ANALYTICS & STATS =====
  
  async getPlatformStats(): Promise<any> {
    try {
      // Get basic stats that we know exist
      const userCount = await db.select({ count: count() }).from(schema.users);
      const tvContentCount = await db.select({ count: count() }).from(schema.tvContent);
      
      // Initialize with default values for tables that might not exist
      let stats = {
        users: userCount[0].count || 0,
        tvContent: tvContentCount[0].count || 0,
        vendors: 0,
        products: 0,
        research: 0,
        courses: 0,
        stories: 0,
        posts: 0,
      };

      // Try to get additional stats from tables that might exist
      try {
        const vendorCount = await db.select({ count: count() }).from(schema.vendors);
        stats.vendors = vendorCount[0].count || 0;
      } catch (e) {
        // vendors table doesn't exist, keep default 0
      }

      try {
        const productCount = await db.select({ count: count() }).from(schema.products);
        stats.products = productCount[0].count || 0;
      } catch (e) {
        // products table doesn't exist, keep default 0
      }

      try {
        const researchCount = await db.select({ count: count() }).from(schema.researchArticles);
        stats.research = researchCount[0].count || 0;
      } catch (e) {
        // research_articles table doesn't exist, keep default 0
      }

      try {
        const courseCount = await db.select({ count: count() }).from(schema.languageCourses);
        stats.courses = courseCount[0].count || 0;
      } catch (e) {
        // language_courses table doesn't exist, keep default 0
      }

      try {
        const storyCount = await db.select({ count: count() }).from(schema.correspondentStories);
        stats.stories = storyCount[0].count || 0;
      } catch (e) {
        // correspondent_stories table doesn't exist, keep default 0
      }

      try {
        const postCount = await db.select({ count: count() }).from(schema.communityPosts);
        stats.posts = postCount[0].count || 0;
      } catch (e) {
        // community_posts table doesn't exist, keep default 0
      }

      return stats;
    } catch (error) {
      console.error("Error getting platform stats:", error);
      // Return default stats if everything fails
      return {
        users: 0,
        tvContent: 0,
        vendors: 0,
        products: 0,
        research: 0,
        courses: 0,
        stories: 0,
        posts: 0,
      };
    }
  }
  
  async getUserStats(): Promise<any> {
    const activeUsers = await db.select({ count: count() })
      .from(schema.users)
      .where(eq(schema.users.isActive, true));
    
    const verifiedUsers = await db.select({ count: count() })
      .from(schema.users)
      .where(eq(schema.users.isVerified, true));
    
    return {
      total: activeUsers[0].count,
      verified: verifiedUsers[0].count,
    };
  }
  
  async getContentStats(): Promise<any> {
    try {
      const publishedTv = await db.select({ count: count() })
        .from(schema.tvContent)
        .where(eq(schema.tvContent.is_published, true));
      
      return {
        publishedTv: publishedTv[0]?.count || 0,
        publishedResearch: 0, // Will implement when research table is available
        totalContent: publishedTv[0]?.count || 0,
      };
    } catch (error) {
      console.error("Error fetching content stats:", error);
      return {
        publishedTv: 0,
        publishedResearch: 0,
        totalContent: 0,
      };
    }
  }
}

export const enhancedStorage = new EnhancedDatabaseStorage();