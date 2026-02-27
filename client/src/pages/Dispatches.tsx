import { Link } from "wouter";
import { motion } from "framer-motion";
import { Calendar, Clock } from "lucide-react";
import { BackToTop } from "@/components/BackToTop";
import { HamburgerMenu } from "@/components/HamburgerMenu";
import { SiteLogo } from "@/components/SiteLogo";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { JsonLd, ORGANIZATION_SCHEMA } from "@/components/JsonLd";

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  category: string;
  readTime: string;
  author: string;
}

const getCategoryColor = (category: string): string => {
  switch (category) {
    case "GEO Field Guide":
      return "hsl(var(--primary))";
    case "Signal Boost":
      return "hsl(var(--primary))";
    case "Transmissions":
      return "#facc15";
    case "In the News":
      return "#8b15fa";
    default:
      return "hsl(var(--accent))";
  }
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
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

function updateSeoTags() {
  document.title = "Dispatches - AI Search Insights | Wild Signal";
  setCanonical('https://wildsignal.agency/dispatches');
  
  const metaUpdates: Record<string, string> = {
    'description': 'Read Wild Signal\'s insights on AI search optimization, citation economy, and Generative Engine Optimization (GEO). Latest strategies for earning citations in ChatGPT, Claude, Perplexity.',
    'og:title': 'Dispatches - AI Search Insights | Wild Signal',
    'og:description': 'Field notes on AI search, publisher dynamics, and measurement from Wild Signal.',
    'og:type': 'website',
    'og:url': 'https://wildsignal.agency/dispatches',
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

function DispatchCard({ post, index }: { post: BlogPost; index: number }) {
  const accentColor = getCategoryColor(post.category);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/blog/${post.slug}`} data-testid={`link-dispatch-${post.slug}`}>
        <div 
          className="group bg-foreground/5 rounded-lg p-6 h-full min-h-[320px] flex flex-col justify-between cursor-pointer hover:bg-foreground/10 transition-all duration-300 relative border-l-4"
          style={{ borderLeftColor: accentColor }}
          data-testid={`card-dispatch-${post.slug}`}
        >
          <div className="flex flex-col gap-4">
            <span 
              className="text-xs font-medium uppercase tracking-wider"
              style={{ color: accentColor }}
              data-testid={`text-category-${post.slug}`}
            >
              {post.category}
            </span>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-foreground leading-tight group-hover:text-primary transition-colors" data-testid={`text-title-${post.slug}`}>
              {post.title}
            </h3>
            <p className="text-sm md:text-base text-foreground/70 leading-relaxed line-clamp-3" data-testid={`text-excerpt-${post.slug}`}>
              {post.excerpt}
            </p>
          </div>

          <div className="flex gap-4 items-center mt-6 text-foreground/50 text-sm flex-wrap">
            <span data-testid={`text-author-${post.slug}`}>{post.author}</span>
            <span className="opacity-30">·</span>
            <div className="flex gap-1 items-center" data-testid={`text-date-${post.slug}`}>
              <Calendar className="w-4 h-4" />
              <span>{formatDate(post.publishedAt)}</span>
            </div>
            <div className="flex gap-1 items-center" data-testid={`text-readtime-${post.slug}`}>
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function DispatchesPage() {
  const { data: posts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog-posts'],
  });

  useEffect(() => {
    updateSeoTags();
  }, []);

  const schemas = useMemo(() => {
    const collectionSchema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Dispatches — Wild Signal",
      description: "GEO intelligence, strategy, and insights from Wild Signal.",
      url: "https://wildsignal.agency/dispatches",
      publisher: { "@id": "https://wildsignal.agency/#organization" },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: posts.slice(0, 20).map((post, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `https://wildsignal.agency/blog/${post.slug}`,
          name: post.title
        }))
      }
    };
    return [ORGANIZATION_SCHEMA, collectionSchema];
  }, [posts]);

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

      {/* Hero Section */}
      <section className="relative px-4 md:px-8 lg:px-16 pt-28 md:pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animated-gradient-text" data-testid="text-page-title">
            Dispatches
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl leading-relaxed" data-testid="text-page-description">
            Field notes on AI search, publisher dynamics, and measurement. Plus the stuff we care about: movies, playlists, The Minnesota Twins, Daria's engagement, Chow Chows, etc.
          </p>
        </motion.div>
      </section>

      {/* Divider */}
      <div className="section-divider" />

      {/* Blog Grid */}
      <section className="px-4 md:px-8 lg:px-16 py-16">
        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-lg text-foreground/50" data-testid="text-loading">Loading dispatches...</div>
          </div>
        ) : posts.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-lg text-foreground/50" data-testid="text-empty">No dispatches available yet.</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8" data-testid="grid-dispatches">
            {posts.map((post, index) => (
              <DispatchCard key={post.slug} post={post} index={index} />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="px-4 md:px-8 lg:px-16 py-12 border-t border-foreground/10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/50" data-testid="text-copyright">
            © 2026 Wild Signal. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/" className="text-sm text-foreground/50 hover:text-primary transition-colors" data-testid="link-footer-home">Home</Link>
            <Link href="/jobs" className="text-sm text-foreground/50 hover:text-primary transition-colors" data-testid="link-footer-jobs">Jobs</Link>
          </div>
        </div>
      </footer>

      <BackToTop />
    </div>
  );
}
