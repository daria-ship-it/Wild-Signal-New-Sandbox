# Wild Signal Website

## Overview
A bold, elegant, modern marketing website for Wild Signal - a communications agency specializing in GEO (Generative Engine Optimization) intelligence. Features a single-page home with VHS/analog aesthetic, plus Dispatches blog and Jobs/Careers pages.

## Project Architecture
- **Frontend**: React + TypeScript with Vite
- **Styling**: Tailwind CSS with custom design tokens
- **Animation**: Framer Motion for scroll animations
- **Routing**: Wouter (multi-page with anchor navigation on home)
- **Data Fetching**: TanStack React Query
- **Blog CMS**: File-based JSON storage in server/content/blog/

## Pages
- `/` - Home (single-page marketing site)
- `/dispatches` - Blog listing (30+ GEO articles)
- `/blog/:slug` - Individual blog post
- `/jobs` - Careers page with company philosophy
- `/jobs/:slug` - Individual job details (strategist, intern-strategy-research)
- `/contact` - Contact page for brands and talent inquiries

## Design System
- **Primary Font (Headlines)**: STIX Two Text - serif, editorial feel
- **Body Font**: Lexend Deca - weight 300, clean and modern
- **Background**: Warm black (#0a0908 / HSL 15 11% 4%)
- **Text**: Cream (#e8e0d5 / HSL 41 39% 87%)
- **Primary Accent**: Teal (#4ECDC4 / HSL 174 58% 55%)
- **Secondary Accent**: Coral (#E8846B / HSL 13 73% 66%)
- **Max Content Width**: 1000px
- **Section Padding**: 128px (py-32)

## VHS/Analog Effects
- Film grain overlay (CSS noise animation)
- Scanlines (repeating gradient)
- Signal tuning effect (jitter, blur, chromatic aberration)
- Gradient text animations

## Key Home Sections
0. **TV Hero (Intro)** - Vintage CRT television entry point with manifesto broadcast
   - 8 channel messages users can tune through
   - Each channel has unique transition personality:
     - Varied static durations (200-700ms)
     - Unique text entrance animations (fade, snap, scramble, bloom, shake, glitch, surge, reveal)
     - Different audio volumes per transition type
     - Selective visual effects (rolling, flash) per channel
   - Accented words with unique animations (pulse, flicker, glow, attitude, glitch, surge, hero, fade)
   - VHS text effects: chromatic aberration, tracking wobble, signal drift
   - "Enter the Signal" button fades out TV and reveals main content
1. **Hero** - Main headline and CTA
2. **The Mirror (01)** - GEO philosophy
3. **The Method (02)** - Better inputs, better outcomes
4. **Wayfinder (03)** - Diagnostic product offering
5. **Signal OS (04)** - Coming Spring 2026
6. **Who (05)** - Team profiles
7. **Close** - Final CTA
8. **Footer**

## Blog System
- JSON files stored in `server/content/blog/`
- blogRepository.ts handles file reading with caching (60s TTL)
- API routes: GET /api/blog-posts, GET /api/blog-posts/:slug
- Full-text content in HTML format
- Categories: GEO Field Guide, Signal Boost, Transmissions, etc.
- **Auto-wiring**: Adding a new `.json` file to `server/content/blog/` automatically:
  - Appears in the API (blogRepository reads all JSON files)
  - Shows on the Dispatches listing page
  - Gets bot-rendered HTML for crawlers (botRenderer reads from blogRepository)
  - Appears in the dynamic sitemap (GET /sitemap.xml generated from blogRepository)
  - No manual sitemap or config updates needed

## Jobs System
- Static job data in JobDetail.tsx
- Two positions: Strategist ($75-85K), Intern ($22/hour)
- Company philosophy: Creative and Connections strategists
- Four levels: Associate, Strategist, Senior, Expert

## Recent Changes
- Initial build: Complete single-page marketing site
- VHS aesthetic: Film grain, scanlines, signal tuning effects
- **Blog Integration**: Imported 30+ GEO articles from wild-signal-export
  - Created file-based blog CMS with JSON storage
  - DispatchesPage with grid layout and category colors
  - BlogPostPage with article styling and prev/next navigation
- **Jobs Integration**: Created Jobs and JobDetail pages
  - Company philosophy and methodology sections
  - Skill pills and career levels grid
  - Individual job pages with full details
- SEO: Dynamic meta tags including Open Graph on all pages
- Navigation: Updated hamburger menu with links to /dispatches and /jobs
- **Mobile Economy Fixes**:
  - Leadership/Who section hidden on mobile (display: none for < 768px)
  - Poetic intro consolidated into 2 sections on mobile (vs 4 on desktop)
  - Reduced section padding to 40px (py-10) on mobile for tighter scroll
- **TV Hero Integration** (Jan 2026):
  - Added TVHero component as homepage entry point
  - Vintage CRT TV with manifesto text inside screen
  - 8 tunable channels with zoom effect
  - "Enter the Signal" fades out TV and reveals main homepage
  - Keyboard navigation (arrows, Enter) and touch/swipe support
- **Mobile Accordion Refactor** (Jan 2026):
  - Created RetroAccordion component with accessible [+]/[-] toggle pattern
  - Mobile sections 01 (Mirror), 02 (Method), 04 (Signal OS) collapsed into accordions
  - Section 03 (Wayfinder) remains always visible as main product CTA
  - Desktop sections unchanged - full content visible
  - Mobile page now shows clean "Table of Contents" style navigation
  - Jobs page hover states updated to orange theme
- **WebMCP Integration** (Feb 2026):
  - Declarative WebMCP attributes on Contact form (toolname: contact_wild_signal)
  - Declarative WebMCP attributes on Signal Flare form (toolname: subscribe_signal_flare)
  - Meta tags in index.html for agent discoverability (model-context, model-context-tools)
  - Form inputs use `name` attributes for structured schema generation
  - TypeScript `as any` spread pattern for non-standard HTML attributes
  - **Imperative WebMCP** via WebMCPProvider component (navigator.modelContext API):
    - `browse_dispatches` — browse/filter blog posts by category
    - `read_dispatch` — read full content of a specific blog post by slug
    - `get_job_listings` — return current job openings with details
    - `get_wild_signal_info` — company overview, services, philosophy, team, contact
    - `navigate_wild_signal` — navigate to any page on the site
    - `provideContext()` — site metadata and available pages for agent orientation
    - Tools registered on mount, unregistered on cleanup
- **Slug Normalization** (Feb 2026):
  - All blog post slugs normalized to lowercase kebab-case
  - Filenames and internal slug fields updated to match
  - Apostrophes removed (e.g., SEO-isn't-Dead → seo-isnt-dead)
  - Title-case slugs lowered (e.g., What-Is-an-AI-Citation → what-is-an-ai-citation)
- **Bot-Aware Server Rendering** (Feb 2026):
  - `server/botRenderer.ts` middleware detects crawler user agents (GPTBot, ClaudeBot, Googlebot, PerplexityBot, etc.)
  - For bot requests: returns full server-rendered HTML with actual page content, meta tags, Open Graph, and structured navigation
  - For human visitors: passes through to normal SPA (zero impact on existing frontend)
  - Covers all routes: Home, Dispatches (full article list), Blog posts (full article content), Jobs, Job details, Contact
  - Blog post bot rendering pulls live content from JSON files via blogRepository
  - Backwards-compatible with old mixed-case slugs via normalizeSlug in blogRepository
  - Middleware registered in server/index.ts between API routes and Vite/static catch-all
- **Canonical URLs & Robots.txt** (Feb 2026):
  - `<link rel="canonical">` in index.html (fallback for SPA)
  - Every client-side page dynamically updates canonical on mount (Home, Dispatches, BlogPost, Jobs, JobDetail, Contact, NotFound)
  - Bot renderer already had canonical per page via `canonicalUrl` param
  - `client/public/robots.txt` — Allow all, Sitemap directive pointing to sitemap.xml
- **JSON-LD Structured Data** (Feb 2026):
  - Organization schema with founders (Andy Pray, Daria Dubois), sameAs links, knowsAbout
  - Person schemas nested in Organization for both founders with jobTitle, worksFor, LinkedIn/X
  - BlogPosting schema on every blog post (headline, datePublished, author, publisher, articleSection)
  - FAQPage schema auto-extracted from blog post question headings (h2/h3 with ?)
  - Service schemas for Wayfinder and Signal OS
  - JobPosting schemas on careers page with salary, location, employment type
  - CollectionPage + ItemList schema on Dispatches listing
  - Client-side: JsonLd component (`client/src/components/JsonLd.tsx`) injects via script tags
  - Server-side: JSON-LD embedded in bot-rendered HTML for all pages
