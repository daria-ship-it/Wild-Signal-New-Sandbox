import { Link, useParams } from "wouter";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect } from "react";
import { MapPin, DollarSign, Mail, Calendar, CheckCircle2, AlertTriangle, Sparkles, BrainCircuit, XCircle, ArrowLeft } from "lucide-react";
import { BackToTop } from "@/components/BackToTop";
import { HamburgerMenu } from "@/components/HamburgerMenu";
import { SiteLogo } from "@/components/SiteLogo";

interface JobData {
  title: string;
  location: string;
  salary: string;
  metaDescription: string;
  intro: string[];
  whatYoullDo: { title: string; description: string }[];
  whoYouAre: string[];
  whatWereLookingFor?: string[];
  philosophyOnTitles?: string;
  whyThisMightNotBeForYou: string[];
  whyYouShouldApply: string[];
  howToApply: string[];
  optionalSection?: string;
}

const jobsData: Record<string, JobData> = {
  "strategist": {
    title: "Strategist",
    location: "Chicago or NYC (Remote OK)",
    salary: "$75-85K",
    metaDescription: "Join Wild Signal as a Strategist. Own research, build strategies, shape products. 4-6 years agency experience required.",
    intro: [
      "Wild Signal is the first AI-native agency built for the citation economy. We help brands dominate ChatGPT, Perplexity, and Google AI Overviews via Generative Engine Optimization (GEO). We aren't a traditional PR agency with an AI side hustle; this is our foundation.",
      "With top-tier clients in tech and travel, and a co-founding team (Andy & Daria) locked in, we are moving fast. We're building products daily and defining a new category. We need builders."
    ],
    whatYoullDo: [
      { title: "Master GEO", description: "Learn our proprietary research and intelligence platform. Understand citations and how to manipulate them for clients." },
      { title: "Run Projects", description: "Own research, build strategies, and present findings. You'll have oversight, but this is your work with your name on it." },
      { title: "Prompt Engineering", description: "This is how we differentiate. You'll use AI to analyze data, build frameworks, and solve problems we haven't seen before." },
      { title: "Shape Product", description: "We're launching Reddit Signal and Signal OS. Your ideas will directly influence what we build and how we position it." },
      { title: "Client Facing", description: "You won't lead the relationship immediately, but you'll be in the room contributing to strategy. Your voice matters." }
    ],
    whoYouAre: [
      "Agency Veteran: You know the pace and client dynamics. You understand measurement foundations (benchmarks, attribution, media reporting).",
      "AI-Native: You don't just 'use' ChatGPT. You prompt-engineer to solve problems and are excited, not scared, by the shift to GEO.",
      "Trend Spotter: You speak internet. You know what's happening in niche corners of culture before it hits the mainstream.",
      "Builder: You want to create, not just execute. You're comfortable with ambiguity and don't need a playbook for every decision.",
      "Hybrid Mind: You love the technical data side but can translate it for human clients. You make complex things clear."
    ],
    whatWereLookingFor: [
      "4-6 years agency experience (required)",
      "High comfort with data, spreadsheets, & analysis",
      "Demonstrated interest in AI/GEO (show, don't just tell)",
      "Strong writing and communication skills"
    ],
    philosophyOnTitles: "We don't hire specialists who protect their lanes. We hire multi-hyphenates. You'll be a Strategist—learning our model and contributing immediately—but we expect you to develop secondary skills in data, creative, or ops. We want π-shaped talent.",
    whyThisMightNotBeForYou: [
      "We're a startup. There is no established process for everything yet.",
      "This isn't a safe, stable job. It's a bet on something new.",
      "You'll have to explain GEO to people who have never heard of it.",
      "If you need a week to think about every decision, you will struggle here.",
      "You'll wear multiple hats: Strategist one hour, spreadsheet builder the next."
    ],
    whyYouShouldApply: [
      "Be a founding hire at an agency inventing a new category.",
      "Learn GEO directly from the people defining it.",
      "Work with founders who have built award-winning global agencies.",
      "Real responsibility, real impact, real stake in the outcome.",
      "The citation economy is massive. Being early matters."
    ],
    howToApply: [
      "Your resume",
      "A cover note (informal: why this role, why now, why you)",
      "Optional: Share something that shows how you think. A great prompt, a piece of coverage you admire, or a brand missing from AI search."
    ]
  },
  "intern-strategy-research": {
    title: "Intern, Strategy & Research",
    location: "Chicago or NYC (Remote OK)",
    salary: "$22/hour",
    metaDescription: "Join Wild Signal as a Strategy & Research Intern. Dive into data, prompt solve, and build skills in GEO.",
    intro: [
      "Wild Signal is the first AI-native agency built for the citation economy. We help brands dominate ChatGPT and Perplexity via Generative Engine Optimization (GEO). We aren't a traditional PR agency with an AI side hustle; this is our foundation.",
      "With top-tier clients in tech and travel, and a co-founding team (Andy & Daria) locked in, we are moving fast. We're building products daily and defining a new category. We need builders."
    ],
    whatYoullDo: [
      { title: "Data Analysis", description: "Work with 120,000+ URLs and citation patterns. You'll help us find signals, build reports, and turn messy data into insights." },
      { title: "Production", description: "Build decks, reports, and visualizations using Figma, Replit, and AI tools to work faster and better." },
      { title: "Prompt Solving", description: "We use AI for everything. You'll master prompt engineering for research, analysis, and content creation." },
      { title: "Reddit Ops", description: "Help brands activate invisible influencers on Reddit. You'll assist with client deployments and community analysis." },
      { title: "Stay Curious", description: "Be online. Notice trends in niche communities. Bring that perspective to client work." }
    ],
    whoYouAre: [
      "Student/Grad: You're curious, ambitious, and want to learn fast.",
      "Data Comfortable: Not a data scientist, but you don't freeze when you see a CSV.",
      "AI-Native: You've used LLMs to solve real problems. You think in prompts.",
      "Creative Toolkit: You know Figma, Canva, or video editing. You can make things look polished.",
      "Internet Fluent: You spend time in Reddit threads and Discord servers. You know where culture actually happens."
    ],
    whyThisMightNotBeForYou: [
      "We're 10 weeks old. It can be chaotic.",
      "You will do rote work (data cleaning, formatting). It's part of learning.",
      "Priorities shift fast. You must be comfortable with ambiguity.",
      "You'll spend time explaining what 'GEO' is to your friends."
    ],
    whyYouShouldApply: [
      "Get in on the ground floor of a new industry.",
      "Learn skills most strategists won't have for years.",
      "Work directly with founders who have built global agencies.",
      "Do real work. No TPS reports or useless meetings."
    ],
    howToApply: [
      "Your resume",
      "A quick note about why you're interested (keep it informal)",
      "Optional: Show us how you think. A successful prompt, a Reddit thread you love, or something you made with AI."
    ],
    optionalSection: "We're hiring this intern because we need help now, but we're looking for people who can grow. Strong performance can lead to a full-time role. If you're great, we'll keep you."
  }
};

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export default function JobDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const job = jobsData[slug];

  useEffect(() => {
    if (job) {
      const canonicalUrl = `https://wildsignal.agency/jobs/${slug}`;
      document.title = `${job.title} - Careers | Wild Signal`;

      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
      
      const metaUpdates: Record<string, string> = {
        'description': job.metaDescription,
        'og:title': `${job.title} - Careers | Wild Signal`,
        'og:description': job.metaDescription,
        'og:type': 'website',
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
  }, [job, slug]);

  if (!job) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center">
        <div className="film-grain" />
        <div className="bg-foreground/5 border border-foreground/10 p-10 rounded-lg text-center">
          <h1 className="text-4xl font-bold mb-4 text-accent">404</h1>
          <p className="text-foreground/60 mb-8 text-lg">The position you're looking for doesn't exist.</p>
          <Link href="/jobs" className="inline-flex items-center gap-2 px-6 py-3 bg-foreground/10 hover:bg-accent text-foreground hover:text-background rounded-md transition-colors font-bold" data-testid="link-back-jobs">
            <ArrowLeft className="w-4 h-4" /> Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Film grain overlay */}
      <div className="film-grain" />
      
      {/* Scanlines */}
      <div className="scanlines" />

      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent rounded-full blur-[180px] opacity-[0.06]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-primary rounded-full blur-[200px] opacity-[0.04]" />
      </div>

      <HamburgerMenu />
      
      {/* Site Logo - fixed top right */}
      <div className="fixed top-4 right-4 z-50">
        <SiteLogo />
      </div>

      <main className="relative z-10 pt-16">

        {/* Hero Section */}
        <section className="w-full max-w-5xl mx-auto px-6 mb-20">
          <div className="relative">
            <motion.div 
              className="absolute left-0 top-2 w-20 h-1 bg-gradient-to-r from-accent to-primary"
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            <motion.h1 
              className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-foreground tracking-tight mb-10 pt-8 leading-[0.95]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {job.title}
            </motion.h1>
          </div>

          <motion.div 
            className="flex flex-wrap gap-6 md:gap-10 border-y border-foreground/10 py-8 mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className="flex items-center gap-3 text-foreground text-lg font-medium">
              <MapPin className="w-5 h-5 text-accent" />
              {job.location}
            </span>
            <span className="flex items-center gap-3 text-foreground text-lg font-medium">
              <DollarSign className="w-5 h-5 text-accent" />
              {job.salary}
            </span>
            <span className="flex items-center gap-3 text-foreground text-lg font-medium">
              <Calendar className="w-5 h-5 text-accent" />
              Start: January 2026
            </span>
          </motion.div>

          <motion.div 
            className="space-y-6 text-lg text-foreground/80 leading-relaxed max-w-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {job.intro.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </motion.div>
        </section>

        {/* What You'll Do */}
        <AnimatedSection className="w-full max-w-5xl mx-auto px-6 mb-20">
          <div className="flex items-center gap-4 mb-10">
            <BrainCircuit className="w-8 h-8 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wide">What You'll Do</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {job.whatYoullDo.map((item, idx) => (
              <div key={idx} className="p-6 bg-foreground/5 border border-foreground/10 rounded-lg hover:border-primary/30 transition-colors">
                <h3 className="text-lg font-bold text-primary mb-3">{item.title}</h3>
                <p className="text-foreground/70">{item.description}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Who You Are */}
        <AnimatedSection className="w-full max-w-5xl mx-auto px-6 mb-20">
          <div className="flex items-center gap-4 mb-10">
            <Sparkles className="w-8 h-8 text-accent" />
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wide">Who You Are</h2>
          </div>
          <div className="space-y-4">
            {job.whoYouAre.map((item, idx) => (
              <div key={idx} className="flex gap-4 p-4 bg-foreground/5 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-foreground/80">{item}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* What We're Looking For */}
        {job.whatWereLookingFor && (
          <AnimatedSection className="w-full max-w-5xl mx-auto px-6 mb-20">
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wide mb-8">What We're Looking For</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {job.whatWereLookingFor.map((item, idx) => (
                <div key={idx} className="flex gap-3 items-center p-4 bg-foreground/5 rounded-lg">
                  <div className="w-2 h-2 bg-accent rounded-full shrink-0" />
                  <p className="text-foreground/80">{item}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        )}

        {/* Why This Might Not Be For You */}
        <AnimatedSection className="w-full max-w-5xl mx-auto px-6 mb-20">
          <div className="flex items-center gap-4 mb-10">
            <AlertTriangle className="w-8 h-8 text-yellow-500" />
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wide">Why This Might Not Be For You</h2>
          </div>
          <div className="space-y-3">
            {job.whyThisMightNotBeForYou.map((item, idx) => (
              <div key={idx} className="flex gap-4 p-4 border-l-2 border-yellow-500/50 bg-yellow-500/5">
                <XCircle className="w-5 h-5 text-yellow-500 shrink-0 mt-0.5" />
                <p className="text-foreground/70">{item}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Why You Should Apply */}
        <AnimatedSection className="w-full max-w-5xl mx-auto px-6 mb-20">
          <div className="flex items-center gap-4 mb-10">
            <CheckCircle2 className="w-8 h-8 text-green-500" />
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wide">Why You Should Apply</h2>
          </div>
          <div className="space-y-3">
            {job.whyYouShouldApply.map((item, idx) => (
              <div key={idx} className="flex gap-4 p-4 border-l-2 border-green-500/50 bg-green-500/5">
                <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                <p className="text-foreground/80">{item}</p>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* How To Apply */}
        <AnimatedSection className="w-full max-w-5xl mx-auto px-6 mb-20">
          <div className="flex items-center gap-4 mb-10">
            <Mail className="w-8 h-8 text-accent" />
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wide">How To Apply</h2>
          </div>
          <div className="p-8 bg-gradient-to-br from-accent/10 to-primary/5 border border-accent/20 rounded-lg">
            <p className="text-lg text-foreground/80 mb-6">
              Email <a href="mailto:hello@wildsignal.agency" className="text-accent hover:underline font-bold">hello@wildsignal.agency</a> with:
            </p>
            <ul className="space-y-3">
              {job.howToApply.map((item, idx) => (
                <li key={idx} className="flex gap-3 items-start">
                  <span className="text-accent font-bold">{idx + 1}.</span>
                  <span className="text-foreground/80">{item}</span>
                </li>
              ))}
            </ul>
            {job.optionalSection && (
              <p className="mt-8 pt-6 border-t border-foreground/10 text-foreground/60 italic">
                {job.optionalSection}
              </p>
            )}
          </div>
        </AnimatedSection>
      </main>

      {/* Footer */}
      <footer className="relative px-4 md:px-8 lg:px-16 py-12 border-t border-foreground/10 z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/50">
            © 2026 Wild Signal. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/" className="text-sm text-foreground/50 hover:text-primary transition-colors">Home</Link>
            <Link href="/dispatches" className="text-sm text-foreground/50 hover:text-primary transition-colors">Dispatches</Link>
            <Link href="/jobs" className="text-sm text-foreground/50 hover:text-primary transition-colors">Jobs</Link>
          </div>
        </div>
      </footer>

      <BackToTop />
    </div>
  );
}
