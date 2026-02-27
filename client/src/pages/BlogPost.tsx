import { useEffect, useMemo } from "react";
import { Link, useParams } from "wouter";
import { motion } from "framer-motion";
import { Calendar, Clock, ChevronLeft, ChevronRight } from "lucide-react";
import { BackToTop } from "@/components/BackToTop";
import { HamburgerMenu } from "@/components/HamburgerMenu";
import { SiteLogo } from "@/components/SiteLogo";
import { ListenPlayer } from "@/components/ListenPlayer";
import { useQuery } from "@tanstack/react-query";
import { JsonLd, buildArticleSchema, buildFaqSchema, extractFaqsFromHtml } from "@/components/JsonLd";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  publishedAt: string;
  category: string;
  readTime: string;
  author: string;
}

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
};

function setCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function updateMetaTags(post: BlogPost) {
  const canonicalUrl = `https://wildsignal.agency/blog/${post.slug}`;
  document.title = `${post.title} - Wild Signal`;
  setCanonical(canonicalUrl);
  
  const metaUpdates: Record<string, string> = {
    'description': post.excerpt,
    'og:title': post.title,
    'og:description': post.excerpt,
    'og:type': 'article',
    'og:url': canonicalUrl,
    'og:image': 'https://wildsignal.agency/og-image.png',
  };
  
  Object.entries(metaUpdates).forEach(([name, content]) => {
    const isOg = name.startsWith('og:');
    const selector = isOg ? `meta[property="${name}"]` : `meta[name="${name}"]`;
    let meta = document.querySelector(selector) as HTMLMetaElement | null;
    
    if (!meta) {
      meta = document.createElement('meta');
      if (isOg) {
        meta.setAttribute('property', name);
      } else {
        meta.setAttribute('name', name);
      }
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
  });
}

export default function BlogPostPage() {
  const params = useParams();
  const slug = params.slug;
  
  // Use hierarchical query key - the default queryFn joins with "/" to create URL
  const { data: post, isLoading, error } = useQuery<BlogPost>({
    queryKey: ['/api/blog-posts', slug],
    enabled: !!slug,
  });
  
  const { data: allPosts = [] } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog-posts'],
  });

  useEffect(() => {
    if (post) {
      updateMetaTags(post);
    } else if (slug) {
      setCanonical(`https://wildsignal.agency/blog/${slug}`);
    }
  }, [post, slug]);

  // Find previous and next posts
  const currentIndex = allPosts.findIndex(p => p.slug === slug);
  const previousPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  const schemas = useMemo(() => {
    if (!post) return [];
    const articleSchema = buildArticleSchema(post);
    const result: Record<string, any>[] = [articleSchema];
    if (post.content) {
      const faqs = extractFaqsFromHtml(post.content);
      const faqSchema = buildFaqSchema(faqs);
      if (faqSchema) result.push(faqSchema);
    }
    return result;
  }, [post]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <div className="film-grain" />
        <p className="text-xl text-foreground/50" data-testid="text-loading">Loading...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center gap-6">
        <div className="film-grain" />
        <p className="text-xl text-accent" data-testid="text-error">{error instanceof Error ? error.message : 'Post not found'}</p>
        <Link href="/dispatches" className="text-primary hover:underline" data-testid="link-back-dispatches">
          Back to Dispatches
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd schema={schemas} />
      {/* Film grain overlay */}
      <div className="film-grain" />
      
      {/* Scanlines */}
      <div className="scanlines" />

      <HamburgerMenu />
      
      {/* Site Logo - fixed top right */}
      <div className="fixed top-4 right-4 z-50">
        <SiteLogo />
      </div>

      {/* Article */}
      <article className="relative px-4 md:px-8 lg:px-16 pt-8 pb-16">
        <div className="max-w-4xl mx-auto">
          {/* Article Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="inline-block px-3 py-1 text-xs font-medium uppercase tracking-wider text-accent bg-accent/10 rounded mb-6" data-testid="text-article-category">
              {post.category}
            </span>
            
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-accent leading-tight" data-testid="text-article-title">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap gap-6 items-center text-foreground/60 text-sm">
              <div className="flex gap-2 items-center" data-testid="text-article-date">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(post.publishedAt)}</span>
              </div>
              <div className="flex gap-2 items-center" data-testid="text-article-readtime">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
              <span data-testid="text-article-author">By {post.author}</span>
            </div>
          </motion.header>

          {/* Listen Player */}
          {post.content && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="mb-8"
            >
              <ListenPlayer content={post.content} title={post.title} />
            </motion.div>
          )}

          {/* Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent mb-12" />

          {/* Article Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-invert prose-lg max-w-none
              prose-headings:font-serif prose-headings:text-accent prose-headings:font-bold
              prose-h2:text-2xl prose-h2:md:text-3xl prose-h2:mt-12 prose-h2:mb-6
              prose-h3:text-xl prose-h3:md:text-2xl prose-h3:mt-8 prose-h3:mb-4
              prose-p:text-foreground/90 prose-p:leading-relaxed prose-p:mb-6
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-strong:text-foreground prose-strong:font-semibold
              prose-ul:text-foreground/90 prose-ol:text-foreground/90
              prose-li:mb-2
              prose-blockquote:border-l-accent prose-blockquote:text-foreground/80 prose-blockquote:italic prose-blockquote:pl-6
              prose-code:text-primary prose-code:bg-foreground/5 prose-code:px-1 prose-code:py-0.5 prose-code:rounded"
            dangerouslySetInnerHTML={{ __html: post.content || '<p>Content not available.</p>' }}
            data-testid="article-content"
          />

          {/* Post Navigation */}
          {(previousPost || nextPost) && (
            <nav className="mt-16 pt-8 border-t border-foreground/10" data-testid="nav-post-navigation">
              <div className="flex flex-col md:flex-row justify-between gap-6">
                {previousPost ? (
                  <Link 
                    href={`/blog/${previousPost.slug}`}
                    className="group flex-1 p-6 transition-colors"
                    data-testid="link-previous-post"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  >
                    <div className="flex items-center gap-2 text-foreground/50 mb-2">
                      <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                      <span className="text-xs uppercase tracking-wider group-hover:text-primary transition-colors">Previous</span>
                    </div>
                    <h4 className="font-serif font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {previousPost.title}
                    </h4>
                  </Link>
                ) : (
                  <div className="flex-1" />
                )}
                
                {nextPost ? (
                  <Link 
                    href={`/blog/${nextPost.slug}`}
                    className="group flex-1 p-6 transition-colors text-right"
                    data-testid="link-next-post"
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  >
                    <div className="flex items-center justify-end gap-2 text-foreground/50 mb-2">
                      <span className="text-xs uppercase tracking-wider group-hover:text-primary transition-colors">Next</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <h4 className="font-serif font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                      {nextPost.title}
                    </h4>
                  </Link>
                ) : (
                  <div className="flex-1" />
                )}
              </div>
            </nav>
          )}
        </div>
      </article>

      {/* Footer */}
      <footer className="px-4 md:px-8 lg:px-16 py-12 border-t border-foreground/10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/50" data-testid="text-copyright">
            © 2026 Wild Signal. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/" className="text-sm text-foreground/50 hover:text-primary transition-colors" data-testid="link-footer-home">Home</Link>
            <Link href="/dispatches" className="text-sm text-foreground/50 hover:text-primary transition-colors" data-testid="link-footer-dispatches">Dispatches</Link>
            <Link href="/jobs" className="text-sm text-foreground/50 hover:text-primary transition-colors" data-testid="link-footer-jobs">Jobs</Link>
          </div>
        </div>
      </footer>

      <BackToTop />
    </div>
  );
}
