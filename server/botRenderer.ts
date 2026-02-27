import type { Request, Response, NextFunction } from "express";
import { getAllBlogPosts, getBlogPostBySlug, getFullBlogPosts } from "./blogRepository";

const BOT_USER_AGENTS = [
  'googlebot',
  'bingbot',
  'yandexbot',
  'duckduckbot',
  'baiduspider',
  'facebookexternalhit',
  'twitterbot',
  'linkedinbot',
  'slackbot',
  'whatsapp',
  'telegrambot',
  'discordbot',
  'applebot',
  'gptbot',
  'chatgpt-user',
  'claudebot',
  'anthropic-ai',
  'perplexitybot',
  'cohere-ai',
  'bytespider',
  'ia_archiver',
  'semrushbot',
  'ahrefsbot',
  'mj12bot',
  'dotbot',
  'petalbot',
  'ccbot',
  'amazonbot',
];

function isBot(userAgent: string): boolean {
  const ua = userAgent.toLowerCase();
  return BOT_USER_AGENTS.some(bot => ua.includes(bot));
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

const ORGANIZATION_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://wildsignal.agency/#organization",
  name: "Wild Signal",
  url: "https://wildsignal.agency",
  logo: "https://wildsignal.agency/wild-signal-geo-agency-favicon.png",
  description: "Wild Signal is the first AI-native GEO intelligence agency for modern communications. We use Generative Engine Optimization as the intelligence layer to help brands build authority across AI search, LLMs, and the citation economy.",
  foundingDate: "2024",
  founder: [
    {
      "@type": "Person",
      "@id": "https://wildsignal.agency/#andy-pray",
      name: "Andy Pray",
      jobTitle: "Founder",
      worksFor: { "@id": "https://wildsignal.agency/#organization" },
      description: "12 years building Praytell. Now building the future of communications with Wild Signal.",
      sameAs: ["https://www.linkedin.com/in/andypray/", "https://x.com/andypray"]
    },
    {
      "@type": "Person",
      "@id": "https://wildsignal.agency/#daria-dubois",
      name: "Daria Dubois",
      jobTitle: "Strategy & Intelligence",
      worksFor: { "@id": "https://wildsignal.agency/#organization" },
      description: "Former innovation leader at Weber Shandwick. Brings deep expertise in data systems, AI logic, and strategic intelligence.",
      sameAs: ["https://www.linkedin.com/in/dariadubois/"]
    }
  ],
  address: { "@type": "PostalAddress", addressLocality: "New York", addressRegion: "NY", addressCountry: "US" },
  contactPoint: { "@type": "ContactPoint", contactType: "sales", url: "https://wildsignal.agency/contact" },
  sameAs: ["https://www.linkedin.com/company/wildsignal/", "https://x.com/wildsignalagency"],
  knowsAbout: ["Generative Engine Optimization", "GEO", "AI Search", "Citation Economy", "LLM Optimization", "AI Brand Authority", "Modern Communications"]
};

const WAYFINDER_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://wildsignal.agency/#wayfinder",
  name: "Wayfinder",
  provider: { "@id": "https://wildsignal.agency/#organization" },
  description: "A GEO diagnostic that becomes the brief. Wayfinder reverse-engineers the authority landscape to deliver a strategic roadmap with gap identification, authority mapping, narrative fit, and action plans.",
  serviceType: "GEO Intelligence Diagnostic",
  areaServed: "Worldwide"
};

const SIGNAL_OS_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://wildsignal.agency/#signal-os",
  name: "Signal OS",
  provider: { "@id": "https://wildsignal.agency/#organization" },
  description: "A modern communications operating system built from the bottom up. Total field vision across channels, outcome-based reporting instead of vanity metrics, and purpose-built for the citation economy. Launching Spring 2026.",
  serviceType: "Communications Operating System",
  areaServed: "Worldwide"
};

function extractFaqsFromHtml(html: string): { question: string; answer: string }[] {
  const faqs: { question: string; answer: string }[] = [];
  const regex = /<h[23][^>]*>(.*?\?)<\/h[23]>([\s\S]*?)(?=<h[23]|$)/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    const question = match[1].replace(/<[^>]*>/g, '').trim();
    const answerHtml = match[2].trim();
    const answer = answerHtml.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 500);
    if (question && answer) faqs.push({ question, answer });
  }
  return faqs;
}

function buildHtmlPage(options: {
  title: string;
  description: string;
  canonicalUrl: string;
  body: string;
  ogType?: string;
  publishedTime?: string;
  author?: string;
  jsonLd?: Record<string, any>[];
}): string {
  const { title, description, canonicalUrl, body, ogType = 'website', publishedTime, author, jsonLd = [] } = options;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);

  const jsonLdScripts = jsonLd.map(schema =>
    `  <script type="application/ld+json">${JSON.stringify(schema)}</script>`
  ).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <meta name="description" content="${safeDesc}" />
  <link rel="canonical" href="${canonicalUrl}" />
  <link rel="icon" type="image/png" href="/wild-signal-geo-agency-favicon.png" />
  <meta property="og:title" content="${safeTitle}" />
  <meta property="og:description" content="${safeDesc}" />
  <meta property="og:type" content="${ogType}" />
  <meta property="og:url" content="${canonicalUrl}" />
  <meta property="og:image" content="https://wildsignal.agency/og-image.png" />
  <meta property="og:image:width" content="1024" />
  <meta property="og:image:height" content="576" />
  <meta property="og:site_name" content="Wild Signal" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${safeTitle}" />
  <meta name="twitter:description" content="${safeDesc}" />
  <meta name="twitter:image" content="https://wildsignal.agency/og-image.png" />
  ${publishedTime ? `<meta property="article:published_time" content="${publishedTime}" />` : ''}
  ${author ? `<meta name="author" content="${escapeHtml(author)}" />` : ''}
  <meta name="model-context" content="supported" />
  <meta name="model-context-tools" content="contact_wild_signal, subscribe_signal_flare, browse_dispatches, read_dispatch, get_job_listings, get_wild_signal_info, navigate_wild_signal" />
${jsonLdScripts}
</head>
<body>
  <header>
    <nav>
      <a href="/">Wild Signal</a>
      <a href="/dispatches">Dispatches</a>
      <a href="/jobs">Jobs</a>
      <a href="/contact">Contact</a>
    </nav>
  </header>
  <main>
    ${body}
  </main>
  <footer>
    <p>&copy; ${new Date().getFullYear()} Wild Signal. All rights reserved.</p>
    <p>Wild Signal is a GEO intelligence agency for modern communications.</p>
    <nav>
      <a href="/">Home</a>
      <a href="/dispatches">Dispatches</a>
      <a href="/jobs">Careers</a>
      <a href="/contact">Contact</a>
    </nav>
  </footer>
</body>
</html>`;
}

function renderHomePage(): string {
  return buildHtmlPage({
    title: 'Wild Signal - GEO Intelligence for Modern Comms',
    description: "Wild Signal uses GEO as the intelligence layer for modern communications. We don't guess what the market thinks of you. We ask the systems that index the world.",
    canonicalUrl: 'https://wildsignal.agency/',
    jsonLd: [ORGANIZATION_JSONLD, WAYFINDER_JSONLD, SIGNAL_OS_JSONLD],
    body: `
    <h1>Wild Signal — GEO Intelligence for Modern Comms</h1>
    <p>Our industry doesn't need another rebrand. It needs a correction.</p>
    <p>While much of the industry gave in to vanity metrics, lazy briefs, and outdated business models, something else was happening. The gap is widening. Brands that see it are building authority. Brands that don't are disappearing.</p>
    <p>A new signal is hiding in plain sight. A cheat code to precision, accountability, and resonance.</p>
    <p>Truth over tradition.</p>

    <section>
      <h2>01 — GEO Is Not a Tactic. It's a Mirror.</h2>
      <p>When an LLM answers a question about your brand, it isn't guessing. It's pulling from your earned media, your community sentiment, your historic messaging, your competitors' authority. It's the most brutal, honest, and comprehensive audit of your brand's reality that has ever existed.</p>
      <p>We use that signal as the starting line. Not to rank — to know.</p>
    </section>

    <section>
      <h2>02 — Better Inputs. Better Outcomes.</h2>
      <p>Most agencies start with a brainstorm based on vibes. We've been guilty of it too. No longer. Now we start with thousands of answers — the world's most important focus group.</p>
      <h3>Earned</h3>
      <p>Which journalists and outlets are actually driving authority in your niche — not the ones on last year's list.</p>
      <h3>Creative</h3>
      <p>Which narratives are saturated, which are missing, and where the real white space lives.</p>
      <h3>Community</h3>
      <p>Where trust is being built (Reddit, YouTube, Substack) — and where it's being burned.</p>
      <h3>Owned</h3>
      <p>How to leverage your inherent domain authority. If AI systems have your .com born on third base, you might as well steal home.</p>
    </section>

    <section>
      <h2>03 — Wayfinder: The Diagnostic That Becomes the Brief</h2>
      <p>Wayfinder isn't a scorecard. It's a strategic roadmap. We reverse-engineer the authority landscape to hand your team — or ours — a playbook that's impossible to ignore.</p>
      <p>Gap Identification. Authority Mapping. Narrative Fit. Action Plans. Backed by the machine. Built by hand.</p>
    </section>

    <section>
      <h2>04 — Signal OS: Modern Comms Built From the Bottom Up</h2>
      <p>Coming Spring 2026.</p>
      <p>We kept the best parts of the industry that got us here. We shed the parts that expired a long time ago.</p>
      <h3>Total Field Vision</h3>
      <p>Agnostic to channel, obsessed with outcome. Reddit threads, YouTube creators, schema markup — if it drives authority, it's in our playbook.</p>
      <h3>The End of Vanity</h3>
      <p>Reporting on impact, not eyeballs.</p>
      <h3>Purpose-Built for the Now</h3>
      <p>Understanding the citation economy to build compounding authority.</p>
    </section>

    <section>
      <h2>05 — The Signal Starters</h2>
      <p><strong>Andy Pray, Founder:</strong> 12 years building Praytell. Now building the future.</p>
      <p><strong>Daria Dubois, Strategy & Intelligence:</strong> Deeply curious human, former innovation leader at Weber Shandwick. Brings deep expertise in data systems, AI logic and non-stop humanity.</p>
      <p>Two founders. A growing crew. No traditional titles.</p>
    </section>

    <section>
      <h2>This Is What Clarity Feels Like</h2>
      <p>A map instead of a mood. Signal instead of spin. Momentum you can actually measure. Less noise. More signal.</p>
      <p><a href="/contact">Let's talk</a></p>
    </section>
    `
  });
}

function renderDispatchesPage(): string {
  const posts = getFullBlogPosts();
  const postListHtml = posts.map(post => {
    const excerpt = post.excerpt || (post.content ? stripHtml(post.content).substring(0, 200) + '...' : '');
    return `
    <article>
      <h2><a href="/blog/${post.slug}">${escapeHtml(post.title)}</a></h2>
      <p>${escapeHtml(post.category)} | ${post.publishedAt}</p>
      <p>${escapeHtml(excerpt)}</p>
    </article>`;
  }).join('\n');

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

  return buildHtmlPage({
    title: 'Dispatches — Wild Signal',
    description: 'GEO intelligence, strategy, and insights from Wild Signal. Articles on Generative Engine Optimization, AI search, citation economy, and modern communications.',
    canonicalUrl: 'https://wildsignal.agency/dispatches',
    jsonLd: [ORGANIZATION_JSONLD, collectionSchema],
    body: `
    <h1>Dispatches</h1>
    <p>GEO intelligence, strategy, and insights from the team at Wild Signal.</p>
    ${postListHtml}
    `
  });
}

function renderBlogPost(slug: string): string | null {
  const post = getBlogPostBySlug(slug);
  if (!post || post.visibility !== 'full') return null;

  const contentHtml = post.content || '';

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || stripHtml(contentHtml).substring(0, 160),
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    url: `https://wildsignal.agency/blog/${post.slug}`,
    author: { "@type": "Person", name: post.author, url: "https://wildsignal.agency" },
    publisher: { "@id": "https://wildsignal.agency/#organization" },
    mainEntityOfPage: `https://wildsignal.agency/blog/${post.slug}`,
    articleSection: post.category,
    inLanguage: "en-US"
  };

  const schemas: Record<string, any>[] = [articleSchema];

  const faqs = extractFaqsFromHtml(contentHtml);
  if (faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map(q => ({
        "@type": "Question",
        name: q.question,
        acceptedAnswer: { "@type": "Answer", text: q.answer }
      }))
    });
  }

  return buildHtmlPage({
    title: `${post.title} — Wild Signal`,
    description: post.excerpt || stripHtml(contentHtml).substring(0, 160),
    canonicalUrl: `https://wildsignal.agency/blog/${post.slug}`,
    ogType: 'article',
    publishedTime: post.publishedAt,
    author: post.author,
    jsonLd: schemas,
    body: `
    <article>
      <header>
        <p><a href="/dispatches">&larr; Back to Dispatches</a></p>
        <h1>${escapeHtml(post.title)}</h1>
        <p>${escapeHtml(post.category)} | By ${escapeHtml(post.author)} | ${post.publishedAt}</p>
      </header>
      <div>
        ${contentHtml}
      </div>
    </article>
    `
  });
}

function renderJobsPage(): string {
  const jobPostingSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "JobPosting",
      title: "Strategist",
      description: "Own research, build strategies, shape products. 4-6 years agency experience required.",
      datePosted: "2025-01-01",
      employmentType: "FULL_TIME",
      hiringOrganization: { "@id": "https://wildsignal.agency/#organization" },
      jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Chicago or NYC", addressCountry: "US" } },
      baseSalary: { "@type": "MonetaryAmount", currency: "USD", value: { "@type": "QuantitativeValue", minValue: 75000, maxValue: 85000, unitText: "YEAR" } },
      applicantLocationRequirements: { "@type": "Country", name: "US" },
      jobLocationType: "TELECOMMUTE"
    },
    {
      "@context": "https://schema.org",
      "@type": "JobPosting",
      title: "Intern, Strategy & Research",
      description: "Dive into data, prompt solve, and build skills in GEO.",
      datePosted: "2025-01-01",
      employmentType: "INTERN",
      hiringOrganization: { "@id": "https://wildsignal.agency/#organization" },
      jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Chicago or NYC", addressCountry: "US" } },
      baseSalary: { "@type": "MonetaryAmount", currency: "USD", value: { "@type": "QuantitativeValue", value: 22, unitText: "HOUR" } },
      applicantLocationRequirements: { "@type": "Country", name: "US" },
      jobLocationType: "TELECOMMUTE"
    }
  ];

  return buildHtmlPage({
    title: 'Careers — Wild Signal',
    description: 'Join Wild Signal. We are building the first GEO intelligence agency for modern communications. See open positions.',
    canonicalUrl: 'https://wildsignal.agency/jobs',
    jsonLd: [ORGANIZATION_JSONLD, ...jobPostingSchemas],
    body: `
    <h1>Careers at Wild Signal</h1>
    <p>Wild Signal is building the first GEO intelligence agency. We need builders, not spectators.</p>

    <section>
      <h2>Our Philosophy</h2>
      <p>We don't hire specialists who protect their lanes. We hire multi-hyphenates who combine Creative and Connections strategy. We want π-shaped talent.</p>
      <h3>Career Levels</h3>
      <ul>
        <li><strong>Associate:</strong> Learning, supporting, building foundations.</li>
        <li><strong>Strategist:</strong> Owning work, running projects, client-facing.</li>
        <li><strong>Senior:</strong> Leading accounts, mentoring, shaping strategy.</li>
        <li><strong>Expert:</strong> Industry authority, business development, innovation.</li>
      </ul>
    </section>

    <section>
      <h2>Open Positions</h2>
      <article>
        <h3><a href="/jobs/strategist">Strategist</a></h3>
        <p>Chicago or NYC (Remote OK) | $75-85K</p>
        <p>Own research, build strategies, shape products. 4-6 years agency experience required.</p>
      </article>
      <article>
        <h3><a href="/jobs/intern-strategy-research">Intern, Strategy & Research</a></h3>
        <p>Chicago or NYC (Remote OK) | $22/hour</p>
        <p>Dive into data, prompt solve, and build skills in GEO.</p>
      </article>
    </section>
    `
  });
}

function renderJobDetail(slug: string): string | null {
  const jobsContent: Record<string, { title: string; salary: string; location: string; description: string; metaDescription: string }> = {
    'strategist': {
      title: 'Strategist',
      salary: '$75-85K',
      location: 'Chicago or NYC (Remote OK)',
      metaDescription: 'Join Wild Signal as a Strategist. Own research, build strategies, shape products. 4-6 years agency experience required.',
      description: `
        <p>Wild Signal is the first AI-native agency built for the citation economy. We help brands dominate ChatGPT, Perplexity, and Google AI Overviews via Generative Engine Optimization (GEO).</p>
        <h3>What You'll Do</h3>
        <ul>
          <li><strong>Master GEO:</strong> Learn our proprietary research and intelligence platform. Understand citations and how to manipulate them for clients.</li>
          <li><strong>Run Projects:</strong> Own research, build strategies, and present findings.</li>
          <li><strong>Prompt Engineering:</strong> Use AI to analyze data, build frameworks, and solve problems.</li>
          <li><strong>Shape Product:</strong> Your ideas will directly influence what we build.</li>
          <li><strong>Client Facing:</strong> You'll be in the room contributing to strategy.</li>
        </ul>
        <h3>Who You Are</h3>
        <ul>
          <li>Agency Veteran: 4-6 years agency experience (required)</li>
          <li>AI-Native: You prompt-engineer to solve problems</li>
          <li>Trend Spotter: You know what's happening before it hits the mainstream</li>
          <li>Builder: Comfortable with ambiguity</li>
          <li>High comfort with data, spreadsheets, and analysis</li>
        </ul>
        <h3>Why Apply</h3>
        <ul>
          <li>Be a founding hire at an agency inventing a new category</li>
          <li>Learn GEO directly from the people defining it</li>
          <li>Work with founders who have built award-winning global agencies</li>
          <li>Real responsibility, real impact</li>
        </ul>
        <p><a href="/contact">Apply now</a></p>
      `
    },
    'intern-strategy-research': {
      title: 'Intern, Strategy & Research',
      salary: '$22/hour',
      location: 'Chicago or NYC (Remote OK)',
      metaDescription: 'Join Wild Signal as a Strategy & Research Intern. Dive into data, prompt solve, and build skills in GEO.',
      description: `
        <p>Wild Signal is the first AI-native agency built for the citation economy. We help brands dominate ChatGPT and Perplexity via Generative Engine Optimization (GEO).</p>
        <h3>What You'll Do</h3>
        <ul>
          <li><strong>Data Analysis:</strong> Work with 120,000+ URLs and citation patterns.</li>
          <li><strong>Production:</strong> Build decks, reports, and visualizations using Figma, Replit, and AI tools.</li>
          <li><strong>Prompt Solving:</strong> Master prompt engineering for research, analysis, and content creation.</li>
          <li><strong>Reddit Ops:</strong> Help brands activate invisible influencers on Reddit.</li>
          <li><strong>Stay Curious:</strong> Notice trends in niche communities.</li>
        </ul>
        <h3>Who You Are</h3>
        <ul>
          <li>Student or recent grad, curious and ambitious</li>
          <li>Data comfortable — you don't freeze when you see a CSV</li>
          <li>AI-Native — you think in prompts</li>
          <li>Creative toolkit: Figma, Canva, or video editing</li>
          <li>Internet fluent: Reddit threads, Discord servers</li>
        </ul>
        <h3>Why Apply</h3>
        <ul>
          <li>Get in on the ground floor of a new industry</li>
          <li>Learn skills most strategists won't have for years</li>
          <li>Work directly with founders</li>
          <li>Strong performance can lead to a full-time role</li>
        </ul>
        <p><a href="/contact">Apply now</a></p>
      `
    }
  };

  const job = jobsContent[slug];
  if (!job) return null;

  return buildHtmlPage({
    title: `${job.title} — Careers — Wild Signal`,
    description: job.metaDescription,
    canonicalUrl: `https://wildsignal.agency/jobs/${slug}`,
    body: `
    <article>
      <p><a href="/jobs">&larr; Back to Careers</a></p>
      <h1>${escapeHtml(job.title)}</h1>
      <p>${escapeHtml(job.location)} | ${escapeHtml(job.salary)}</p>
      ${job.description}
    </article>
    `
  });
}

function renderContactPage(): string {
  return buildHtmlPage({
    title: 'Contact — Wild Signal',
    description: "Get in touch with Wild Signal. Let's talk about GEO intelligence for your brand.",
    canonicalUrl: 'https://wildsignal.agency/contact',
    jsonLd: [ORGANIZATION_JSONLD],
    body: `
    <h1>Contact Wild Signal</h1>
    <p>Let's talk. Whether you're a brand looking for GEO intelligence or talent looking for a new kind of agency, we want to hear from you.</p>
    <section>
      <h2>For Brands</h2>
      <p>Tell us about your brand and what you're looking for. We'll show you what AI systems already think — and how to shape that narrative.</p>
    </section>
    <section>
      <h2>For Talent</h2>
      <p>We're always looking for builders. Send us a note and tell us what excites you about the citation economy.</p>
    </section>
    <p>Email: <a href="mailto:hello@wildsignal.agency">hello@wildsignal.agency</a></p>
    `
  });
}

const STATIC_EXTENSIONS = new Set([
  '.js', '.css', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico',
  '.woff', '.woff2', '.ttf', '.eot', '.map', '.json', '.xml', '.txt',
  '.webp', '.avif', '.mp4', '.webm', '.pdf'
]);

function isStaticAsset(path: string): boolean {
  const lastDot = path.lastIndexOf('.');
  if (lastDot === -1) return false;
  const ext = path.substring(lastDot).toLowerCase();
  return STATIC_EXTENSIONS.has(ext);
}

export function botRendererMiddleware(req: Request, res: Response, next: NextFunction): void {
  const userAgent = req.headers['user-agent'] || '';

  if (!isBot(userAgent)) {
    next();
    return;
  }

  if (req.path.startsWith('/api/') || req.path.startsWith('/assets/') || isStaticAsset(req.path)) {
    next();
    return;
  }

  const path = req.path.replace(/\/+$/, '') || '/';

  let html: string | null = null;

  if (path === '/') {
    html = renderHomePage();
  } else if (path === '/dispatches') {
    html = renderDispatchesPage();
  } else if (path.startsWith('/blog/')) {
    const slug = path.replace('/blog/', '');
    if (slug) html = renderBlogPost(slug);
  } else if (path === '/jobs') {
    html = renderJobsPage();
  } else if (path.startsWith('/jobs/')) {
    const slug = path.replace('/jobs/', '');
    if (slug) html = renderJobDetail(slug);
  } else if (path === '/contact') {
    html = renderContactPage();
  }

  if (html) {
    res.status(200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(html);
    return;
  }

  next();
}
