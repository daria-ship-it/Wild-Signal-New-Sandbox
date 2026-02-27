import { useEffect } from "react";

interface JsonLdProps {
  schema: Record<string, any> | Record<string, any>[];
}

const STATIC_SCHEMA_IDS = new Set([
  "https://wildsignal.agency/#organization",
  "https://wildsignal.agency/#wayfinder",
  "https://wildsignal.agency/#signal-os",
]);

export function JsonLd({ schema }: JsonLdProps) {
  useEffect(() => {
    const schemas = Array.isArray(schema) ? schema : [schema];
    const filtered = schemas.filter(s => !STATIC_SCHEMA_IDS.has(s["@id"]));
    if (filtered.length === 0) return;

    const scripts: HTMLScriptElement[] = [];
    for (const s of filtered) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(s);
      script.setAttribute("data-jsonld", "dynamic");
      document.head.appendChild(script);
      scripts.push(script);
    }

    return () => {
      scripts.forEach(s => s.remove());
    };
  }, [JSON.stringify(schema)]);

  return null;
}

export const ORGANIZATION_SCHEMA = {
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
      sameAs: [
        "https://www.linkedin.com/in/andypray/",
        "https://x.com/andypray"
      ]
    },
    {
      "@type": "Person",
      "@id": "https://wildsignal.agency/#daria-dubois",
      name: "Daria Dubois",
      jobTitle: "Strategy & Intelligence",
      worksFor: { "@id": "https://wildsignal.agency/#organization" },
      description: "Former innovation leader at Weber Shandwick. Brings deep expertise in data systems, AI logic, and strategic intelligence.",
      sameAs: [
        "https://www.linkedin.com/in/dariadubois/"
      ]
    }
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "New York",
    addressRegion: "NY",
    addressCountry: "US"
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    url: "https://wildsignal.agency/contact"
  },
  sameAs: [
    "https://www.linkedin.com/company/wildsignal/",
    "https://x.com/wildsignalagency"
  ],
  knowsAbout: [
    "Generative Engine Optimization",
    "GEO",
    "AI Search",
    "Citation Economy",
    "LLM Optimization",
    "AI Brand Authority",
    "Modern Communications"
  ]
};

export const WAYFINDER_SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://wildsignal.agency/#wayfinder",
  name: "Wayfinder",
  provider: { "@id": "https://wildsignal.agency/#organization" },
  description: "A GEO diagnostic that becomes the brief. Wayfinder reverse-engineers the authority landscape to deliver a strategic roadmap with gap identification, authority mapping, narrative fit, and action plans.",
  serviceType: "GEO Intelligence Diagnostic",
  areaServed: "Worldwide",
  url: "https://wildsignal.agency/#wayfinder"
};

export const SIGNAL_OS_SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://wildsignal.agency/#signal-os",
  name: "Signal OS",
  provider: { "@id": "https://wildsignal.agency/#organization" },
  description: "A modern communications operating system built from the bottom up. Total field vision across channels, outcome-based reporting instead of vanity metrics, and purpose-built for the citation economy. Launching Spring 2026.",
  serviceType: "Communications Operating System",
  areaServed: "Worldwide",
  url: "https://wildsignal.agency/#signal-os"
};

export function buildArticleSchema(post: {
  title: string;
  slug: string;
  excerpt: string;
  publishedAt: string;
  author: string;
  category: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    url: `https://wildsignal.agency/blog/${post.slug}`,
    author: {
      "@type": "Person",
      name: post.author,
      url: "https://wildsignal.agency"
    },
    publisher: { "@id": "https://wildsignal.agency/#organization" },
    mainEntityOfPage: `https://wildsignal.agency/blog/${post.slug}`,
    articleSection: post.category,
    inLanguage: "en-US"
  };
}

export function buildFaqSchema(questions: { question: string; answer: string }[]) {
  if (questions.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(q => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer
      }
    }))
  };
}

export function extractFaqsFromHtml(html: string): { question: string; answer: string }[] {
  const faqs: { question: string; answer: string }[] = [];
  const regex = /<h[23][^>]*>(.*?\?)<\/h[23]>([\s\S]*?)(?=<h[23]|$)/gi;
  let match;

  while ((match = regex.exec(html)) !== null) {
    const question = match[1].replace(/<[^>]*>/g, '').trim();
    const answerHtml = match[2].trim();
    const answer = answerHtml
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .substring(0, 500);

    if (question && answer) {
      faqs.push({ question, answer });
    }
  }

  return faqs;
}
