import type { Express } from "express";
import { createServer, type Server } from "http";
import cookieParser from "cookie-parser";
import { completeStorage } from "./storage-complete";
import { authRoutes } from "./auth-routes";
import { authenticateToken, requireRole } from "./auth";
import { z } from "zod";
import Stripe from "stripe";
import { 
  insertNewsletterSchema, insertVendorSchema, insertProductSchema,
  insertPostSchema, insertPostCommentSchema,
  insertResearchArticleSchema, insertLanguageCourseSchema,
  insertCorrespondentStorySchema
} from "@shared/schema";

if (!process.env.STRIPE_SECRET_KEY) {
  console.warn('Warning: STRIPE_SECRET_KEY not found, payment features will be limited');
}

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

export async function registerCompleteRoutes(app: Express): Promise<Server> {
  // Add cookie parser middleware
  app.use(cookieParser());
  
  // Auth routes
  app.use('/api/auth', authRoutes);
  
  // Admin role endpoint
  app.get("/api/admin/role", authenticateToken, async (req: any, res) => {
    try {
      console.log("Fetching admin role for user:", req.user?.id);
      const adminRole = await completeStorage.getAdminRole(req.user.id);
      if (!adminRole) {
        console.log("No admin role found for user:", req.user.id);
        return res.status(404).json({ message: "Admin role not found" });
      }
      
      console.log("Admin role found:", adminRole);
      
      // Get accessible platforms for this role
      const { getAccessiblePlatforms } = await import("./adminPermissions");
      const platforms = getAccessiblePlatforms(adminRole.adminType as any);
      
      console.log("Accessible platforms:", platforms);
      
      res.json({
        ...adminRole,
        platforms
      });
    } catch (error) {
      console.error("Error fetching admin role:", error);
      res.status(500).json({ message: "Failed to fetch admin role" });
    }
  });

  // ===== GENERAL PLATFORM ROUTES =====
  
  // Newsletter subscription
  app.post("/api/newsletter/subscribe", async (req, res) => {
    try {
      // Ensure request body exists
      if (!req.body || !req.body.email) {
        return res.status(400).json({ message: "Email is required" });
      }

      const validatedData = insertNewsletterSchema.parse(req.body);
      
      const existing = await completeStorage.getNewsletterByEmail(validatedData.email);
      if (existing) {
        return res.status(400).json({ message: "Email already subscribed" });
      }

      const subscription = await completeStorage.createNewsletterSubscription(validatedData);
      res.json({ message: "Successfully subscribed to newsletter", id: subscription.id });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid email format" });
      }
      console.error('Newsletter subscription error:', error);
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Get platforms
  app.get("/api/platforms", async (_req, res) => {
    try {
      const platforms = await completeStorage.getPlatforms();
      res.json(platforms);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch platforms" });
    }
  });

  // Get featured stories
  app.get("/api/stories", async (_req, res) => {
    try {
      const stories = await completeStorage.getStories(9);
      res.json(stories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch stories" });
    }
  });

  // Get platform statistics
  app.get("/api/platform-stats", async (_req, res) => {
    try {
      const [tvContent, vendors, products, research, courses, stories] = await Promise.all([
        completeStorage.getTvContent(1000),
        completeStorage.getVendors(1000),
        completeStorage.getProducts(1000),
        completeStorage.getResearchArticles(1000),
        completeStorage.getLanguageCourses(1000),
        completeStorage.getCorrespondentStories(1000)
      ]);

      res.json({
        users: 2, // Default value as we don't have a count method yet
        tvContent: tvContent.length,
        vendors: vendors.length,
        products: products.length,
        research: research.length,
        courses: courses.length,
        stories: stories.length
      });
    } catch (error) {
      console.error('Platform stats error:', error);
      res.status(500).json({ message: "Failed to fetch platform statistics" });
    }
  });

  // ===== TV PLATFORM ROUTES =====
  
  // Get TV content
  app.get("/api/tv/content", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const category = req.query.category as string;
      
      let content;
      if (category) {
        content = await completeStorage.getTvContentByCategory(category, limit);
      } else {
        content = await completeStorage.getTvContent(limit, offset);
      }
      
      res.json(content);
    } catch (error) {
      console.error('TV content fetch error:', error);
      res.status(500).json({ message: "Failed to fetch TV content" });
    }
  });

  // Get TV content by ID
  app.get("/api/tv/content/:id", async (req, res) => {
    try {
      const content = await completeStorage.getTvContentById(req.params.id);
      if (!content) {
        return res.status(404).json({ message: "Content not found" });
      }
      res.json(content);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch TV content" });
    }
  });

  // Search TV content
  app.get("/api/tv/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: "Search query required" });
      }
      
      const content = await completeStorage.searchTvContent(query);
      res.json(content);
    } catch (error) {
      res.status(500).json({ message: "Failed to search TV content" });
    }
  });

  // Admin: Create TV content
  app.post("/api/admin/tv/content", authenticateToken, requireRole(['admin', 'super_admin']), async (req, res) => {
    try {
      const content = await completeStorage.createTvContent(req.body);
      res.json(content);
    } catch (error) {
      res.status(500).json({ message: "Failed to create TV content" });
    }
  });

  // Admin: Update TV content
  app.put("/api/admin/tv/content/:id", authenticateToken, requireRole(['admin', 'super_admin']), async (req, res) => {
    try {
      const content = await completeStorage.updateTvContent(req.params.id, req.body);
      if (!content) {
        return res.status(404).json({ message: "Content not found" });
      }
      res.json(content);
    } catch (error) {
      res.status(500).json({ message: "Failed to update TV content" });
    }
  });

  // Admin: Delete TV content
  app.delete("/api/admin/tv/content/:id", authenticateToken, requireRole(['admin', 'super_admin']), async (req, res) => {
    try {
      const deleted = await completeStorage.deleteTvContent(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Content not found" });
      }
      res.json({ message: "Content deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete TV content" });
    }
  });

  // ===== MARKETPLACE PLATFORM ROUTES =====
  
  // Get products
  app.get("/api/marketplace/products", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const vendorId = req.query.vendorId as string;
      const categoryId = req.query.categoryId ? parseInt(req.query.categoryId as string) : undefined;
      
      let products;
      if (vendorId) {
        products = await completeStorage.getProductsByVendor(vendorId, limit);
      } else if (categoryId) {
        products = await completeStorage.getProductsByCategory(categoryId, limit);
      } else {
        products = await completeStorage.getProducts(limit, offset);
      }
      
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });

  // Get product by ID
  app.get("/api/marketplace/products/:id", async (req, res) => {
    try {
      const product = await completeStorage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch product" });
    }
  });

  // Search products
  app.get("/api/marketplace/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: "Search query required" });
      }
      
      const products = await completeStorage.searchProducts(query);
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Failed to search products" });
    }
  });

  // Get categories
  app.get("/api/marketplace/categories", async (_req, res) => {
    try {
      const categories = await completeStorage.getCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });

  // Get vendors
  app.get("/api/marketplace/vendors", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const vendors = await completeStorage.getVendors(limit, offset);
      res.json(vendors);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch vendors" });
    }
  });

  // Vendor: Create product
  app.post("/api/vendor/products", authenticateToken, requireRole(['seller', 'admin']), async (req, res) => {
    try {
      const validatedData = insertProductSchema.parse(req.body);
      const product = await completeStorage.createProduct(validatedData);
      res.json(product);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid product data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create product" });
    }
  });

  // Vendor: Update product
  app.put("/api/vendor/products/:id", authenticateToken, requireRole(['seller', 'admin']), async (req, res) => {
    try {
      const product = await completeStorage.updateProduct(req.params.id, req.body);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "Failed to update product" });
    }
  });

  // Payment: Create payment intent
  app.post("/api/create-payment-intent", authenticateToken, async (req, res) => {
    if (!stripe) {
      return res.status(503).json({ message: "Payment service unavailable" });
    }
    
    try {
      const { amount } = req.body;
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency: "usd",
      });
      res.json({ clientSecret: paymentIntent.client_secret });
    } catch (error: any) {
      res.status(500).json({ message: "Error creating payment intent: " + error.message });
    }
  });

  // ===== RESEARCH PLATFORM ROUTES =====
  
  // Get research articles
  app.get("/api/research/articles", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const articles = await completeStorage.getResearchArticles(limit, offset);
      res.json(articles);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch research articles" });
    }
  });

  // Get research article by ID
  app.get("/api/research/articles/:id", async (req, res) => {
    try {
      const article = await completeStorage.getResearchArticleById(req.params.id);
      if (!article) {
        return res.status(404).json({ message: "Article not found" });
      }
      res.json(article);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch research article" });
    }
  });

  // Search research articles
  app.get("/api/research/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: "Search query required" });
      }
      
      const articles = await completeStorage.searchResearchArticles(query);
      res.json(articles);
    } catch (error) {
      res.status(500).json({ message: "Failed to search research articles" });
    }
  });

  // Researcher: Create article
  app.post("/api/research/articles", authenticateToken, requireRole(['researcher', 'admin']), async (req, res) => {
    try {
      const validatedData = insertResearchArticleSchema.parse(req.body);
      const article = await completeStorage.createResearchArticle(validatedData);
      res.json(article);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid article data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create research article" });
    }
  });

  // ===== LANGUAGE HUB PLATFORM ROUTES =====
  
  // Get language courses
  app.get("/api/language/courses", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const courses = await completeStorage.getLanguageCourses(limit, offset);
      res.json(courses);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch language courses" });
    }
  });

  // Get language course by ID
  app.get("/api/language/courses/:id", async (req, res) => {
    try {
      const course = await completeStorage.getLanguageCourseById(req.params.id);
      if (!course) {
        return res.status(404).json({ message: "Course not found" });
      }
      res.json(course);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch language course" });
    }
  });

  // Get lessons for a course
  app.get("/api/language/courses/:courseId/lessons", async (req, res) => {
    try {
      const lessons = await completeStorage.getLanguageLessons(req.params.courseId);
      res.json(lessons);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch lessons" });
    }
  });

  // Get user progress
  app.get("/api/language/progress/:courseId", authenticateToken, async (req: any, res) => {
    try {
      const progress = await completeStorage.getLanguageProgress(req.user.id, req.params.courseId);
      res.json(progress || { currentLesson: 1, completedLessons: [], points: 0, streak: 0 });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch progress" });
    }
  });

  // ===== CORRESPONDENTS PLATFORM ROUTES =====
  
  // Get correspondent stories
  app.get("/api/correspondents/stories", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const stories = await completeStorage.getCorrespondentStories(limit, offset);
      res.json(stories);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch correspondent stories" });
    }
  });

  // Get correspondent story by ID
  app.get("/api/correspondents/stories/:id", async (req, res) => {
    try {
      const story = await completeStorage.getCorrespondentStoryById(req.params.id);
      if (!story) {
        return res.status(404).json({ message: "Story not found" });
      }
      res.json(story);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch correspondent story" });
    }
  });

  // Correspondent: Submit story
  app.post("/api/correspondents/stories", authenticateToken, requireRole(['correspondent', 'admin']), async (req: any, res) => {
    try {
      const validatedData = insertCorrespondentStorySchema.parse({
        ...req.body,
        authorId: req.user.id
      });
      const story = await completeStorage.createCorrespondentStory(validatedData);
      res.json(story);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid story data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create correspondent story" });
    }
  });

  // ===== TRUE IDENTITY PLATFORM ROUTES =====
  
  // Get cultural heritage profile
  app.get("/api/identity/profile", authenticateToken, async (req: any, res) => {
    try {
      const profile = await completeStorage.getCulturalHeritageProfile(req.user.id);
      res.json(profile || { journeyProgress: 0 });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch cultural heritage profile" });
    }
  });

  // Update cultural heritage profile
  app.put("/api/identity/profile", authenticateToken, async (req: any, res) => {
    try {
      let profile = await completeStorage.getCulturalHeritageProfile(req.user.id);
      
      if (!profile) {
        profile = await completeStorage.createCulturalHeritageProfile({
          userId: req.user.id,
          ...req.body
        });
      } else {
        profile = await completeStorage.updateCulturalHeritageProfile(req.user.id, req.body);
      }
      
      res.json(profile);
    } catch (error) {
      res.status(500).json({ message: "Failed to update cultural heritage profile" });
    }
  });

  // ===== COMMUNITY FEATURES ROUTES =====
  
  // Get community posts
  app.get("/api/community/posts", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const posts = await completeStorage.getPosts(limit, offset);
      res.json(posts);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch community posts" });
    }
  });

  // Get post by ID
  app.get("/api/community/posts/:id", async (req, res) => {
    try {
      const postId = parseInt(req.params.id);
      const post = await completeStorage.getPostById(postId);
      if (!post) {
        return res.status(404).json({ message: "Post not found" });
      }
      res.json(post);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch post" });
    }
  });

  // Create post
  app.post("/api/community/posts", authenticateToken, async (req: any, res) => {
    try {
      const validatedData = insertPostSchema.parse({
        ...req.body,
        authorId: req.user.id
      });
      const post = await completeStorage.createPost(validatedData);
      res.json(post);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid post data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create post" });
    }
  });

  // Get comments for a post
  app.get("/api/community/posts/:postId/comments", async (req, res) => {
    try {
      const postId = parseInt(req.params.postId);
      const comments = await completeStorage.getCommentsByPost(postId);
      res.json(comments);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch comments" });
    }
  });

  // Create comment
  app.post("/api/community/posts/:postId/comments", authenticateToken, async (req: any, res) => {
    try {
      const postId = parseInt(req.params.postId);
      const validatedData = insertPostCommentSchema.parse({
        ...req.body,
        postId,
        authorId: req.user.id
      });
      const comment = await completeStorage.createComment(validatedData);
      res.json(comment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid comment data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create comment" });
    }
  });

  // ===== USER PROFILE ROUTES =====
  
  // Get user profile
  app.get("/api/user/profile", authenticateToken, async (req: any, res) => {
    try {
      const profile = await completeStorage.getUserProfile(req.user.id);
      res.json(profile || {});
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user profile" });
    }
  });

  // Update user profile
  app.put("/api/user/profile", authenticateToken, async (req: any, res) => {
    try {
      let profile = await completeStorage.getUserProfile(req.user.id);
      
      if (!profile) {
        profile = await completeStorage.createUserProfile({
          userId: req.user.id,
          ...req.body
        });
      } else {
        profile = await completeStorage.updateUserProfile(req.user.id, req.body);
      }
      
      res.json(profile);
    } catch (error) {
      res.status(500).json({ message: "Failed to update user profile" });
    }
  });

  // ===== ADMIN DASHBOARD ROUTES =====
  
  // Get admin logs
  app.get("/api/admin/logs", authenticateToken, requireRole(['admin', 'super_admin']), async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const logs = await completeStorage.getAdminLogs(limit, offset);
      res.json(logs);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch admin logs" });
    }
  });

  // Log admin action
  app.post("/api/admin/logs", authenticateToken, requireRole(['admin', 'super_admin']), async (req: any, res) => {
    try {
      const log = await completeStorage.logAdminAction({
        adminId: req.user.id,
        ...req.body,
        ipAddress: req.ip,
        userAgent: req.headers['user-agent']
      });
      res.json(log);
    } catch (error) {
      res.status(500).json({ message: "Failed to log admin action" });
    }
  });

  // Create HTTP server
  const httpServer = createServer(app);
  return httpServer;
}