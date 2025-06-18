import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const newsletters = pgTable("newsletters", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  subscribedAt: timestamp("subscribed_at").defaultNow().notNull(),
});

export const insertNewsletterSchema = createInsertSchema(newsletters).pick({
  email: true,
});

export type InsertNewsletter = z.infer<typeof insertNewsletterSchema>;
export type Newsletter = typeof newsletters.$inferSelect;

// Platform types
export interface Platform {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  link: string;
}

export interface Story {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  link: string;
}

export interface Location {
  id: string;
  name: string;
  description: string;
  stories: number;
  coordinates: [number, number];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}
