import { Router } from "express";
import { authenticateToken, requireRole } from "./auth-enhanced";
import { db } from "./db";
import { correspondentSubmissions, users } from "@shared/schema";
import { eq, desc, and } from "drizzle-orm";
import { requirePlatformFeature } from "./tier-access-control";

const router = Router();

// Get correspondent dashboard data
router.get("/api/correspondent/dashboard", 
  authenticateToken, 
  requireRole(["correspondent", "admin"]),
  async (req: any, res) => {
    try {
      const userId = req.user.userId;
      
      // Get correspondent's submissions
      const submissions = await db
        .select()
        .from(correspondentSubmissions)
        .where(eq(correspondentSubmissions.correspondentId, userId))
        .orderBy(desc(correspondentSubmissions.createdAt));

      // Calculate earnings
      const totalEarnings = submissions.reduce((sum, sub) => 
        sum + parseFloat(sub.earnings?.toString() || "0"), 0
      );

      // Get submission stats
      const stats = {
        totalSubmissions: submissions.length,
        publishedSubmissions: submissions.filter(s => s.status === 'published').length,
        pendingSubmissions: submissions.filter(s => s.status === 'pending').length,
        totalEarnings,
        totalViews: submissions.reduce((sum, sub) => sum + (sub.viewCount || 0), 0)
      };

      res.json({
        submissions: submissions.slice(0, 10), // Recent 10
        stats
      });
    } catch (error) {
      console.error("Error fetching correspondent dashboard:", error);
      res.status(500).json({ message: "Failed to fetch dashboard data" });
    }
  }
);

// Submit new content
router.post("/api/correspondent/submit", 
  authenticateToken, 
  requireRole(["correspondent", "admin"]),
  requirePlatformFeature("correspondents", "submit_stories"),
  async (req: any, res) => {
    try {
      const userId = req.user.userId;
      const {
        title,
        description,
        submissionType,
        content,
        location,
        tags
      } = req.body;

      if (!title || !description || !submissionType) {
        return res.status(400).json({ message: "Missing required fields" });
      }

      const [submission] = await db
        .insert(correspondentSubmissions)
        .values({
          correspondentId: userId,
          title,
          description,
          submissionType,
          content,
          location,
          tags,
          status: 'pending'
        })
        .returning();

      res.status(201).json({
        message: "Submission created successfully",
        submission
      });
    } catch (error) {
      console.error("Error creating submission:", error);
      res.status(500).json({ message: "Failed to create submission" });
    }
  }
);

// Get submission by ID
router.get("/api/correspondent/submissions/:id", 
  authenticateToken, 
  requireRole(["correspondent", "admin"]),
  async (req: any, res) => {
    try {
      const userId = req.user.userId;
      const submissionId = req.params.id;

      const [submission] = await db
        .select()
        .from(correspondentSubmissions)
        .where(
          and(
            eq(correspondentSubmissions.id, submissionId),
            eq(correspondentSubmissions.correspondentId, userId)
          )
        );

      if (!submission) {
        return res.status(404).json({ message: "Submission not found" });
      }

      res.json(submission);
    } catch (error) {
      console.error("Error fetching submission:", error);
      res.status(500).json({ message: "Failed to fetch submission" });
    }
  }
);

// Update submission
router.put("/api/correspondent/submissions/:id", 
  authenticateToken, 
  requireRole(["correspondent", "admin"]),
  async (req: any, res) => {
    try {
      const userId = req.user.userId;
      const submissionId = req.params.id;
      const updateData = req.body;

      // Remove fields that correspondents shouldn't update
      delete updateData.status;
      delete updateData.earnings;
      delete updateData.approvedBy;

      const [updatedSubmission] = await db
        .update(correspondentSubmissions)
        .set({
          ...updateData,
          updatedAt: new Date()
        })
        .where(
          and(
            eq(correspondentSubmissions.id, submissionId),
            eq(correspondentSubmissions.correspondentId, userId)
          )
        )
        .returning();

      if (!updatedSubmission) {
        return res.status(404).json({ message: "Submission not found" });
      }

      res.json({
        message: "Submission updated successfully",
        submission: updatedSubmission
      });
    } catch (error) {
      console.error("Error updating submission:", error);
      res.status(500).json({ message: "Failed to update submission" });
    }
  }
);

// Admin routes for managing correspondent submissions
router.get("/api/admin/correspondent-submissions", 
  authenticateToken, 
  requireRole(["admin", "super_admin"]),
  async (req: any, res) => {
    try {
      const { status, limit = 20, offset = 0 } = req.query;

      let query = db
        .select({
          submission: correspondentSubmissions,
          correspondent: {
            id: users.id,
            firstName: users.firstName,
            lastName: users.lastName,
            email: users.email
          }
        })
        .from(correspondentSubmissions)
        .leftJoin(users, eq(correspondentSubmissions.correspondentId, users.id))
        .orderBy(desc(correspondentSubmissions.createdAt))
        .limit(parseInt(limit))
        .offset(parseInt(offset));

      if (status) {
        query = query.where(eq(correspondentSubmissions.status, status));
      }

      const submissions = await query;

      res.json(submissions);
    } catch (error) {
      console.error("Error fetching submissions for admin:", error);
      res.status(500).json({ message: "Failed to fetch submissions" });
    }
  }
);

// Admin approve/reject submission
router.put("/api/admin/correspondent-submissions/:id/status", 
  authenticateToken, 
  requireRole(["admin", "super_admin"]),
  async (req: any, res) => {
    try {
      const submissionId = req.params.id;
      const { status, rejectionReason, earnings } = req.body;
      const adminId = req.user.userId;

      if (!['approved', 'rejected', 'published'].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }

      const updateData: any = {
        status,
        approvedBy: adminId,
        updatedAt: new Date()
      };

      if (status === 'rejected' && rejectionReason) {
        updateData.rejectionReason = rejectionReason;
      }

      if (status === 'published' && earnings) {
        updateData.earnings = earnings;
        updateData.publishedAt = new Date();
      }

      const [updatedSubmission] = await db
        .update(correspondentSubmissions)
        .set(updateData)
        .where(eq(correspondentSubmissions.id, submissionId))
        .returning();

      if (!updatedSubmission) {
        return res.status(404).json({ message: "Submission not found" });
      }

      res.json({
        message: `Submission ${status} successfully`,
        submission: updatedSubmission
      });
    } catch (error) {
      console.error("Error updating submission status:", error);
      res.status(500).json({ message: "Failed to update submission status" });
    }
  }
);

export default router;