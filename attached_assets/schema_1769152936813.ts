import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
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

export const aeoAssessments = pgTable("aeo_assessments", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  category: text("category").notNull(),
  researchTimeline: text("research_timeline").notNull(),
  informationNeed: text("information_need").notNull(),
  discoveryProcess: text("discovery_process").notNull(),
  contentComplexity: text("content_complexity").notNull(),
  commonQuestions: text("common_questions").notNull(),
  trustRequirement: text("trust_requirement").notNull(),
  technologyAdoption: text("technology_adoption").notNull(),
  validationSources: text("validation_sources").notNull(),
  score: integer("score").notNull(),
  tier: text("tier").notNull(),
  headline: text("headline").notNull(),
  reasoning: text("reasoning").notNull(),
  recommendation: text("recommendation").notNull(),
  signals: text("signals").notNull(),
  email: text("email"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertAeoAssessmentSchema = createInsertSchema(aeoAssessments).omit({
  id: true,
  createdAt: true,
});

export type InsertAeoAssessment = z.infer<typeof insertAeoAssessmentSchema>;
export type AeoAssessment = typeof aeoAssessments.$inferSelect;

export const datasetRequests = pgTable("dataset_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertDatasetRequestSchema = createInsertSchema(datasetRequests).omit({
  id: true,
  createdAt: true,
});

export type InsertDatasetRequest = z.infer<typeof insertDatasetRequestSchema>;
export type DatasetRequest = typeof datasetRequests.$inferSelect;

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

export const contactFormSubmissions = pgTable("contact_form_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertContactFormSubmissionSchema = createInsertSchema(contactFormSubmissions).omit({
  id: true,
  createdAt: true,
});

export type InsertContactFormSubmission = z.infer<typeof insertContactFormSubmissionSchema>;
export type ContactFormSubmission = typeof contactFormSubmissions.$inferSelect;

// Blog Evaluation Schemas
export const blogEvaluationInputSchema = z.object({
  inputType: z.enum(['url', 'file', 'richtext']),
  url: z.string().optional(),
  fileContent: z.string().optional(),
  fileName: z.string().optional(),
  richText: z.string().optional(),
});

export const criterionScoreSchema = z.object({
  name: z.string(),
  tier: z.enum(['Critical', 'Core', 'Enhancer', 'Nice-to-have']),
  weight: z.number().min(0).max(12),
  score: z.number().min(0).max(12),
  passed: z.boolean(),
  reasoning: z.string(),
  recommendation: z.string().optional(),
});

export const blogEvaluationResultSchema = z.object({
  title: z.string(),
  overallScore: z.number().min(0).max(100),
  grade: z.enum(['Model-citation grade', 'Solid', 'Revise before publish']),
  criteria: z.array(criterionScoreSchema),
  recommendations: z.array(z.string()),
  summary: z.string(),
});

export const blogRewriteResultSchema = z.object({
  evaluation: blogEvaluationResultSchema,
  rewrittenContent: z.string(),
  rewrittenTitle: z.string(),
  improvements: z.array(z.string()),
});

export type BlogEvaluationInput = z.infer<typeof blogEvaluationInputSchema>;
export type CriterionScore = z.infer<typeof criterionScoreSchema>;
export type BlogEvaluationResult = z.infer<typeof blogEvaluationResultSchema>;
export type BlogRewriteResult = z.infer<typeof blogRewriteResultSchema>;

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
