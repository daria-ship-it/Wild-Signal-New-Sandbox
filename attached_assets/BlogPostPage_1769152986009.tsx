import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { NavigationSection } from "./sections/NavigationSection";
import { FooterSection } from "./sections/FooterSection";
import { Link, useParams } from "wouter";
import { StructuredData } from "@/components/StructuredData";
import { BackToTop } from "@/components/BackToTop";

interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  author: string;
  category: string;
  readTime: string;
  coverImage?: string;
}

export const BlogPostPage = (): JSX.Element => {
  const params = useParams();
  const slug = params.slug;
  const [post, setPost] = useState<BlogPost | null>(null);
  const [allPosts, setAllPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Check if preview mode is enabled via URL query parameter
  const urlParams = new URLSearchParams(window.location.search);
  const isPreview = urlParams.get('preview') === 'true';

  useEffect(() => {
    async function fetchData() {
      try {
        // Fetch current post
        const postUrl = `/api/blog-posts/${slug}${isPreview ? '?preview=true' : ''}`;
        const postResponse = await fetch(postUrl);
        if (!postResponse.ok) {
          throw new Error('Blog post not found');
        }
        const postData = await postResponse.json();
        setPost(postData);

        // Fetch all posts for navigation
        const allPostsResponse = await fetch('/api/blog-posts');
        if (allPostsResponse.ok) {
          const allPostsData = await allPostsResponse.json();
          setAllPosts(allPostsData);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load post');
      } finally {
        setLoading(false);
      }
    }

    if (slug) {
      fetchData();
    }
  }, [slug, isPreview]);

  // Find previous and next posts
  const currentIndex = allPosts.findIndex(p => p.slug === slug);
  const previousPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  if (loading) {
    return (
      <div className="flex flex-col w-full min-h-screen bg-[#010616] text-white items-center justify-center">
        <NavigationSection />
        <p className="text-xl text-[#c7c9d1]">Loading...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="flex flex-col w-full min-h-screen bg-[#010616] text-white items-center justify-center">
        <NavigationSection />
        <div className="text-center">
          <p className="text-xl text-[#fd6a4c] mb-4">{error || 'Post not found'}</p>
          <Link href="/dispatches" className="text-[#80DEE5] hover:underline">
            Back to Dispatches
          </Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const articleSchema = post ? {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": post.coverImage || "https://www.wildsignal.agency/og-image.png",
    "datePublished": post.publishedAt,
    "author": {
      "@type": "Organization",
      "name": "Wild Signal",
      "url": "https://www.wildsignal.agency/"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Wild Signal",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.wildsignal.agency/og-image.png"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.wildsignal.agency/blog/${post.slug}`
    },
    "articleSection": post.category,
    "inLanguage": "en-US",
    "keywords": ["AI search optimization", "citation economy", "GEO", "answer engine optimization", "generative engine optimization", post.category]
  } : null;

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#010616] text-white relative">
      <Helmet>
        <title>{post.title} - Wild Signal</title>
        <meta name="description" content={post.excerpt} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://www.wildsignal.agency/blog/${post.slug}`} />
        <meta property="og:image" content={post.coverImage || "https://www.wildsignal.agency/og-image.png"} />
        <meta property="article:published_time" content={post.publishedAt} />
        <meta property="article:author" content={post.author} />
        <meta property="article:section" content={post.category} />
        <link rel="canonical" href={`https://www.wildsignal.agency/blog/${post.slug}`} />
      </Helmet>
      {articleSchema && <StructuredData data={articleSchema} />}
      {isPreview && (
        <div className="bg-[#fd6a4c] text-white px-4 py-2 text-center font-bold">
          PREVIEW MODE - This is a draft post from Contentful
        </div>
      )}
      <NavigationSection />
      
      <section className="relative flex flex-col w-full px-4 md:px-12 lg:px-24 pt-12 md:pt-16 lg:pt-[60px] pb-12 md:pb-16 lg:pb-20">
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            backgroundImage: `url(https://www.figma.com/api/mcp/asset/4598e60c-0619-40f6-a534-554806ab5fae)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        
        <div className="relative flex flex-col gap-10 md:gap-16 lg:gap-20 w-full max-w-7xl mx-auto">
          <Link href="/dispatches" className="flex gap-3 items-center self-start backdrop-blur-sm px-0 py-4 cursor-pointer group">
            <div className="w-6 h-6">
              <svg width="25" height="25" viewBox="0 0 25 25" fill="none">
                <path d="M15 18L9 12L15 6" stroke="#fd6a4c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="font-grotesk font-bold text-lg leading-5 text-[#fd6a4c] group-hover:text-[#ff8567] transition-colors">
              Back to Dispatches
            </span>
          </Link>

          <div className="flex flex-col gap-4 w-full">
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 items-start w-full">
              <div className="flex flex-col gap-8 lg:gap-10 w-full lg:w-[439px] lg:sticky lg:top-24 lg:self-start">
                <div className="backdrop-blur-sm bg-white/5 px-[17px] py-[9px] inline-flex items-center self-start gap-2">
                  <p className="font-grotesk font-bold text-lg leading-5 text-[#fd6a4c]">
                    {post.category}
                  </p>
                </div>

                <h1 className="font-grotesk font-bold text-[80px] leading-none md:text-5xl md:leading-tight lg:text-[68px] lg:leading-[60px] text-[#fd6a4c] uppercase tracking-[-1px]">
                  {post.title}
                </h1>

                <div className="flex gap-4 items-center">
                  <div className="flex gap-1 items-center">
                    <div className="w-5 h-5">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <rect x="4" y="4" width="12" height="12" rx="1" stroke="#C7C9D1" strokeWidth="1.5"/>
                        <path d="M6 2V6M14 2V6" stroke="#C7C9D1" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <span className="text-base leading-6 text-[#C7C9D1]">{formatDate(post.publishedAt)}</span>
                  </div>
                  <div className="flex gap-1 items-center">
                    <div className="w-5 h-5">
                      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="10" cy="10" r="7" stroke="#C7C9D1" strokeWidth="1.5"/>
                        <path d="M10 6V10L13 13" stroke="#C7C9D1" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <span className="text-base leading-6 text-[#C7C9D1]">{post.readTime}</span>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block h-auto w-px bg-white/10 self-stretch min-h-[494px]"></div>

              <div className="flex-1 flex flex-col gap-8 lg:gap-10">
                <div 
                  className="prose prose-invert prose-lg max-w-none
                    prose-headings:text-[#fd6a4c] prose-headings:font-bold prose-headings:uppercase
                    prose-p:text-white/90 prose-p:leading-relaxed
                    prose-a:text-[#80dee5] prose-a:no-underline hover:prose-a:underline
                    prose-strong:text-white prose-strong:font-bold
                    prose-ul:text-white/90 prose-ol:text-white/90
                    prose-blockquote:border-l-[#fd6a4c] prose-blockquote:text-white/80"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
                
                <div className="border-t border-white/10 pt-8 mt-4">
                  <h3 className="text-lg font-bold text-white mb-4 uppercase">Explore More</h3>
                  <nav className="flex flex-wrap gap-3" aria-label="Related resources">
                    <Link href="/research" className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-sm text-white/80 hover:text-white" data-testid="link-research-cta">
                      <span>Research Library</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </Link>
                    <Link href="/aeo-assessment" className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-sm text-white/80 hover:text-white" data-testid="link-aeo-cta">
                      <span>AEO Assessment</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </Link>
                    <Link href="/blog-evaluation" className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-sm text-white/80 hover:text-white" data-testid="link-eval-cta">
                      <span>Content Evaluator</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </Link>
                    <Link href="/what-we-do" className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors text-sm text-white/80 hover:text-white" data-testid="link-services-cta">
                      <span>Our Services</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </Link>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Navigation */}
      {(previousPost || nextPost) && (
        <section className="relative flex flex-col w-full px-4 md:px-12 lg:px-24 py-8 md:py-12 bg-[#010616] border-t border-white/10">
          <div className="relative flex justify-between items-center w-full max-w-7xl mx-auto gap-8">
            {/* Previous Post */}
            <div className="flex-1">
              {previousPost ? (
                <Link 
                  href={`/blog/${previousPost.slug}`} 
                  className="group flex items-center gap-4 cursor-pointer" 
                  data-testid="link-previous-post"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors flex-shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#fd6a4c]">
                      <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-xs md:text-sm text-[#c7c9d1] uppercase tracking-wide">Previous</span>
                    <span className="text-sm md:text-base text-white group-hover:text-[#fd6a4c] transition-colors font-medium truncate">{previousPost.title}</span>
                  </div>
                </Link>
              ) : (
                <div className="opacity-0 pointer-events-none">placeholder</div>
              )}
            </div>

            {/* Next Post */}
            <div className="flex-1 flex justify-end">
              {nextPost ? (
                <Link 
                  href={`/blog/${nextPost.slug}`} 
                  className="group flex items-center gap-4 cursor-pointer" 
                  data-testid="link-next-post"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  <div className="flex flex-col gap-1 min-w-0 text-right">
                    <span className="text-xs md:text-sm text-[#c7c9d1] uppercase tracking-wide">Next</span>
                    <span className="text-sm md:text-base text-white group-hover:text-[#fd6a4c] transition-colors font-medium truncate">{nextPost.title}</span>
                  </div>
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors flex-shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#fd6a4c]">
                      <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                </Link>
              ) : (
                <div className="opacity-0 pointer-events-none">placeholder</div>
              )}
            </div>
          </div>
        </section>
      )}

      <FooterSection />
      <BackToTop />
    </div>
  );
};
