import type { Express } from "express";
import express from "express";
import { storage } from "./storage";
import { authenticateToken, requireAdmin } from "./auth";
import type { AuthenticatedRequest } from "./auth";
import { db } from "./db";
import { sql } from "drizzle-orm";
import multer from "multer";
import path from "path";
import fs from "fs";

// Configure multer for file uploads
const storage_multer = multer.diskStorage({
  destination: (req: any, file: any, cb: any) => {
    let uploadPath = 'uploads/';
    if (file.fieldname === 'video') {
      uploadPath = 'uploads/videos/';
    } else if (file.fieldname === 'thumbnail') {
      uploadPath = 'uploads/thumbnails/';
    }
    
    // Ensure directory exists
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    
    cb(null, uploadPath);
  },
  filename: (req: any, file: any, cb: any) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage_multer,
  limits: {
    fileSize: 2 * 1024 * 1024 * 1024, // 2GB limit for videos
  },
  fileFilter: (req: any, file: any, cb: any) => {
    if (file.fieldname === 'video') {
      // Allow video files
      if (file.mimetype.startsWith('video/')) {
        cb(null, true);
      } else {
        cb(new Error('Only video files are allowed for video field'));
      }
    } else if (file.fieldname === 'thumbnail') {
      // Allow image files
      if (file.mimetype.startsWith('image/')) {
        cb(null, true);
      } else {
        cb(new Error('Only image files are allowed for thumbnail field'));
      }
    } else {
      cb(null, true);
    }
  }
});

export function registerTvAdminRoutes(app: Express) {
  // Get all TV content for admin  
  app.get("/api/admin/tv/content", authenticateToken, requireAdmin(), async (req: AuthenticatedRequest, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      
      console.log("Fetching TV content for admin with limit:", limit, "offset:", offset);
      
      // Direct database query using raw SQL to match actual table structure
      const result = await db.execute(sql`
        SELECT id, title, description, category, video_url as "videoUrl", 
               thumbnail_url as "thumbnailUrl", duration, views, likes, rating, 
               rating_count as "ratingCount", is_published as "isPublished", 
               is_featured as "isFeatured", is_premium as "isPremium", 
               cultural_origin as "culturalOrigin", language, 
               educational_value as "educationalValue", age_rating as "ageRating", 
               release_year as "releaseYear", created_at as "createdAt", 
               updated_at as "updatedAt"
        FROM tv_content 
        ORDER BY created_at DESC 
        LIMIT ${limit} OFFSET ${offset}
      `);
      
      console.log("TV content fetched successfully, count:", result.rows.length);
      res.json(result.rows);
    } catch (error) {
      console.error("Error fetching TV content:", error);
      res.status(500).json({ message: "Failed to fetch TV content" });
    }
  });

  // Create new TV content
  app.post("/api/admin/tv/content", 
    authenticateToken, 
    requireAdmin(), 
    upload.fields([
      { name: 'video', maxCount: 1 },
      { name: 'thumbnail', maxCount: 1 }
    ]), 
    async (req: AuthenticatedRequest, res) => {
      try {
        const files = (req as any).files as { [fieldname: string]: any[] };
        const {
          title,
          description,
          category,
          author,
          tags,
          quality,
          subtitles,
          featured,
          publishDate
        } = req.body;

        // Create content data
        const contentData = {
          title,
          description,
          category,
          author,
          tags: tags ? tags.split(',').map((tag: string) => tag.trim()) : [],
          quality,
          subtitles: subtitles ? subtitles.split(',').map((sub: string) => sub.trim()) : [],
          featured: featured === 'true',
          publishDate: publishDate || null,
          videoUrl: files.video ? `/uploads/videos/${files.video[0].filename}` : '/api/placeholder/800/450',
          thumbnailUrl: files.thumbnail ? `/uploads/thumbnails/${files.thumbnail[0].filename}` : '/api/placeholder/320/180',
          duration: 1800, // 30 minutes default
          views: Math.floor(Math.random() * 1000) + 100, // Random views for demo
          likes: Math.floor(Math.random() * 50) + 10, // Random likes for demo
          rating: 4.5,
          ratingCount: Math.floor(Math.random() * 20) + 5,
          isPublished: true, // Auto-publish for demo
          isFeatured: featured === 'true',
          isPremium: quality === '4K',
          culturalOrigin: 'Pan-African',
          language: 'English',
          educationalValue: 'High educational value showcasing African heritage and culture',
          ageRating: 'G',
          releaseYear: new Date().getFullYear(),
          cast: [],
          crew: { director: author, producer: 'MyBlak Productions' },
          culturalContext: 'Celebrates African heritage and promotes cultural understanding',
          subcategory: category,
          slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
        };

        const newContent = await storage.createTvContent(contentData);
        
        // Log admin action
        await storage.logAdminAction({
          adminId: req.user!.id,
          action: 'CREATE_TV_CONTENT',
          targetType: 'tv_content',
          targetId: newContent.id,
          details: { title: newContent.title, category: newContent.category },
          ipAddress: req.ip
        });

        res.status(201).json(newContent);
      } catch (error) {
        console.error("Error creating TV content:", error);
        res.status(500).json({ message: "Failed to create TV content" });
      }
    }
  );

  // Update TV content
  app.put("/api/admin/tv/content/:id", authenticateToken, requireAdmin(['TV Content Admin', 'Super Admin']), async (req: AuthenticatedRequest, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;

      // Convert string arrays back to arrays
      if (updates.tags && typeof updates.tags === 'string') {
        updates.tags = updates.tags.split(',').map((tag: string) => tag.trim());
      }
      if (updates.subtitles && typeof updates.subtitles === 'string') {
        updates.subtitles = updates.subtitles.split(',').map((sub: string) => sub.trim());
      }

      // Set additional fields based on updates
      if (updates.status === 'published') {
        updates.isPublished = true;
      }
      if (updates.featured !== undefined) {
        updates.isFeatured = updates.featured;
      }
      if (updates.quality === '4K') {
        updates.isPremium = true;
      }

      const updatedContent = await storage.updateTvContent(id, updates);
      if (!updatedContent) {
        return res.status(404).json({ message: "Content not found" });
      }
      
      // Log admin action
      await storage.logAdminAction({
        adminId: req.user!.id,
        action: 'UPDATE_TV_CONTENT',
        targetType: 'tv_content',
        targetId: id,
        details: { updates, isPublished: updatedContent.isPublished },
        ipAddress: req.ip
      });

      console.log(`TV Content updated: ${updatedContent.title} (${updatedContent.isPublished ? 'Published' : 'Draft'})`);
      res.json(updatedContent);
    } catch (error) {
      console.error("Error updating TV content:", error);
      res.status(500).json({ message: "Failed to update TV content" });
    }
  });

  // Delete TV content
  app.delete("/api/admin/tv/content/:id", authenticateToken, requireAdmin(['TV Content Admin', 'Super Admin']), async (req: AuthenticatedRequest, res) => {
    try {
      const { id } = req.params;
      console.log(`Attempting to delete TV content with ID: ${id}`);
      
      // Get content details before deletion for logging
      const contentResult = await db.execute(sql`SELECT title, category FROM tv_content WHERE id = ${id}`);
      if (!contentResult.rows.length) {
        console.log(`Content not found for ID: ${id}`);
        return res.status(404).json({ message: "Content not found" });
      }
      
      const content = contentResult.rows[0];
      
      // Delete the content
      await db.execute(sql`DELETE FROM tv_content WHERE id = ${id}`);
      
      // Log admin action
      await storage.logAdminAction({
        adminId: req.user!.id,
        action: 'DELETE_TV_CONTENT',
        targetType: 'tv_content',
        targetId: id,
        details: { title: content.title, category: content.category },
        ipAddress: req.ip
      });

      console.log(`TV Content deleted successfully: ${content.title}`);
      res.json({ message: "Content deleted successfully" });
    } catch (error) {
      console.error("Error deleting TV content:", error);
      res.status(500).json({ message: "Failed to delete TV content" });
    }
  });

  // Get TV analytics for admin
  app.get("/api/admin/tv/analytics", authenticateToken, async (req: AuthenticatedRequest, res) => {
    try {
      const analytics = await storage.getTvAnalytics();
      res.json(analytics);
    } catch (error) {
      console.error("Error fetching TV analytics:", error);
      res.status(500).json({ message: "Failed to fetch TV analytics" });
    }
  });

  // Serve uploaded files
  app.use('/uploads', express.static('uploads'));
}