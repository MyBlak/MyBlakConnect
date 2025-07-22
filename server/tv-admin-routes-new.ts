import type { Express } from "express";
import { authenticateToken, requireAdmin } from "./auth";
import type { AuthenticatedRequest } from "./auth";
import { storage } from "./storage";
import { db } from "./db";
import { sql } from "drizzle-orm";

export function registerTvAdminRoutesNew(app: Express) {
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
  app.post("/api/admin/tv/content", authenticateToken, requireAdmin(), async (req: AuthenticatedRequest, res) => {
    try {
      const {
        title,
        description,
        category,
        culturalOrigin,
        language,
        educationalValue,
        ageRating,
        releaseYear,
        isFeatured,
        isPremium
      } = req.body;

      if (!title || !category) {
        return res.status(400).json({ message: "Title and category are required" });
      }

      // Generate slug from title
      const slug = title.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim();

      // Create content with SQL
      const result = await db.execute(sql`
        INSERT INTO tv_content (
          title, slug, description, category, "culturalOrigin", language, 
          "educationalValue", "ageRating", "releaseYear", "isFeatured", 
          "isPremium", "isPublished", views, likes, rating, "ratingCount", 
          "createdAt", "updatedAt"
        ) VALUES (
          ${title}, ${slug}, ${description || ''}, ${category}, 
          ${culturalOrigin || ''}, ${language || 'English'}, 
          ${educationalValue || ''}, ${ageRating || 'PG'}, 
          ${releaseYear || new Date().getFullYear()}, 
          ${isFeatured || false}, ${isPremium || false}, false, 
          0, 0, 0, 0, NOW(), NOW()
        ) RETURNING *
      `);

      const newContent = result.rows[0];

      // Log admin action
      await storage.logAdminAction({
        adminId: req.user!.id,
        action: 'CREATE_TV_CONTENT',
        targetType: 'tv_content',
        targetId: newContent.id,
        details: { title: newContent.title, category: newContent.category },
        ipAddress: req.ip
      });

      console.log(`TV Content created: ${newContent.title}`);
      res.status(201).json(newContent);
    } catch (error) {
      console.error("Error creating TV content:", error);
      res.status(500).json({ message: "Failed to create TV content" });
    }
  });

  // Update TV content
  app.put("/api/admin/tv/content/:id", authenticateToken, requireAdmin(), async (req: AuthenticatedRequest, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;

      // Check if content exists
      const existsResult = await db.execute(sql`SELECT id FROM tv_content WHERE id = ${id}`);
      if (!existsResult.rows.length) {
        return res.status(404).json({ message: "Content not found" });
      }

      // Build update query dynamically
      const updateFields = [];
      const values: any = [];
      
      if (updates.title !== undefined) {
        updateFields.push(`title = $${updateFields.length + 1}`);
        values.push(updates.title);
      }
      if (updates.description !== undefined) {
        updateFields.push(`description = $${updateFields.length + 1}`);
        values.push(updates.description);
      }
      if (updates.category !== undefined) {
        updateFields.push(`category = $${updateFields.length + 1}`);
        values.push(updates.category);
      }
      if (updates.culturalOrigin !== undefined) {
        updateFields.push(`"culturalOrigin" = $${updateFields.length + 1}`);
        values.push(updates.culturalOrigin);
      }
      if (updates.language !== undefined) {
        updateFields.push(`language = $${updateFields.length + 1}`);
        values.push(updates.language);
      }
      if (updates.educationalValue !== undefined) {
        updateFields.push(`"educationalValue" = $${updateFields.length + 1}`);
        values.push(updates.educationalValue);
      }
      if (updates.ageRating !== undefined) {
        updateFields.push(`"ageRating" = $${updateFields.length + 1}`);
        values.push(updates.ageRating);
      }
      if (updates.releaseYear !== undefined) {
        updateFields.push(`"releaseYear" = $${updateFields.length + 1}`);
        values.push(updates.releaseYear);
      }
      if (updates.isFeatured !== undefined) {
        updateFields.push(`"isFeatured" = $${updateFields.length + 1}`);
        values.push(updates.isFeatured);
      }
      if (updates.isPremium !== undefined) {
        updateFields.push(`"isPremium" = $${updateFields.length + 1}`);
        values.push(updates.isPremium);
      }
      if (updates.isPublished !== undefined) {
        updateFields.push(`"isPublished" = $${updateFields.length + 1}`);
        values.push(updates.isPublished);
      }

      // Always update the updatedAt field
      updateFields.push(`"updatedAt" = NOW()`);

      if (updateFields.length === 1) { // Only updatedAt
        return res.status(400).json({ message: "No valid fields to update" });
      }

      // Construct and execute update query  
      const query = `UPDATE tv_content SET ${updateFields.join(', ')} WHERE id = $${values.length + 1} RETURNING *`;
      values.push(id);

      const result = await db.execute(sql.raw(query, ...values));
      const updatedContent = result.rows[0];

      if (!updatedContent) {
        return res.status(404).json({ message: "Content not found" });
      }

      // Log admin action
      await storage.logAdminAction({
        adminId: req.user!.id,
        action: 'UPDATE_TV_CONTENT',
        targetType: 'tv_content',
        targetId: id,
        details: { 
          title: updatedContent.title, 
          changes: Object.keys(updates),
          isPublished: updatedContent.isPublished 
        },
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
  app.delete("/api/admin/tv/content/:id", authenticateToken, requireAdmin(), async (req: AuthenticatedRequest, res) => {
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

  // Get TV analytics
  app.get("/api/admin/tv/analytics", authenticateToken, requireAdmin(), async (req: AuthenticatedRequest, res) => {
    try {
      const analytics = await db.execute(sql`
        SELECT 
          COUNT(*) as total_videos,
          COUNT(CASE WHEN "isPublished" = true THEN 1 END) as published_count,
          COUNT(CASE WHEN "isFeatured" = true THEN 1 END) as featured_count,
          COUNT(CASE WHEN "isPremium" = true THEN 1 END) as premium_count,
          SUM(views) as total_views,
          SUM(likes) as total_likes,
          AVG(rating) as avg_rating
        FROM tv_content
      `);

      const stats = analytics.rows[0];

      res.json({
        totalVideos: parseInt(stats.total_videos) || 0,
        publishedCount: parseInt(stats.published_count) || 0,
        featuredCount: parseInt(stats.featured_count) || 0,
        premiumCount: parseInt(stats.premium_count) || 0,
        totalViews: parseInt(stats.total_views) || 0,
        totalLikes: parseInt(stats.total_likes) || 0,
        avgRating: parseFloat(stats.avg_rating) || 0,
      });
    } catch (error) {
      console.error("Error fetching TV analytics:", error);
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });
}