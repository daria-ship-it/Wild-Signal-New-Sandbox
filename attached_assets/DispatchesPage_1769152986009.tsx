import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { NavigationSection } from "./sections/NavigationSection";
import { FooterSection } from "./sections/FooterSection";
import { Link } from "wouter";
import { BackToTop } from "@/components/BackToTop";

interface DispatchCardProps {
  category: string;
  categoryColor: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  slug: string;
}

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  category: string;
  readTime: string;
}

// Map category names to colors
const getCategoryColor = (category: string): string => {
  switch (category) {
    case "GEO Field Guide":
      return "#80dee5";
    case "Signal Boost":
      return "#80dee5";
    case "Transmissions":
      return "#facc15";
    case "In the News":
      return "#8b15fa";
    case "Etc.":
      return "#30fa15";
    default:
      return "#fd6a4c"; // default to orange
  }
};

// Format date to "Oct 27, 2025" format
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const DispatchCard = ({ category, categoryColor, title, description, date, readTime, slug }: DispatchCardProps): JSX.Element => {
  return (
    <Link href={`/blog/${slug}`} className="h-full">
      <div 
        className="bg-white/5 rounded-lg p-6 h-full min-h-[340px] flex flex-col justify-between cursor-pointer hover:bg-white/10 transition-colors relative border-l-[6px]"
        style={{
          borderLeftColor: categoryColor
        }}
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-6">
            <h3 className="text-2xl leading-8 font-bold text-white">
              {title}
            </h3>
            <p className="text-base leading-6 text-[#f2f2f2]/90">
              {description}
            </p>
          </div>
        </div>

      <div className="flex gap-4 items-center mt-6">
        <div className="flex gap-1 items-center">
          <div className="w-5 h-5">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="4" y="4" width="12" height="12" rx="1" stroke="#C7C9D1" strokeWidth="1.5"/>
              <path d="M6 2V6M14 2V6" stroke="#C7C9D1" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-base leading-6 text-[#C7C9D1]">{date}</span>
        </div>
        <div className="flex gap-1 items-center">
          <div className="w-5 h-5">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="7" stroke="#C7C9D1" strokeWidth="1.5"/>
              <path d="M10 6V10L13 13" stroke="#C7C9D1" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span className="text-base leading-6 text-[#C7C9D1]">{readTime}</span>
        </div>
      </div>
      </div>
    </Link>
  );
};

export const DispatchesPage = (): JSX.Element => {
  const [dispatches, setDispatches] = useState<DispatchCardProps[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch('/api/blog-posts');
        if (!response.ok) {
          throw new Error('Failed to fetch posts');
        }
        const posts: BlogPost[] = await response.json();
        
        // Map posts to dispatch card format
        const mappedDispatches = posts.map(post => ({
          category: post.category,
          categoryColor: getCategoryColor(post.category),
          title: post.title,
          description: post.excerpt,
          date: formatDate(post.publishedAt),
          readTime: post.readTime,
          slug: post.slug,
        }));
        
        setDispatches(mappedDispatches);
      } catch (error) {
        console.error('Failed to fetch blog posts:', error);
        // Keep empty array on error
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#010616] text-white relative">
      <Helmet>
        <title>Dispatches - AI Search Insights & Citation Economy News | Wild Signal</title>
        <meta name="description" content="Read Wild Signal's insights on AI search optimization, citation economy, and Generative Engine Optimization (GEO). Latest strategies and analysis for earning citations in ChatGPT, Claude, Perplexity, and Gemini." />
        <meta property="og:title" content="Dispatches - AI Search Insights & Citation Economy News" />
        <meta property="og:description" content="Insights on AI search optimization, citation economy, and GEO strategies for earning citations in AI-generated answers." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.wildsignal.agency/dispatches" />
        <meta property="og:image" content="https://www.wildsignal.agency/og-image.png" />
        <link rel="canonical" href="https://www.wildsignal.agency/dispatches" />
      </Helmet>
      <NavigationSection />
      
      <section className="relative flex flex-col w-full px-4 md:px-12 lg:px-24 pt-20 md:pt-24 lg:pt-32 pb-12 md:pb-16 overflow-hidden">
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: `url(https://www.figma.com/api/mcp/asset/3ca2b969-f49b-43e8-93a5-2d52a23f1f16)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        
        <div className="relative flex flex-col gap-6 md:gap-10 w-full">
          <div className="flex flex-col gap-4 md:gap-6">
            <h1 
              className="font-bold text-[80px] md:text-5xl lg:text-[68px] leading-tight md:leading-tight lg:leading-[60px] uppercase tracking-[-1px] text-transparent bg-clip-text bg-gradient-to-r from-[#fd6a4c] via-[#80dee5] to-[#fd6a4c]"
              style={{ backgroundSize: '50% 100%' }}
            >
              Dispatches
            </h1>
          </div>

          <div className="flex gap-6 md:gap-10 items-start w-full">
            <p className="text-base md:text-lg lg:text-xl leading-6 md:leading-7 text-white w-full max-w-4xl">
              Field notes on AI search, publisher dynamics, measurement. And, the other stuff we care about (movies, playlists, The Minnesota Twins, Daria's engagement, Chow Chows, etc.).
            </p>
          </div>
          
          <nav className="flex flex-wrap gap-3 mt-4" aria-label="Related sections">
            <Link href="/research" className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-sm text-white/80 hover:text-white" data-testid="link-research-nav">
              <span>Research Abstracts</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
            <Link href="/aeo-assessment" className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-sm text-white/80 hover:text-white" data-testid="link-aeo-nav">
              <span>AEO Assessment</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
            <Link href="/blog-evaluation" className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-sm text-white/80 hover:text-white" data-testid="link-blog-eval-nav">
              <span>Content Evaluator</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </nav>
        </div>
      </section>

      <section className="flex flex-col gap-8 md:gap-14 px-4 md:px-12 lg:px-24 py-8 md:py-10">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <p className="text-xl text-[#c7c9d1]">Loading dispatches...</p>
          </div>
        ) : dispatches.length === 0 ? (
          <div className="flex items-center justify-center py-12">
            <p className="text-xl text-[#c7c9d1]">No dispatches available yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 w-full">
            {dispatches.map((dispatch, index) => {
              // Alternate colors if category color is default
              const accentColor = dispatch.categoryColor === '#fd6a4c' 
                ? (index % 2 === 0 ? '#fd6a4c' : '#80dee5')
                : dispatch.categoryColor;
              
              return (
                <DispatchCard 
                  key={index} 
                  {...dispatch} 
                  categoryColor={accentColor}
                />
              );
            })}
          </div>
        )}
      </section>

      <FooterSection />
      <BackToTop />
    </div>
  );
};
