import fs from 'fs';
import path from 'path';
import { BlogPost, blogPostSchema } from '@shared/schema';

const BLOG_DIR = path.resolve(process.cwd(), 'server', 'content', 'blog');

let blogCache: BlogPost[] = [];
let lastLoadTime = 0;
const CACHE_TTL = 60000;

function loadBlogPosts(): BlogPost[] {
  const now = Date.now();
  if (blogCache.length > 0 && now - lastLoadTime < CACHE_TTL) {
    return blogCache;
  }

  const posts: BlogPost[] = [];
  
  if (!fs.existsSync(BLOG_DIR)) {
    fs.mkdirSync(BLOG_DIR, { recursive: true });
    return posts;
  }

  const files = fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.json'));
  
  for (const file of files) {
    try {
      const filePath = path.join(BLOG_DIR, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const data = JSON.parse(content);
      const parsed = blogPostSchema.parse(data);
      posts.push(parsed);
    } catch (error) {
      console.error(`Error loading blog post from ${file}:`, error);
    }
  }

  posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  
  blogCache = posts;
  lastLoadTime = now;
  
  return posts;
}

export function getAllBlogPosts(): BlogPost[] {
  return loadBlogPosts();
}

export function getFullBlogPosts(): BlogPost[] {
  return loadBlogPosts().filter(post => post.visibility === 'full');
}

export function getMetadataOnlyBlogPosts(): BlogPost[] {
  return loadBlogPosts().filter(post => post.visibility === 'metadata-only');
}

function normalizeSlug(slug: string): string {
  return slug
    .toLowerCase()
    .replace(/['']/g, '')
    .replace(/[^a-z0-9-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  const normalized = normalizeSlug(slug);
  return loadBlogPosts().find(post => post.slug === normalized);
}

export function invalidateBlogCache(): void {
  blogCache = [];
  lastLoadTime = 0;
}

export function saveBlogPost(post: BlogPost): void {
  if (!fs.existsSync(BLOG_DIR)) {
    fs.mkdirSync(BLOG_DIR, { recursive: true });
  }
  
  const parsed = blogPostSchema.parse(post);
  const filePath = path.join(BLOG_DIR, `${parsed.slug}.json`);
  fs.writeFileSync(filePath, JSON.stringify(parsed, null, 2));
  invalidateBlogCache();
}

export function deleteBlogPost(slug: string): boolean {
  const filePath = path.join(BLOG_DIR, `${slug}.json`);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    invalidateBlogCache();
    return true;
  }
  return false;
}
