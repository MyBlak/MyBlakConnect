import type { Express } from "express";
import { createServer, type Server } from "http";
import { enhancedStorage } from "./storage-enhanced";
import { authenticateToken, requireRole, requireTier, requireAdmin, generateToken, validateEmail, verifyPassword, hashPassword } from "./auth-enhanced";
import type { AuthenticatedRequest } from "./auth-enhanced";
import * as schema from "@shared/schema";
import { registerTvAdminRoutesEnhanced } from "./tv-admin-routes-enhanced";

export async function registerEnhancedRoutes(app: Express): Promise<Server> {
  // ===== AUTHENTICATION ROUTES =====
  
  // Get admin role details
  app.get("/api/admin/role", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      console.log("Fetching admin role for user:", req.user!.id);
      const adminRole = await enhancedStorage.getAdminRole(req.user!.id);
      if (!adminRole) {
        console.log("No admin role found for user:", req.user!.id);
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
  
  // Enhanced Login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
      }
      
      const user = await enhancedStorage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      // Verify password using bcrypt
      const isPasswordValid = await verifyPassword(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid email or password" });
      }
      
      const token = generateToken(user.id);
      
      // Update last login
      await enhancedStorage.updateUser(user.id, { lastLoginAt: new Date() });
      
      res.json({
        message: "Login successful",
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          tier: user.tier,
        },
        token
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ message: "Login failed" });
    }
  });
  
  // Enhanced Registration
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { email, password, firstName, lastName, culturalBackground } = req.body;
      
      if (!email || !password || !firstName || !lastName) {
        return res.status(400).json({ message: "All required fields must be provided" });
      }
      
      // Check if user exists
      const existingUser = await enhancedStorage.getUserByEmail(email);
      if (existingUser) {
        return res.status(409).json({ message: "User already exists" });
      }
      
      // Hash the password before storing
      const hashedPassword = await hashPassword(password);
      
      // Create user
      const user = await enhancedStorage.createUser({
        email,
        password: hashedPassword,
        firstName,
        lastName,
        role: "buyer",
        tier: "basic",
        isActive: true,
        isVerified: false,
      });
      
      // Create user profile if cultural background provided
      if (culturalBackground) {
        await enhancedStorage.createUserProfile({
          userId: user.id,
          culturalBackground,
          interests: [],
          languages: [],
          preferences: {},
          achievements: [],
          socialLinks: {},
        });
      }
      
      res.status(201).json({
        message: "User created successfully",
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
        }
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Registration failed" });
    }
  });
  
  // Get current user
  app.get("/api/auth/user", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ message: "Not authenticated" });
      }
      
      const user = await enhancedStorage.getUser(req.user.id);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      
      res.json(user);
    } catch (error) {
      console.error("Get user error:", error);
      res.status(500).json({ message: "Failed to get user" });
    }
  });
  
  // ===== TV PLATFORM ROUTES =====
  
  // Public TV content
  app.get("/api/tv/content", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const offset = parseInt(req.query.offset as string) || 0;
      const category = req.query.category as string;
      const search = req.query.search as string;
      
      let content;
      if (search) {
        content = await enhancedStorage.searchTvContent(search, limit);
      } else if (category) {
        content = await enhancedStorage.getTvContentByCategory(category, limit);
      } else {
        content = await enhancedStorage.getTvContent(limit, offset);
      }
      
      res.json(content);
    } catch (error) {
      console.error("Error fetching TV content:", error);
      res.status(500).json({ message: "Failed to fetch TV content" });
    }
  });
  
  // TV content by ID
  app.get("/api/tv/content/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const content = await enhancedStorage.getTvContentById(id);
      
      if (!content) {
        return res.status(404).json({ message: "Content not found" });
      }
      
      res.json(content);
    } catch (error) {
      console.error("Error fetching TV content:", error);
      res.status(500).json({ message: "Failed to fetch TV content" });
    }
  });
  
  // TV interactions (requires auth)
  app.post("/api/tv/interactions", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const { contentId, interactionType, rating, watchProgress } = req.body;
      
      const interaction = await enhancedStorage.createTvInteraction({
        userId: req.user!.id,
        contentId,
        interactionType,
        rating,
        watchProgress,
      });
      
      res.status(201).json(interaction);
    } catch (error) {
      console.error("Error creating TV interaction:", error);
      res.status(500).json({ message: "Failed to create interaction" });
    }
  });
  
  // ===== MARKETPLACE ROUTES =====
  
  // Products
  app.get("/api/marketplace/products", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const offset = parseInt(req.query.offset as string) || 0;
      const categoryId = req.query.categoryId as string;
      const search = req.query.search as string;
      
      let products;
      if (search) {
        products = await enhancedStorage.searchProducts(search, limit);
      } else if (categoryId) {
        products = await enhancedStorage.getProductsByCategory(parseInt(categoryId), limit);
      } else {
        products = await enhancedStorage.getProducts(limit, offset);
      }
      
      res.json(products);
    } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Failed to fetch products" });
    }
  });
  
  // Categories
  app.get("/api/marketplace/categories", async (req, res) => {
    try {
      const categories = await enhancedStorage.getCategories();
      res.json(categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      res.status(500).json({ message: "Failed to fetch categories" });
    }
  });
  
  // Vendors
  app.get("/api/marketplace/vendors", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const offset = parseInt(req.query.offset as string) || 0;
      
      const vendors = await enhancedStorage.getVendors(limit, offset);
      res.json(vendors);
    } catch (error) {
      console.error("Error fetching vendors:", error);
      res.status(500).json({ message: "Failed to fetch vendors" });
    }
  });
  
  // ===== RESEARCH PLATFORM ROUTES =====
  
  // Research articles
  app.get("/api/research/articles", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const offset = parseInt(req.query.offset as string) || 0;
      const search = req.query.search as string;
      
      let articles;
      if (search) {
        articles = await enhancedStorage.searchResearchArticles(search, limit);
      } else {
        articles = await enhancedStorage.getResearchArticles(limit, offset);
      }
      
      res.json(articles);
    } catch (error) {
      console.error("Error fetching research articles:", error);
      res.status(500).json({ message: "Failed to fetch research articles" });
    }
  });
  
  // Research article by ID
  app.get("/api/research/articles/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const article = await enhancedStorage.getResearchArticle(id);
      
      if (!article) {
        return res.status(404).json({ message: "Article not found" });
      }
      
      res.json(article);
    } catch (error) {
      console.error("Error fetching research article:", error);
      res.status(500).json({ message: "Failed to fetch research article" });
    }
  });
  
  // ===== LANGUAGE HUB ROUTES =====
  
  // Language courses
  app.get("/api/language/courses", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const offset = parseInt(req.query.offset as string) || 0;
      
      const courses = await enhancedStorage.getLanguageCourses(limit, offset);
      res.json(courses);
    } catch (error) {
      console.error("Error fetching language courses:", error);
      res.status(500).json({ message: "Failed to fetch language courses" });
    }
  });
  
  // Language lessons
  app.get("/api/language/courses/:courseId/lessons", async (req, res) => {
    try {
      const { courseId } = req.params;
      const lessons = await enhancedStorage.getLanguageLessons(courseId);
      res.json(lessons);
    } catch (error) {
      console.error("Error fetching language lessons:", error);
      res.status(500).json({ message: "Failed to fetch language lessons" });
    }
  });
  
  // ===== CORRESPONDENTS PLATFORM ROUTES =====
  
  // Correspondent stories
  app.get("/api/correspondents/stories", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const offset = parseInt(req.query.offset as string) || 0;
      
      const stories = await enhancedStorage.getCorrespondentStories(limit, offset);
      res.json(stories);
    } catch (error) {
      console.error("Error fetching correspondent stories:", error);
      res.status(500).json({ message: "Failed to fetch correspondent stories" });
    }
  });
  
  // ===== COMMUNITY ROUTES =====
  
  // Community posts
  app.get("/api/community/posts", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 20;
      const offset = parseInt(req.query.offset as string) || 0;
      
      const posts = await enhancedStorage.getCommunityPosts(limit, offset);
      res.json(posts);
    } catch (error) {
      console.error("Error fetching community posts:", error);
      res.status(500).json({ message: "Failed to fetch community posts" });
    }
  });
  
  // ===== NEWSLETTER ROUTES =====
  
  // Subscribe to newsletter
  app.post("/api/newsletter/subscribe", async (req, res) => {
    try {
      const { email, firstName, lastName } = req.body;
      
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }
      
      const newsletter = await enhancedStorage.createNewsletter({
        email,
        first_name: firstName,
        last_name: lastName,
        preferences: {},
        is_active: true,
        source: "website",
      });
      
      res.status(201).json({
        message: "Successfully subscribed to newsletter",
        id: newsletter.id
      });
    } catch (error) {
      console.error("Error subscribing to newsletter:", error);
      res.status(500).json({ message: "Failed to subscribe to newsletter" });
    }
  });
  
  // ===== PLATFORM STATS ROUTES =====
  
  // Platform statistics
  app.get("/api/platform-stats", async (req, res) => {
    try {
      const stats = await enhancedStorage.getPlatformStats();
      const userStats = await enhancedStorage.getUserStats();
      const contentStats = await enhancedStorage.getContentStats();
      
      res.json({
        ...stats,
        ...userStats,
        ...contentStats,
        totalUsers: userStats.total,
        totalContent: stats.tvContent + stats.products + stats.research + stats.courses + stats.stories
      });
    } catch (error) {
      console.error("Error fetching platform stats:", error);
      res.status(500).json({ message: "Failed to fetch platform stats" });
    }
  });
  
  // ===== ADMIN ROUTES =====
  registerTvAdminRoutesEnhanced(app);
  
  // ===== PLACEHOLDER ROUTES =====
  
  // Placeholder image generator
  app.get("/api/placeholder/:width/:height", (req, res) => {
    const { width, height } = req.params;
    const color = req.query.color || "cccccc";
    
    // Simple SVG placeholder
    const svg = `
      <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
        <rect width="100%" height="100%" fill="#${color}"/>
        <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#666" font-family="Arial, sans-serif" font-size="14">
          ${width}x${height}
        </text>
      </svg>
    `;
    
    res.setHeader("Content-Type", "image/svg+xml");
    res.send(svg);
  });
  
  const httpServer = createServer(app);
  return httpServer;
}