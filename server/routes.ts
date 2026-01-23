import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getAllBlogPosts, getBlogPostBySlug, getFullBlogPosts } from "./blogRepository";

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
      // For now, just acknowledge - could store in database later
      res.json({ message: "Successfully subscribed!" });
    } catch (error) {
      res.status(500).json({ message: "Failed to subscribe. Please try again." });
    }
  });

  return httpServer;
}
