import { db } from "./db";
import { eq, desc, and, or, like, count, sql, asc, not, isNull } from "drizzle-orm";
import * as schema from "@shared/schema";
import bcrypt from "bcryptjs";
import { nanoid } from "nanoid";

// Import all types
import type {
  User, InsertUser, UserProfile, InsertUserProfile,
  AdminRole, InsertAdminRole, AdminLog, InsertAdminLog,
  TvContent, InsertTvContent, Category, InsertCategory,
  Vendor, InsertVendor, Product, InsertProduct,
  Customer, InsertCustomer, Order, InsertOrder, OrderItem, InsertOrderItem,
  ResearchArticle, InsertResearchArticle,
  LanguageCourse, InsertLanguageCourse, LanguageLesson, InsertLanguageLesson,
  LanguageProgress, InsertLanguageProgress,
  CorrespondentStory, InsertCorrespondentStory,
  CulturalHeritageProfile, InsertCulturalHeritageProfile,
  Post, InsertPost, Comment, InsertComment,
  Newsletter, InsertNewsletter, Platform, InsertPlatform,
  Story, InsertStory
} from "@shared/schema";

export interface ICompleteStorage {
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
  
  // Orders
  createOrder(order: InsertOrder): Promise<Order>;
  getOrder(id: string): Promise<Order | undefined>;
  getOrdersByCustomer(customerId: string, limit?: number): Promise<Order[]>;
  updateOrder(id: string, updates: Partial<Order>): Promise<Order | undefined>;
  
  // ===== RESEARCH PLATFORM =====
  createResearchArticle(article: InsertResearchArticle): Promise<ResearchArticle>;
  getResearchArticles(limit?: number, offset?: number): Promise<ResearchArticle[]>;
  getResearchArticleById(id: string): Promise<ResearchArticle | undefined>;
  updateResearchArticle(id: string, updates: Partial<ResearchArticle>): Promise<ResearchArticle | undefined>;
  searchResearchArticles(query: string, limit?: number): Promise<ResearchArticle[]>;
  
  // ===== LANGUAGE HUB PLATFORM =====
  createLanguageCourse(course: InsertLanguageCourse): Promise<LanguageCourse>;
  getLanguageCourses(limit?: number, offset?: number): Promise<LanguageCourse[]>;
  getLanguageCourseById(id: string): Promise<LanguageCourse | undefined>;
  updateLanguageCourse(id: string, updates: Partial<LanguageCourse>): Promise<LanguageCourse | undefined>;
  
  createLanguageLesson(lesson: InsertLanguageLesson): Promise<LanguageLesson>;
  getLanguageLessons(courseId: string): Promise<LanguageLesson[]>;
  
  getLanguageProgress(userId: string, courseId: string): Promise<LanguageProgress | undefined>;
  updateLanguageProgress(userId: string, courseId: string, updates: Partial<LanguageProgress>): Promise<LanguageProgress | undefined>;
  
  // ===== CORRESPONDENTS PLATFORM =====
  createCorrespondentStory(story: InsertCorrespondentStory): Promise<CorrespondentStory>;
  getCorrespondentStories(limit?: number, offset?: number): Promise<CorrespondentStory[]>;
  getCorrespondentStoryById(id: string): Promise<CorrespondentStory | undefined>;
  updateCorrespondentStory(id: string, updates: Partial<CorrespondentStory>): Promise<CorrespondentStory | undefined>;
  
  // ===== TRUE IDENTITY PLATFORM =====
  getCulturalHeritageProfile(userId: string): Promise<CulturalHeritageProfile | undefined>;
  createCulturalHeritageProfile(profile: InsertCulturalHeritageProfile): Promise<CulturalHeritageProfile>;
  updateCulturalHeritageProfile(userId: string, updates: Partial<CulturalHeritageProfile>): Promise<CulturalHeritageProfile | undefined>;
  
  // ===== COMMUNITY FEATURES =====
  createPost(post: InsertPost): Promise<Post>;
  getPosts(limit?: number, offset?: number): Promise<Post[]>;
  getPostById(id: number): Promise<Post | undefined>;
  updatePost(id: number, updates: Partial<Post>): Promise<Post | undefined>;
  deletePost(id: number): Promise<boolean>;
  
  createComment(comment: InsertComment): Promise<Comment>;
  getCommentsByPost(postId: number): Promise<Comment[]>;
  
  // ===== GENERAL CONTENT =====
  createNewsletterSubscription(newsletter: InsertNewsletter): Promise<Newsletter>;
  getNewsletterByEmail(email: string): Promise<Newsletter | undefined>;
  
  getPlatforms(): Promise<Platform[]>;
  getStories(limit?: number): Promise<Story[]>;
}

export class CompleteStorage implements ICompleteStorage {
  // ===== USER MANAGEMENT =====
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.id, id));
    return user;
  }

  async getUserById(id: string): Promise<User | undefined> {
    return this.getUser(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(schema.users).where(eq(schema.users.email, email));
    return user;
  }

  async createUser(user: InsertUser): Promise<User> {
    if (user.password) {
      user.password = await bcrypt.hash(user.password, 10);
    }
    const [newUser] = await db.insert(schema.users).values(user).returning();
    return newUser;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 10);
    }
    const [updated] = await db.update(schema.users)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.users.id, id))
      .returning();
    return updated;
  }

  async deleteUser(id: string): Promise<boolean> {
    const result = await db.delete(schema.users).where(eq(schema.users.id, id));
    return result.count > 0;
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
    const [updated] = await db.update(schema.userProfiles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.userProfiles.userId, userId))
      .returning();
    return updated;
  }

  // ===== ADMIN MANAGEMENT =====
  async createAdminRole(role: InsertAdminRole): Promise<AdminRole> {
    const [newRole] = await db.insert(schema.adminRoles).values(role).returning();
    return newRole;
  }

  async getAdminRole(userId: string): Promise<AdminRole | undefined> {
    const [role] = await db.select().from(schema.adminRoles)
      .where(and(
        eq(schema.adminRoles.userId, userId),
        eq(schema.adminRoles.isActive, true)
      ));
    return role;
  }

  async updateAdminRole(userId: string, updates: Partial<AdminRole>): Promise<AdminRole | undefined> {
    const [updated] = await db.update(schema.adminRoles)
      .set(updates)
      .where(eq(schema.adminRoles.userId, userId))
      .returning();
    return updated;
  }

  async logAdminAction(log: InsertAdminLog): Promise<AdminLog> {
    const [newLog] = await db.insert(schema.adminLogs).values(log).returning();
    return newLog;
  }

  async getAdminLogs(limit = 50, offset = 0): Promise<AdminLog[]> {
    return db.select().from(schema.adminLogs)
      .orderBy(desc(schema.adminLogs.createdAt))
      .limit(limit)
      .offset(offset);
  }

  // ===== TV PLATFORM =====
  async createTvContent(content: InsertTvContent): Promise<TvContent> {
    const [newContent] = await db.insert(schema.tvContent).values(content).returning();
    return newContent;
  }

  async getTvContent(limit = 50, offset = 0): Promise<TvContent[]> {
    try {
      return await db.select().from(schema.tvContent)
        .limit(limit)
        .offset(offset);
    } catch (error) {
      console.error('Error fetching TV content:', error);
      return [];
    }
  }

  async getTvContentById(id: string): Promise<TvContent | undefined> {
    const [content] = await db.select().from(schema.tvContent)
      .where(eq(schema.tvContent.id, id));
    return content;
  }

  async updateTvContent(id: string, updates: Partial<TvContent>): Promise<TvContent | undefined> {
    const [updated] = await db.update(schema.tvContent)
      .set({ ...updates, updated_at: new Date() })
      .where(eq(schema.tvContent.id, id))
      .returning();
    return updated;
  }

  async deleteTvContent(id: string): Promise<boolean> {
    const result = await db.delete(schema.tvContent)
      .where(eq(schema.tvContent.id, id));
    return result.count > 0;
  }

  async getTvContentByCategory(category: string, limit = 20): Promise<TvContent[]> {
    try {
      return await db.select().from(schema.tvContent)
        .where(and(
          eq(schema.tvContent.category, category),
          eq(schema.tvContent.is_published, true)
        ))
        .limit(limit);
    } catch (error) {
      console.error('Error fetching TV content by category:', error);
      return [];
    }
  }

  async searchTvContent(query: string, limit = 20): Promise<TvContent[]> {
    const searchPattern = `%${query}%`;
    return db.select().from(schema.tvContent)
      .where(and(
        eq(schema.tvContent.is_published, true),
        or(
          like(schema.tvContent.title, searchPattern),
          like(schema.tvContent.description, searchPattern),
          like(schema.tvContent.cultural_origin, searchPattern)
        )
      ))
      .orderBy(desc(schema.tvContent.created_at))
      .limit(limit);
  }

  // ===== MARKETPLACE PLATFORM =====
  // Vendors
  async createVendor(vendor: InsertVendor): Promise<Vendor> {
    const slug = vendor.slug || vendor.businessName.toLowerCase().replace(/\s+/g, '-') + '-' + nanoid(6);
    const [newVendor] = await db.insert(schema.vendors)
      .values({ ...vendor, slug })
      .returning();
    return newVendor;
  }

  async getVendor(id: string): Promise<Vendor | undefined> {
    const [vendor] = await db.select().from(schema.vendors)
      .where(eq(schema.vendors.id, id));
    return vendor;
  }

  async getVendors(limit = 50, offset = 0): Promise<Vendor[]> {
    try {
      return await db.select().from(schema.vendors)
        .limit(limit)
        .offset(offset);
    } catch (error) {
      console.error('Error fetching vendors:', error);
      return [];
    }
  }

  async updateVendor(id: string, updates: Partial<Vendor>): Promise<Vendor | undefined> {
    const [updated] = await db.update(schema.vendors)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.vendors.id, id))
      .returning();
    return updated;
  }

  async deleteVendor(id: string): Promise<boolean> {
    const result = await db.update(schema.vendors)
      .set({ isActive: false })
      .where(eq(schema.vendors.id, id));
    return result.count > 0;
  }

  // Products
  async createProduct(product: InsertProduct): Promise<Product> {
    const slug = product.slug || product.name.toLowerCase().replace(/\s+/g, '-') + '-' + nanoid(6);
    const [newProduct] = await db.insert(schema.products)
      .values({ ...product, slug })
      .returning();
    return newProduct;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(schema.products)
      .where(eq(schema.products.id, id));
    return product;
  }

  async getProducts(limit = 50, offset = 0): Promise<Product[]> {
    try {
      return await db.select().from(schema.products)
        .limit(limit)
        .offset(offset);
    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  }

  async getProductsByVendor(vendorId: string, limit = 20): Promise<Product[]> {
    return db.select().from(schema.products)
      .where(and(
        eq(schema.products.vendorId, vendorId),
        eq(schema.products.isActive, true)
      ))
      .orderBy(desc(schema.products.createdAt))
      .limit(limit);
  }

  async getProductsByCategory(categoryId: number, limit = 20): Promise<Product[]> {
    return db.select().from(schema.products)
      .where(and(
        eq(schema.products.categoryId, categoryId),
        eq(schema.products.isActive, true)
      ))
      .orderBy(desc(schema.products.createdAt))
      .limit(limit);
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product | undefined> {
    const [updated] = await db.update(schema.products)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.products.id, id))
      .returning();
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await db.update(schema.products)
      .set({ isActive: false })
      .where(eq(schema.products.id, id));
    return result.count > 0;
  }

  async searchProducts(query: string, limit = 20): Promise<Product[]> {
    const searchPattern = `%${query}%`;
    return db.select().from(schema.products)
      .where(and(
        eq(schema.products.isActive, true),
        or(
          like(schema.products.name, searchPattern),
          like(schema.products.description, searchPattern),
          like(schema.products.tribalOrigin, searchPattern)
        )
      ))
      .orderBy(desc(schema.products.createdAt))
      .limit(limit);
  }

  // Categories
  async createCategory(category: InsertCategory): Promise<Category> {
    const slug = category.slug || category.name.toLowerCase().replace(/\s+/g, '-');
    const [newCategory] = await db.insert(schema.categories)
      .values({ ...category, slug })
      .returning();
    return newCategory;
  }

  async getCategories(): Promise<Category[]> {
    return db.select().from(schema.categories)
      .where(eq(schema.categories.isActive, true))
      .orderBy(asc(schema.categories.displayOrder));
  }

  async getCategory(id: number): Promise<Category | undefined> {
    const [category] = await db.select().from(schema.categories)
      .where(eq(schema.categories.id, id));
    return category;
  }

  // Orders
  async createOrder(order: InsertOrder): Promise<Order> {
    const orderNumber = 'ORD-' + nanoid(10).toUpperCase();
    const [newOrder] = await db.insert(schema.orders)
      .values({ ...order, orderNumber })
      .returning();
    return newOrder;
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const [order] = await db.select().from(schema.orders)
      .where(eq(schema.orders.id, id));
    return order;
  }

  async getOrdersByCustomer(customerId: string, limit = 20): Promise<Order[]> {
    return db.select().from(schema.orders)
      .where(eq(schema.orders.customerId, customerId))
      .orderBy(desc(schema.orders.createdAt))
      .limit(limit);
  }

  async updateOrder(id: string, updates: Partial<Order>): Promise<Order | undefined> {
    const [updated] = await db.update(schema.orders)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.orders.id, id))
      .returning();
    return updated;
  }

  // ===== RESEARCH PLATFORM =====
  async createResearchArticle(article: InsertResearchArticle): Promise<ResearchArticle> {
    const [newArticle] = await db.insert(schema.researchArticles).values(article).returning();
    return newArticle;
  }

  async getResearchArticles(limit = 50, offset = 0): Promise<ResearchArticle[]> {
    return db.select().from(schema.researchArticles)
      .where(eq(schema.researchArticles.isPublished, true))
      .orderBy(desc(schema.researchArticles.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async getResearchArticleById(id: string): Promise<ResearchArticle | undefined> {
    const [article] = await db.select().from(schema.researchArticles)
      .where(eq(schema.researchArticles.id, id));
    return article;
  }

  async updateResearchArticle(id: string, updates: Partial<ResearchArticle>): Promise<ResearchArticle | undefined> {
    const [updated] = await db.update(schema.researchArticles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.researchArticles.id, id))
      .returning();
    return updated;
  }

  async searchResearchArticles(query: string, limit = 20): Promise<ResearchArticle[]> {
    const searchPattern = `%${query}%`;
    return db.select().from(schema.researchArticles)
      .where(and(
        eq(schema.researchArticles.isPublished, true),
        or(
          like(schema.researchArticles.title, searchPattern),
          like(schema.researchArticles.summary, searchPattern),
          like(schema.researchArticles.content, searchPattern)
        )
      ))
      .orderBy(desc(schema.researchArticles.createdAt))
      .limit(limit);
  }

  // ===== LANGUAGE HUB PLATFORM =====
  async createLanguageCourse(course: InsertLanguageCourse): Promise<LanguageCourse> {
    const [newCourse] = await db.insert(schema.languageCourses).values(course).returning();
    return newCourse;
  }

  async getLanguageCourses(limit = 50, offset = 0): Promise<LanguageCourse[]> {
    try {
      return await db.select().from(schema.languageCourses)
        .where(eq(schema.languageCourses.isPublished, true))
        .orderBy(desc(schema.languageCourses.createdAt))
        .limit(limit)
        .offset(offset);
    } catch (error) {
      console.error('Error fetching language courses:', error);
      return [];
    }
  }

  async getLanguageCourseById(id: string): Promise<LanguageCourse | undefined> {
    const [course] = await db.select().from(schema.languageCourses)
      .where(eq(schema.languageCourses.id, id));
    return course;
  }

  async updateLanguageCourse(id: string, updates: Partial<LanguageCourse>): Promise<LanguageCourse | undefined> {
    const [updated] = await db.update(schema.languageCourses)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.languageCourses.id, id))
      .returning();
    return updated;
  }

  async createLanguageLesson(lesson: InsertLanguageLesson): Promise<LanguageLesson> {
    const [newLesson] = await db.insert(schema.languageLessons).values(lesson).returning();
    return newLesson;
  }

  async getLanguageLessons(courseId: string): Promise<LanguageLesson[]> {
    return db.select().from(schema.languageLessons)
      .where(eq(schema.languageLessons.courseId, courseId))
      .orderBy(asc(schema.languageLessons.lessonNumber));
  }

  async getLanguageProgress(userId: string, courseId: string): Promise<LanguageProgress | undefined> {
    const [progress] = await db.select().from(schema.languageProgress)
      .where(and(
        eq(schema.languageProgress.userId, userId),
        eq(schema.languageProgress.courseId, courseId)
      ));
    return progress;
  }

  async updateLanguageProgress(userId: string, courseId: string, updates: Partial<LanguageProgress>): Promise<LanguageProgress | undefined> {
    const [updated] = await db.update(schema.languageProgress)
      .set({ ...updates, updatedAt: new Date(), lastActivityAt: new Date() })
      .where(and(
        eq(schema.languageProgress.userId, userId),
        eq(schema.languageProgress.courseId, courseId)
      ))
      .returning();
    return updated;
  }

  // ===== CORRESPONDENTS PLATFORM =====
  async createCorrespondentStory(story: InsertCorrespondentStory): Promise<CorrespondentStory> {
    const [newStory] = await db.insert(schema.correspondentStories).values(story).returning();
    return newStory;
  }

  async getCorrespondentStories(limit = 50, offset = 0): Promise<CorrespondentStory[]> {
    try {
      return await db.select().from(schema.correspondentStories)
        .where(eq(schema.correspondentStories.isPublished, true))
        .orderBy(desc(schema.correspondentStories.createdAt))
        .limit(limit)
        .offset(offset);
    } catch (error) {
      console.error('Error fetching correspondent stories:', error);
      return [];
    }
  }

  async getCorrespondentStoryById(id: string): Promise<CorrespondentStory | undefined> {
    const [story] = await db.select().from(schema.correspondentStories)
      .where(eq(schema.correspondentStories.id, id));
    return story;
  }

  async updateCorrespondentStory(id: string, updates: Partial<CorrespondentStory>): Promise<CorrespondentStory | undefined> {
    const [updated] = await db.update(schema.correspondentStories)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.correspondentStories.id, id))
      .returning();
    return updated;
  }

  // ===== TRUE IDENTITY PLATFORM =====
  async getCulturalHeritageProfile(userId: string): Promise<CulturalHeritageProfile | undefined> {
    const [profile] = await db.select().from(schema.culturalHeritageProfiles)
      .where(eq(schema.culturalHeritageProfiles.userId, userId));
    return profile;
  }

  async createCulturalHeritageProfile(profile: InsertCulturalHeritageProfile): Promise<CulturalHeritageProfile> {
    const [newProfile] = await db.insert(schema.culturalHeritageProfiles).values(profile).returning();
    return newProfile;
  }

  async updateCulturalHeritageProfile(userId: string, updates: Partial<CulturalHeritageProfile>): Promise<CulturalHeritageProfile | undefined> {
    const [updated] = await db.update(schema.culturalHeritageProfiles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.culturalHeritageProfiles.userId, userId))
      .returning();
    return updated;
  }

  // ===== COMMUNITY FEATURES =====
  async createPost(post: InsertPost): Promise<Post> {
    const [newPost] = await db.insert(schema.posts).values(post).returning();
    return newPost;
  }

  async getPosts(limit = 50, offset = 0): Promise<Post[]> {
    return db.select().from(schema.posts)
      .orderBy(desc(schema.posts.createdAt))
      .limit(limit)
      .offset(offset);
  }

  async getPostById(id: number): Promise<Post | undefined> {
    const [post] = await db.select().from(schema.posts)
      .where(eq(schema.posts.id, id));
    return post;
  }

  async updatePost(id: number, updates: Partial<Post>): Promise<Post | undefined> {
    const [updated] = await db.update(schema.posts)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(schema.posts.id, id))
      .returning();
    return updated;
  }

  async deletePost(id: number): Promise<boolean> {
    const result = await db.delete(schema.posts)
      .where(eq(schema.posts.id, id));
    return result.count > 0;
  }

  async createComment(comment: InsertComment): Promise<Comment> {
    const [newComment] = await db.insert(schema.comments).values(comment).returning();
    return newComment;
  }

  async getCommentsByPost(postId: number): Promise<Comment[]> {
    return db.select().from(schema.comments)
      .where(eq(schema.comments.postId, postId))
      .orderBy(desc(schema.comments.createdAt));
  }

  // ===== GENERAL CONTENT =====
  async createNewsletterSubscription(newsletter: InsertNewsletter): Promise<Newsletter> {
    const [newSubscription] = await db.insert(schema.newsletters).values(newsletter).returning();
    return newSubscription;
  }

  async getNewsletterByEmail(email: string): Promise<Newsletter | undefined> {
    const [newsletter] = await db.select().from(schema.newsletters)
      .where(eq(schema.newsletters.email, email));
    return newsletter;
  }

  async getPlatforms(): Promise<Platform[]> {
    return db.select().from(schema.platforms)
      .where(eq(schema.platforms.isActive, true))
      .orderBy(asc(schema.platforms.displayOrder));
  }

  async getStories(limit = 10): Promise<Story[]> {
    return db.select().from(schema.stories)
      .where(eq(schema.stories.isPublished, true))
      .orderBy(desc(schema.stories.createdAt))
      .limit(limit);
  }
}

export const completeStorage = new CompleteStorage();