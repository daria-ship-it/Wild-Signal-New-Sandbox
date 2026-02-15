import { useEffect } from "react";

interface ModelContextTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  handler: (params: Record<string, unknown>) => Promise<unknown>;
}

declare global {
  interface Navigator {
    modelContext?: {
      registerTool: (tool: {
        name: string;
        description: string;
        inputSchema: Record<string, unknown>;
        handler: (params: Record<string, unknown>) => Promise<unknown>;
      }) => void;
      unregisterTool: (name: string) => void;
      provideContext: (context: Record<string, unknown>) => void;
      clearContext: () => void;
    };
  }
}

const tools: ModelContextTool[] = [
  {
    name: "browse_dispatches",
    description:
      "Browse Wild Signal's Dispatches blog. Returns a list of GEO (Generative Engine Optimization) articles. Optionally filter by category. Categories include: GEO Field Guide, Signal Boost, Transmissions, Community Strategy, and more.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          description:
            "Optional category to filter posts by. Example: 'GEO Field Guide', 'Signal Boost', 'Transmissions'.",
        },
        limit: {
          type: "number",
          description:
            "Maximum number of posts to return. Defaults to 10.",
        },
      },
    },
    handler: async (params) => {
      const res = await fetch("/api/blog-posts");
      const posts = await res.json();
      let filtered = posts;

      if (params.category) {
        filtered = filtered.filter(
          (p: { category: string }) =>
            p.category?.toLowerCase() === String(params.category).toLowerCase()
        );
      }

      const limit = typeof params.limit === "number" ? params.limit : 10;
      filtered = filtered.slice(0, limit);

      return filtered.map(
        (p: {
          slug: string;
          title: string;
          category: string;
          excerpt: string;
          date: string;
          author: string;
        }) => ({
          title: p.title,
          slug: p.slug,
          url: `/blog/${p.slug}`,
          category: p.category,
          excerpt: p.excerpt,
          date: p.date,
          author: p.author,
        })
      );
    },
  },
  {
    name: "read_dispatch",
    description:
      "Read the full content of a specific Wild Signal Dispatch (blog post) by its slug. Returns the article title, author, date, category, and full text content.",
    inputSchema: {
      type: "object",
      properties: {
        slug: {
          type: "string",
          description:
            "The URL slug of the blog post to read. Use browse_dispatches to find available slugs.",
        },
      },
      required: ["slug"],
    },
    handler: async (params) => {
      const res = await fetch(`/api/blog-posts/${params.slug}`);
      if (!res.ok) return { error: "Post not found" };
      const post = await res.json();

      const div = document.createElement("div");
      div.innerHTML = post.content || "";
      const plainText = div.textContent || "";

      return {
        title: post.title,
        author: post.author,
        date: post.date,
        category: post.category,
        excerpt: post.excerpt,
        content: plainText,
        url: `/blog/${post.slug}`,
      };
    },
  },
  {
    name: "get_job_listings",
    description:
      "Get current job openings at Wild Signal, a GEO (Generative Engine Optimization) communications agency. Returns available positions with title, location, salary, and description.",
    inputSchema: {
      type: "object",
      properties: {},
    },
    handler: async () => {
      return [
        {
          title: "Strategist",
          slug: "strategist",
          url: "/jobs/strategist",
          location: "Chicago or NYC (Remote OK)",
          salary: "$75-85K",
          description:
            "Own research, build strategies, shape products. 4-6 years agency experience required. Master GEO, run projects, do prompt engineering, shape product, and be client-facing.",
          type: "Full-time",
        },
        {
          title: "Strategy & Research Intern",
          slug: "intern-strategy-research",
          url: "/jobs/intern-strategy-research",
          location: "Chicago or NYC (Remote OK)",
          salary: "$22/hour",
          description:
            "Learn GEO intelligence, assist with research, contribute to Signal OS product development. Ideal for students or recent grads passionate about AI and communications.",
          type: "Internship",
        },
      ];
    },
  },
  {
    name: "get_wild_signal_info",
    description:
      "Get information about Wild Signal, a GEO (Generative Engine Optimization) communications agency. Returns company overview, services, philosophy, and contact details.",
    inputSchema: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          description:
            "Optional topic to focus on: 'overview', 'services', 'philosophy', 'team', or 'contact'. Returns all info if omitted.",
        },
      },
    },
    handler: async (params) => {
      const info: Record<string, unknown> = {
        overview: {
          name: "Wild Signal",
          tagline: "GEO Intelligence for Modern Comms",
          description:
            "Wild Signal is the first AI-native agency built for the citation economy. We help brands understand and optimize how AI systems represent them — across ChatGPT, Perplexity, Google AI Overviews, and beyond.",
          founded: "2025",
          website: "https://wildsignal.agency",
        },
        services: {
          primary: "Generative Engine Optimization (GEO)",
          offerings: [
            "Wayfinder — GEO diagnostic that maps how AI systems currently represent your brand",
            "Signal OS — Intelligence platform for ongoing GEO monitoring (coming Spring 2026)",
            "Citation strategy and content optimization",
            "AI visibility audits",
            "Brand positioning for generative AI systems",
          ],
        },
        philosophy: {
          approach:
            "We don't guess what the market thinks of you. We ask the systems that index the world.",
          belief:
            "Better inputs, better outcomes. The brands that will win are the ones shaping how AI understands them today.",
          method:
            "GEO as the intelligence layer for modern communications — treating AI visibility as a strategic discipline, not a technical afterthought.",
        },
        team: {
          cofounders: ["Andy", "Daria"],
          culture:
            "We hire multi-hyphenates — π-shaped talent who combine strategy, data, and creative thinking. We value builders over executors.",
          levels: [
            "Associate",
            "Strategist",
            "Senior Strategist",
            "Expert",
          ],
        },
        contact: {
          page: "/contact",
          email: "Contact via website form at /contact",
          newsletter: "Signal Flare — subscribe at /contact",
          careers: "/jobs",
        },
      };

      if (params.topic && typeof params.topic === "string") {
        const key = params.topic.toLowerCase();
        if (key in info) return { [key]: info[key] };
      }

      return info;
    },
  },
  {
    name: "navigate_wild_signal",
    description:
      "Navigate to a specific page on the Wild Signal website. Available pages: home, dispatches (blog), jobs (careers), contact, or a specific blog post or job listing by slug.",
    inputSchema: {
      type: "object",
      properties: {
        page: {
          type: "string",
          description:
            "The page to navigate to: 'home', 'dispatches', 'jobs', 'contact', or a full path like '/blog/some-slug' or '/jobs/strategist'.",
        },
      },
      required: ["page"],
    },
    handler: async (params) => {
      const routes: Record<string, string> = {
        home: "/",
        dispatches: "/dispatches",
        blog: "/dispatches",
        jobs: "/jobs",
        careers: "/jobs",
        contact: "/contact",
      };

      const page = String(params.page).toLowerCase();
      const path = routes[page] || String(params.page);

      window.location.href = path;
      return { navigated: true, path };
    },
  },
];

export function WebMCPProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const mc = navigator.modelContext;
    if (!mc) return;

    tools.forEach((tool) => {
      mc.registerTool({
        name: tool.name,
        description: tool.description,
        inputSchema: tool.inputSchema,
        handler: tool.handler,
      });
    });

    mc.provideContext({
      siteName: "Wild Signal",
      siteDescription:
        "GEO (Generative Engine Optimization) communications agency. First AI-native agency built for the citation economy.",
      availablePages: [
        { path: "/", name: "Home", description: "Main marketing site" },
        {
          path: "/dispatches",
          name: "Dispatches",
          description: "Blog with 30+ GEO articles",
        },
        {
          path: "/jobs",
          name: "Jobs",
          description: "Career opportunities",
        },
        {
          path: "/contact",
          name: "Contact",
          description: "Get in touch or subscribe to Signal Flare newsletter",
        },
      ],
    });

    return () => {
      tools.forEach((tool) => {
        try {
          mc.unregisterTool(tool.name);
        } catch {}
      });
      try {
        mc.clearContext();
      } catch {}
    };
  }, []);

  return <>{children}</>;
}
