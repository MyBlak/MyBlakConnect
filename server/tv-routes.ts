import type { Express } from "express";
import { storage } from "./storage";
import { authenticateToken, requireAdmin } from "./auth";
import type { AuthenticatedRequest } from "./auth";

export function registerTvRoutes(app: Express) {
  // Public route - Get TV content for display (only published content)
  app.get("/api/tv/content", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      
      const allContent = await storage.getTvContent(limit * 2, offset); // Get more to filter
      // Filter to only show published content for public TV platform
      const publishedContent = allContent.filter((content: any) => content.isPublished === true);
      
      // Limit to requested amount after filtering
      const limitedContent = publishedContent.slice(0, limit);
      
      console.log(`Serving ${limitedContent.length} published TV content items to public platform`);
      res.json(limitedContent);
    } catch (error) {
      console.error("Error fetching TV content:", error);
      res.status(500).json({ message: "Failed to fetch TV content" });
    }
  });

  // Get single TV content item
  app.get("/api/tv/content/:id", async (req, res) => {
    try {
      const content = await storage.getTvContentById(req.params.id);
      if (!content) {
        return res.status(404).json({ message: "Content not found" });
      }
      res.json(content);
    } catch (error) {
      console.error("Error fetching TV content:", error);
      res.status(500).json({ message: "Failed to fetch TV content" });
    }
  });

  // Admin routes - Restricted to TV Content Admin, True Identity Admin, and Super Admin
  app.get("/api/admin/tv/content", authenticateToken, requireAdmin(["TV Content Admin", "True Identity Admin", "Super Admin"]), async (req: AuthenticatedRequest, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      
      const content = await storage.getTvContent(limit, offset);
      res.json(content);
    } catch (error) {
      console.error("Error fetching TV content for admin:", error);
      res.status(500).json({ message: "Failed to fetch TV content" });
    }
  });

  // Get TV analytics - Admin only
  app.get("/api/admin/tv/analytics", authenticateToken, requireAdmin(["TV Content Admin", "True Identity Admin", "Super Admin"]), async (req: AuthenticatedRequest, res) => {
    try {
      const analytics = await storage.getTvAnalytics();
      res.json(analytics);
    } catch (error) {
      console.error("Error fetching TV analytics:", error);
      res.status(500).json({ message: "Failed to fetch TV analytics" });
    }
  });

  // Create TV content - Admin only
  app.post("/api/admin/tv/content", authenticateToken, requireAdmin(["TV Content Admin", "True Identity Admin", "Super Admin"]), async (req: AuthenticatedRequest, res) => {
    try {
      const contentData = {
        ...req.body,
        authorId: req.user?.id,
      };
      
      const content = await storage.createTvContent(contentData);
      
      // Log admin action
      await storage.logAdminAction({
        adminId: req.user!.id,
        action: "create_tv_content",
        targetType: "tv_content",
        targetId: content.id,
        details: { title: content.title, category: content.category },
        ipAddress: req.ip,
      });
      
      res.status(201).json(content);
    } catch (error) {
      console.error("Error creating TV content:", error);
      res.status(500).json({ message: "Failed to create TV content" });
    }
  });

  // Update TV content - Admin only
  app.put("/api/admin/tv/content/:id", authenticateToken, requireAdmin(["TV Content Admin", "True Identity Admin", "Super Admin"]), async (req: AuthenticatedRequest, res) => {
    try {
      const content = await storage.updateTvContent(req.params.id, req.body);
      
      // Log admin action
      await storage.logAdminAction({
        adminId: req.user!.id,
        action: "update_tv_content",
        targetType: "tv_content",
        targetId: content.id,
        details: { title: content.title, changes: Object.keys(req.body) },
        ipAddress: req.ip,
      });
      
      res.json(content);
    } catch (error) {
      console.error("Error updating TV content:", error);
      res.status(500).json({ message: "Failed to update TV content" });
    }
  });

  // Delete TV content - Admin only
  app.delete("/api/admin/tv/content/:id", authenticateToken, requireAdmin(["TV Content Admin", "True Identity Admin", "Super Admin"]), async (req: AuthenticatedRequest, res) => {
    try {
      const content = await storage.getTvContentById(req.params.id);
      if (!content) {
        return res.status(404).json({ message: "Content not found" });
      }
      
      await storage.deleteTvContent(req.params.id);
      
      // Log admin action
      await storage.logAdminAction({
        adminId: req.user!.id,
        action: "delete_tv_content",
        targetType: "tv_content",
        targetId: req.params.id,
        details: { title: content.title, category: content.category },
        ipAddress: req.ip,
      });
      
      res.json({ message: "TV content deleted successfully" });
    } catch (error) {
      console.error("Error deleting TV content:", error);
      res.status(500).json({ message: "Failed to delete TV content" });
    }
  });
}