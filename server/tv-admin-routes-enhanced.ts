import type { Express } from "express";
import { authenticateToken, requireAdmin } from "./auth";
import type { AuthenticatedRequest } from "./auth";
import { storage } from "./storage";
import { db } from "./db";
import { sql } from "drizzle-orm";

export function registerTvAdminRoutesEnhanced(app: Express) {
  // Get all TV content for admin with enhanced filtering
  app.get("/api/admin/tv/content", authenticateToken, requireAdmin(), async (req: AuthenticatedRequest, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const offset = parseInt(req.query.offset as string) || 0;
      const search = req.query.search as string;
      const category = req.query.category as string;
      const status = req.query.status as string;
      
      console.log("Enhanced TV content fetch with filters:", { limit, offset, search, category, status });
      
      let whereConditions = [];
      let queryParams: any[] = [];
      
      if (search) {
        whereConditions.push(`(title ILIKE $${queryParams.length + 1} OR description ILIKE $${queryParams.length + 1} OR cultural_origin ILIKE $${queryParams.length + 1})`);
        queryParams.push(`%${search}%`);
      }
      
      if (category && category !== 'all') {
        whereConditions.push(`category = $${queryParams.length + 1}`);
        queryParams.push(category);
      }
      
      if (status && status !== 'all') {
        switch (status) {
          case 'published':
            whereConditions.push(`is_published = true`);
            break;
          case 'draft':
            whereConditions.push(`is_published = false`);
            break;
          case 'featured':
            whereConditions.push(`is_featured = true`);
            break;
          case 'premium':
            whereConditions.push(`is_premium = true`);
            break;
        }
      }
      
      const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : '';
      
      queryParams.push(limit, offset);
      const limitOffset = `LIMIT $${queryParams.length - 1} OFFSET $${queryParams.length}`;
      
      const query = `
        SELECT id, title, description, category, video_url as "videoUrl", 
               thumbnail_url as "thumbnailUrl", duration, views, likes, rating, 
               rating_count as "ratingCount", is_published as "isPublished", 
               is_featured as "isFeatured", is_premium as "isPremium", 
               cultural_origin as "culturalOrigin", language, 
               educational_value as "educationalValue", age_rating as "ageRating", 
               release_year as "releaseYear", created_at as "createdAt", 
               updated_at as "updatedAt"
        FROM tv_content 
        ${whereClause}
        ORDER BY created_at DESC 
        ${limitOffset}
      `;
      
      const result = await db.execute(sql.raw(query, ...queryParams));
      
      console.log(`Enhanced TV content fetched: ${result.rows.length} items`);
      res.json(result.rows);
    } catch (error) {
      console.error("Enhanced TV content fetch error:", error);
      res.status(500).json({ message: "Failed to fetch TV content" });
    }
  });

  // Create new TV content with enhanced validation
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

      // Enhanced validation
      if (!title?.trim()) {
        return res.status(400).json({ message: "Title is required" });
      }
      
      if (!category) {
        return res.status(400).json({ message: "Category is required" });
      }

      const validCategories = ["History", "Folklore", "Documentaries", "Interviews", "Culture & Rituals", "Music & Arts", "Educational", "Entertainment"];
      if (!validCategories.includes(category)) {
        return res.status(400).json({ message: "Invalid category" });
      }

      // Generate enhanced slug
      const slug = title.toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim()
        .substring(0, 100);

      // Create content with enhanced data
      const result = await db.execute(sql`
        INSERT INTO tv_content (
          title, slug, description, category, cultural_origin, language, 
          educational_value, age_rating, release_year, is_featured, 
          is_premium, is_published, views, likes, rating, rating_count, 
          created_at, updated_at
        ) VALUES (
          ${title.trim()}, ${slug}, ${description?.trim() || ''}, ${category}, 
          ${culturalOrigin?.trim() || ''}, ${language || 'English'}, 
          ${educationalValue?.trim() || ''}, ${ageRating || 'PG'}, 
          ${releaseYear || new Date().getFullYear()}, 
          ${Boolean(isFeatured)}, ${Boolean(isPremium)}, false, 
          0, 0, 0, 0, NOW(), NOW()
        ) RETURNING *
      `);

      const newContent = result.rows[0];

      // Enhanced admin logging
      await storage.logAdminAction({
        adminId: req.user!.id,
        action: 'CREATE_TV_CONTENT',
        targetType: 'tv_content',
        targetId: newContent.id,
        details: { 
          title: newContent.title, 
          category: newContent.category,
          culturalOrigin: newContent.culturalOrigin,
          isFeatured: newContent.isFeatured,
          isPremium: newContent.isPremium
        },
        ipAddress: req.ip
      });

      console.log(`Enhanced TV Content created: ${newContent.title} (${newContent.category})`);
      res.status(201).json(newContent);
    } catch (error) {
      console.error("Enhanced TV content creation error:", error);
      res.status(500).json({ message: "Failed to create TV content" });
    }
  });

  // Update TV content with enhanced validation
  app.put("/api/admin/tv/content/:id", authenticateToken, requireAdmin(), async (req: AuthenticatedRequest, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;

      // Check if content exists
      const existsResult = await db.execute(sql`SELECT id, title FROM tv_content WHERE id = ${id}`);
      if (!existsResult.rows.length) {
        return res.status(404).json({ message: "Content not found" });
      }

      const originalContent = existsResult.rows[0];

      // Enhanced validation for updates
      if (updates.title !== undefined && !updates.title?.trim()) {
        return res.status(400).json({ message: "Title cannot be empty" });
      }

      if (updates.category !== undefined) {
        const validCategories = ["History", "Folklore", "Documentaries", "Interviews", "Culture & Rituals", "Music & Arts", "Educational", "Entertainment"];
        if (!validCategories.includes(updates.category)) {
          return res.status(400).json({ message: "Invalid category" });
        }
      }

      // Build dynamic update query
      const updateFields = [];
      const values: any[] = [];
      
      const allowedFields = [
        'title', 'description', 'category', 'culturalOrigin', 'language',
        'educationalValue', 'ageRating', 'releaseYear', 'isFeatured', 
        'isPremium', 'isPublished', 'videoUrl', 'thumbnailUrl'
      ];

      allowedFields.forEach(field => {
        if (updates[field] !== undefined) {
          const dbField = field === 'culturalOrigin' || field === 'educationalValue' || 
                         field === 'ageRating' || field === 'releaseYear' ||
                         field === 'isFeatured' || field === 'isPremium' || 
                         field === 'isPublished' || field === 'videoUrl' || 
                         field === 'thumbnailUrl' ? `"${field}"` : field;
          
          updateFields.push(`${dbField} = $${values.length + 1}`);
          
          if (typeof updates[field] === 'string') {
            values.push(updates[field].trim());
          } else {
            values.push(updates[field]);
          }
        }
      });

      // Always update the updatedAt field
      updateFields.push(`"updatedAt" = NOW()`);

      if (updateFields.length === 1) { // Only updatedAt
        return res.status(400).json({ message: "No valid fields to update" });
      }

      // Execute update query
      const query = `UPDATE tv_content SET ${updateFields.join(', ')} WHERE id = $${values.length + 1} RETURNING *`;
      values.push(id);

      const result = await db.execute(sql.raw(query, ...values));
      const updatedContent = result.rows[0];

      if (!updatedContent) {
        return res.status(404).json({ message: "Content not found after update" });
      }

      // Enhanced admin logging
      await storage.logAdminAction({
        adminId: req.user!.id,
        action: 'UPDATE_TV_CONTENT',
        targetType: 'tv_content',
        targetId: id,
        details: { 
          originalTitle: originalContent.title,
          newTitle: updatedContent.title,
          changes: Object.keys(updates),
          isPublished: updatedContent.isPublished,
          isFeatured: updatedContent.isFeatured,
          isPremium: updatedContent.isPremium
        },
        ipAddress: req.ip
      });

      console.log(`Enhanced TV Content updated: ${updatedContent.title} (${updatedContent.isPublished ? 'Published' : 'Draft'})`);
      res.json(updatedContent);
    } catch (error) {
      console.error("Enhanced TV content update error:", error);
      res.status(500).json({ message: "Failed to update TV content" });
    }
  });

  // Delete TV content with enhanced logging
  app.delete("/api/admin/tv/content/:id", authenticateToken, requireAdmin(), async (req: AuthenticatedRequest, res) => {
    try {
      const { id } = req.params;
      console.log(`Enhanced delete attempt for TV content ID: ${id}`);
      
      // Get content details before deletion for enhanced logging
      const contentResult = await db.execute(sql`
        SELECT title, category, "culturalOrigin", "isPublished", "isFeatured", views, likes 
        FROM tv_content WHERE id = ${id}
      `);
      
      if (!contentResult.rows.length) {
        console.log(`Content not found for deletion ID: ${id}`);
        return res.status(404).json({ message: "Content not found" });
      }
      
      const content = contentResult.rows[0];
      
      // Check if content is published and warn
      if (content.isPublished) {
        console.log(`Warning: Deleting published content: ${content.title}`);
      }
      
      // Delete the content
      await db.execute(sql`DELETE FROM tv_content WHERE id = ${id}`);
      
      // Enhanced admin logging
      await storage.logAdminAction({
        adminId: req.user!.id,
        action: 'DELETE_TV_CONTENT',
        targetType: 'tv_content',
        targetId: id,
        details: { 
          title: content.title, 
          category: content.category,
          culturalOrigin: content.culturalOrigin,
          wasPublished: content.isPublished,
          wasFeatured: content.isFeatured,
          stats: {
            views: content.views,
            likes: content.likes
          }
        },
        ipAddress: req.ip
      });

      console.log(`Enhanced TV Content deleted: ${content.title} (Category: ${content.category})`);
      res.json({ 
        message: "Content deleted successfully",
        deletedContent: {
          title: content.title,
          category: content.category
        }
      });
    } catch (error) {
      console.error("Enhanced TV content deletion error:", error);
      res.status(500).json({ message: "Failed to delete TV content" });
    }
  });

  // Get enhanced TV analytics
  app.get("/api/admin/tv/analytics", authenticateToken, requireAdmin(), async (req: AuthenticatedRequest, res) => {
    try {
      const analytics = await db.execute(sql`
        SELECT 
          COUNT(*) as total_videos,
          COUNT(CASE WHEN "isPublished" = true THEN 1 END) as published_count,
          COUNT(CASE WHEN "isFeatured" = true THEN 1 END) as featured_count,
          COUNT(CASE WHEN "isPremium" = true THEN 1 END) as premium_count,
          COUNT(CASE WHEN "isPublished" = false THEN 1 END) as draft_count,
          SUM(views) as total_views,
          SUM(likes) as total_likes,
          AVG(rating) as avg_rating,
          COUNT(CASE WHEN "createdAt" >= NOW() - INTERVAL '7 days' THEN 1 END) as videos_this_week,
          COUNT(CASE WHEN "createdAt" >= NOW() - INTERVAL '30 days' THEN 1 END) as videos_this_month
        FROM tv_content
      `);

      const categoryStats = await db.execute(sql`
        SELECT 
          category,
          COUNT(*) as count,
          COUNT(CASE WHEN "isPublished" = true THEN 1 END) as published_count,
          SUM(views) as total_views
        FROM tv_content
        GROUP BY category
        ORDER BY count DESC
      `);

      const culturalStats = await db.execute(sql`
        SELECT 
          "culturalOrigin",
          COUNT(*) as count,
          SUM(views) as total_views
        FROM tv_content
        WHERE "culturalOrigin" IS NOT NULL AND "culturalOrigin" != ''
        GROUP BY "culturalOrigin"
        ORDER BY count DESC
        LIMIT 10
      `);

      const stats = analytics.rows[0];

      res.json({
        overview: {
          totalVideos: parseInt(stats.total_videos) || 0,
          publishedCount: parseInt(stats.published_count) || 0,
          draftCount: parseInt(stats.draft_count) || 0,
          featuredCount: parseInt(stats.featured_count) || 0,
          premiumCount: parseInt(stats.premium_count) || 0,
          totalViews: parseInt(stats.total_views) || 0,
          totalLikes: parseInt(stats.total_likes) || 0,
          avgRating: parseFloat(stats.avg_rating) || 0,
          videosThisWeek: parseInt(stats.videos_this_week) || 0,
          videosThisMonth: parseInt(stats.videos_this_month) || 0
        },
        categoryBreakdown: categoryStats.rows.map(row => ({
          category: row.category,
          count: parseInt(row.count),
          publishedCount: parseInt(row.published_count),
          totalViews: parseInt(row.total_views) || 0
        })),
        culturalBreakdown: culturalStats.rows.map(row => ({
          culturalOrigin: row.culturalOrigin,
          count: parseInt(row.count),
          totalViews: parseInt(row.total_views) || 0
        }))
      });
    } catch (error) {
      console.error("Enhanced TV analytics error:", error);
      res.status(500).json({ message: "Failed to fetch analytics" });
    }
  });

  // Bulk operations endpoint
  app.post("/api/admin/tv/content/bulk", authenticateToken, requireAdmin(), async (req: AuthenticatedRequest, res) => {
    try {
      const { action, contentIds } = req.body;
      
      if (!action || !Array.isArray(contentIds) || contentIds.length === 0) {
        return res.status(400).json({ message: "Invalid bulk operation request" });
      }

      const validActions = ['publish', 'unpublish', 'delete', 'feature', 'unfeature'];
      if (!validActions.includes(action)) {
        return res.status(400).json({ message: "Invalid bulk action" });
      }

      const placeholders = contentIds.map((_, index) => `$${index + 1}`).join(',');
      
      let query = '';
      let successMessage = '';
      
      switch (action) {
        case 'publish':
          query = `UPDATE tv_content SET "isPublished" = true, "updatedAt" = NOW() WHERE id IN (${placeholders})`;
          successMessage = 'Content published successfully';
          break;
        case 'unpublish':
          query = `UPDATE tv_content SET "isPublished" = false, "updatedAt" = NOW() WHERE id IN (${placeholders})`;
          successMessage = 'Content unpublished successfully';
          break;
        case 'feature':
          query = `UPDATE tv_content SET "isFeatured" = true, "updatedAt" = NOW() WHERE id IN (${placeholders})`;
          successMessage = 'Content featured successfully';
          break;
        case 'unfeature':
          query = `UPDATE tv_content SET "isFeatured" = false, "updatedAt" = NOW() WHERE id IN (${placeholders})`;
          successMessage = 'Content unfeatured successfully';
          break;
        case 'delete':
          query = `DELETE FROM tv_content WHERE id IN (${placeholders})`;
          successMessage = 'Content deleted successfully';
          break;
      }

      await db.execute(sql.raw(query, ...contentIds));

      // Log bulk action
      await storage.logAdminAction({
        adminId: req.user!.id,
        action: `BULK_${action.toUpperCase()}_TV_CONTENT`,
        targetType: 'tv_content',
        targetId: contentIds.join(','),
        details: { 
          action,
          contentCount: contentIds.length,
          contentIds
        },
        ipAddress: req.ip
      });

      console.log(`Bulk ${action} completed for ${contentIds.length} content items`);
      res.json({ message: successMessage, affectedCount: contentIds.length });
    } catch (error) {
      console.error("Bulk operation error:", error);
      res.status(500).json({ message: "Failed to perform bulk operation" });
    }
  });
}