import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getAllBlogPosts, getBlogPostBySlug, getFullBlogPosts } from "./blogRepository";
import { db } from "./db";
import { newsletterSubscriptions } from "@shared/schema";
import { eq } from "drizzle-orm";
import fs from "fs";
import path from "path";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Blog posts API
  app.get("/api/blog-posts", (req, res) => {
    const posts = getFullBlogPosts();
    // Return posts without full content for listing
    const listPosts = posts.map(({ content, ...post }) => post);
    res.json(listPosts);
  });

  app.get("/api/blog-posts/:slug", (req, res) => {
    const { slug } = req.params;
    const post = getBlogPostBySlug(slug);
    
    if (!post) {
      return res.status(404).json({ error: "Blog post not found" });
    }
    
    // Only return full content for 'full' visibility posts
    if (post.visibility !== 'full') {
      const { content, ...metadata } = post;
      return res.json(metadata);
    }
    
    res.json(post);
  });

  // Newsletter subscription
  app.post("/api/subscribe", async (req, res) => {
    const { email } = req.body;
    
    if (!email || typeof email !== 'string') {
      return res.status(400).json({ message: "Email is required" });
    }
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }
    
    try {
      // Check if already subscribed
      const existing = await db.select().from(newsletterSubscriptions).where(eq(newsletterSubscriptions.email, email.toLowerCase()));
      
      if (existing.length > 0) {
        return res.json({ success: true, message: "Already subscribed!" });
      }
      
      // Store in database
      await db.insert(newsletterSubscriptions).values({
        email: email.toLowerCase(),
      });
      
      res.json({ success: true, message: "Successfully subscribed!" });
    } catch (error) {
      console.error("Subscription error:", error);
      res.status(500).json({ message: "Failed to subscribe. Please try again." });
    }
  });

  app.get("/sitemap.xml", (req, res) => {
    const posts = getFullBlogPosts();
    const staticPages = [
      { loc: "https://wildsignal.agency/", changefreq: "weekly", priority: "1.0" },
      { loc: "https://wildsignal.agency/contact", changefreq: "monthly", priority: "0.8" },
      { loc: "https://wildsignal.agency/dispatches", changefreq: "weekly", priority: "0.9" },
      { loc: "https://wildsignal.agency/jobs", changefreq: "monthly", priority: "0.7" },
      { loc: "https://wildsignal.agency/jobs/strategist", changefreq: "monthly", priority: "0.6" },
      { loc: "https://wildsignal.agency/jobs/intern-strategy-research", changefreq: "monthly", priority: "0.6" },
    ];

    const urls = staticPages.map(p =>
      `  <url>\n    <loc>${p.loc}</loc>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`
    );

    for (const post of posts) {
      urls.push(
        `  <url>\n    <loc>https://wildsignal.agency/blog/${post.slug}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`
      );
    }

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
    res.set("Content-Type", "application/xml; charset=utf-8").send(xml);
  });

  // Download routes for exporting files
  app.get("/api/download/home", (req, res) => {
    const filePath = path.resolve(process.cwd(), "export", "Home.tsx");
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Type", "text/plain");
      res.setHeader("Content-Disposition", "attachment; filename=Home.tsx");
      res.sendFile(filePath);
    } else {
      res.status(404).send("File not found");
    }
  });

  app.get("/api/download/styles", (req, res) => {
    const filePath = path.resolve(process.cwd(), "export", "styles.css");
    if (fs.existsSync(filePath)) {
      res.setHeader("Content-Type", "text/css");
      res.setHeader("Content-Disposition", "attachment; filename=styles.css");
      res.sendFile(filePath);
    } else {
      res.status(404).send("File not found");
    }
  });

  // Copy document download
  app.get("/api/download/copy-document", (req, res) => {
    const filePath = path.resolve(process.cwd(), "docs", "COPY_DOCUMENT.md");
    console.log("Looking for copy document at:", filePath);
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf-8");
      res.setHeader("Content-Type", "text/markdown; charset=utf-8");
      res.setHeader("Content-Disposition", "attachment; filename=Wild_Signal_Copy_Document.md");
      res.send(content);
    } else {
      console.log("Copy document not found at path:", filePath);
      res.status(404).send("Copy document not found");
    }
  });

  // Style guide download
  app.get("/api/download/style-guide", (req, res) => {
    const filePath = path.join(process.cwd(), "docs", "STYLE_GUIDE.md");
    if (fs.existsSync(filePath)) {
      const content = fs.readFileSync(filePath, "utf-8");
      res.setHeader("Content-Type", "text/markdown; charset=utf-8");
      res.setHeader("Content-Disposition", "attachment; filename=Wild_Signal_Style_Guide.md");
      res.send(content);
    } else {
      res.status(404).send("Style guide not found");
    }
  });

  return httpServer;
}
