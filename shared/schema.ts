import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Newsletter subscriptions
export const newsletterSubscriptions = pgTable("newsletter_subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertNewsletterSubscriptionSchema = createInsertSchema(newsletterSubscriptions).omit({
  id: true,
  createdAt: true,
});

export type InsertNewsletterSubscription = z.infer<typeof insertNewsletterSubscriptionSchema>;
export type NewsletterSubscription = typeof newsletterSubscriptions.$inferSelect;

// Blog Post Schema for local file-based storage
export const blogPostVisibility = z.enum(['full', 'metadata-only']);
export type BlogPostVisibility = z.infer<typeof blogPostVisibility>;

export const blogPostSchema = z.object({
  slug: z.string(),
  title: z.string(),
  excerpt: z.string(),
  content: z.string().optional(),
  publishedAt: z.string(),
  author: z.string().default("Wild Signal Team"),
  category: z.string().default("Uncategorized"),
  tags: z.array(z.string()).optional(),
  readTime: z.string().default("5 min read"),
  coverImage: z.string().nullable().optional(),
  visibility: blogPostVisibility.default('full'),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  keywords: z.array(z.string()).optional(),
  alternativeHeadline: z.string().optional(),
  structuredData: z.any().optional(),
});

export type BlogPost = z.infer<typeof blogPostSchema>;
export const insertBlogPostSchema = blogPostSchema;
export type InsertBlogPost = z.infer<typeof insertBlogPostSchema>;
