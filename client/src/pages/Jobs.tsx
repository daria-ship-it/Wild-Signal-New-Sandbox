import { Link } from "wouter";
import { motion } from "framer-motion";
import { MapPin, Sparkles, Layers } from "lucide-react";
import { BackToTop } from "@/components/BackToTop";
import { HamburgerMenu } from "@/components/HamburgerMenu";
import { SiteLogo } from "@/components/SiteLogo";
import { useEffect } from "react";
import { JsonLd, ORGANIZATION_SCHEMA } from "@/components/JsonLd";

const jobs = [
  {
    title: "Strategist",
    location: "Chicago or NYC (remote)",
    salary: "75-85K",
    slug: "strategist",
    description: "Own research, build strategies, present findings. Shape our products."
  },
  {
    title: "Intern, Strategy & Research",
    location: "Chicago or NYC (remote)",
    salary: "$22/hour",
    slug: "intern-strategy-research",
    description: "Dive into data. Make stuff. Solve problems with prompts."
  }
];

const commonSkills = [
  "Clint Comms", "Non-stop Curiosity", "AI-Native Tools", "Strategic Thinking",
  "New-Biz Energy", "GSD Mentality", "GEO Fluency", "Creative Ideation"
];

const levels = [
  { title: "Associate", subtitle: "Strategist", years: "0–2 yrs", line1: "Learning the model.", line2: "Showing promise." },
  { title: "Strategist", subtitle: "", years: "2–5 yrs", line1: "Executing independently.", line2: "Building range." },
  { title: "Senior", subtitle: "Strategist", years: "5–10 yrs", line1: "Owning relationships.", line2: "Mentoring others." },
  { title: "Expert", subtitle: "Strategist", years: "10+ yrs", line1: "Shaping the business.", line2: "Leading vision." }
];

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
  document.title = "Careers - Join Wild Signal | AI-Native Agency";
  setCanonical('https://wildsignal.agency/jobs');
  
  const metaUpdates: Record<string, string> = {
    'description': 'Wild Signal is an AI-native agency built for the citation economy. Learn about our culture, career levels, and what we look for in team members.',
    'og:title': 'Careers - Wild Signal | GEO Intelligence Agency',
    'og:description': 'An AI-native agency built for the citation economy. No open roles right now, but we love curious, rascally folks.',
    'og:type': 'website',
    'og:url': 'https://wildsignal.agency/jobs',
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

export default function JobsPage() {
  useEffect(() => {
    updateSeoTags();
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Film grain overlay */}
      <div className="film-grain" />
      
      {/* Scanlines */}
      <div className="scanlines" />

      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-accent rounded-full blur-[180px] opacity-[0.08]" />
        <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-primary rounded-full blur-[200px] opacity-[0.06]" />
      </div>

      <HamburgerMenu />
      
      {/* Site Logo - fixed top right */}
      <div className="fixed top-4 right-4 z-50">
        <SiteLogo />
      </div>

      {/* Hero */}
      <section className="relative px-4 md:px-8 lg:px-16 pt-24 md:pt-16 pb-20 z-10">
        <div className="max-w-6xl mx-auto">
          <motion.h1 
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight uppercase mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            This is{" "}
            <span className="animated-gradient-text">
              different.
            </span>
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl lg:text-3xl font-bold text-primary uppercase tracking-tight mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Has to be.
          </motion.p>
          
          <motion.div 
            className="flex flex-col md:flex-row md:items-end gap-8 justify-between w-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg md:text-xl text-foreground/70 max-w-xl leading-relaxed">
              Old agencies have layers. We burned them down. No vanity titles. No lanes. Just <span className="text-foreground font-semibold">Creative</span> and <span className="text-foreground font-semibold">Connections</span> strategists solving problems.
            </p>
            
          </motion.div>
        </div>
      </section>

      {/* The Methodology */}
      <section className="relative px-4 md:px-8 lg:px-16 pt-8 pb-16 z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-center mb-16 text-foreground/90">
            Everyone's a Strategist.<br />
            Everyone's a Maker.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8">
            {/* Creative Card - HUD Style */}
            <motion.div 
              className="group relative border border-orange-500/30 hover:border-orange-500/70 p-6 transition-all duration-500 hover:shadow-[0_0_30px_-10px_rgba(249,115,22,0.3)]"
              whileHover={{ y: -2 }}
            >
              {/* HUD Corners */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-orange-500/50 group-hover:border-orange-500 transition-colors" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-orange-500/50 group-hover:border-orange-500 transition-colors" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-orange-500/50 group-hover:border-orange-500 transition-colors" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-orange-500/50 group-hover:border-orange-500 transition-colors" />
              
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-5 h-5 text-orange-500" />
                <h3 className="text-lg font-bold text-orange-500 font-mono tracking-wider uppercase">Creative</h3>
              </div>
              <p className="text-foreground/70 mb-4 text-sm">You own the visual craft. You design, concept, and build the output.</p>
              <ul className="space-y-2 text-sm text-foreground/50 font-mono">
                <li className="flex gap-3"><span className="text-orange-500">&gt;</span> Design, video, & brand content</li>
                <li className="flex gap-3"><span className="text-orange-500">&gt;</span> End-to-end visual ownership</li>
              </ul>
            </motion.div>

            {/* Connections Card - HUD Style */}
            <motion.div 
              className="group relative border border-orange-500/30 hover:border-orange-500/70 p-6 transition-all duration-500 hover:shadow-[0_0_30px_-10px_rgba(249,115,22,0.3)]"
              whileHover={{ y: -2 }}
            >
              {/* HUD Corners */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-orange-500/50 group-hover:border-orange-500 transition-colors" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-orange-500/50 group-hover:border-orange-500 transition-colors" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-orange-500/50 group-hover:border-orange-500 transition-colors" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-orange-500/50 group-hover:border-orange-500 transition-colors" />
              
              <div className="flex items-center gap-3 mb-4">
                <Layers className="w-5 h-5 text-orange-500" />
                <h3 className="text-lg font-bold text-orange-500 font-mono tracking-wider uppercase">Connections</h3>
              </div>
              <p className="text-foreground/70 mb-4 text-sm">You own the operation. You manage the client, the media, and the metrics.</p>
              <ul className="space-y-2 text-sm text-foreground/50 font-mono">
                <li className="flex gap-3"><span className="text-orange-500">&gt;</span> Client & Influencer management</li>
                <li className="flex gap-3"><span className="text-orange-500">&gt;</span> Measurement & Ops ownership</li>
              </ul>
            </motion.div>
          </div>

          {/* Lead With Your Core */}
          <div className="text-center pt-20 pb-10 max-w-3xl mx-auto">
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-foreground/90 mb-3">
              Lead With Your Major.
            </h2>
            <p className="text-lg text-foreground/70 leading-relaxed mb-6">
              Support with your minor. Creatives will lead calls. Connections will concept ideas.
            </p>
            <p className="text-lg font-semibold leading-relaxed flex flex-wrap justify-center gap-x-2 gap-y-1">
              <span className="hover:text-orange-500 hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.6)] transition-all duration-300 cursor-default">Everyone builds.</span>
              <span className="hover:text-orange-500 hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.6)] transition-all duration-300 cursor-default">Everyone helps.</span>
              <span className="hover:text-orange-500 hover:drop-shadow-[0_0_8px_rgba(249,115,22,0.6)] transition-all duration-300 cursor-default">Everyone ships.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Expectations Section */}
      <section className="relative px-4 md:px-8 lg:px-16 pb-24 z-10">
        <div className="max-w-6xl mx-auto bg-foreground/[0.02] border border-foreground/5 rounded-xl p-8 md:p-12">
          
          {/* Skills Pills */}
          <div className="mb-16">
            <h2 className="text-xl md:text-2xl font-bold uppercase tracking-wide text-foreground mb-8 text-center">Foundational Mandates</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {commonSkills.map((skill) => (
                <span key={skill} className="px-4 py-3 rounded-full border border-foreground/10 bg-foreground/5 text-sm font-medium hover:bg-orange-500/10 hover:border-orange-500/50 hover:text-orange-500 hover:shadow-[0_0_20px_rgba(249,115,22,0.3)] transition-all duration-300 cursor-default text-center">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Levels Grid */}
          <div>
            <h2 className="text-xl md:text-2xl font-bold uppercase tracking-wide text-foreground mb-8 text-center">Four Levels. Fair Pay. Reviewed Often.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {levels.map((item) => (
                <div key={item.title} className="p-5 rounded-lg bg-foreground/5 border border-foreground/5 hover:border-orange-500/30 transition-colors flex flex-col">
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex flex-col">
                      <span className="text-lg font-bold text-primary">{item.title}</span>
                      {item.subtitle && <span className="text-lg font-bold text-primary">{item.subtitle}</span>}
                    </div>
                    <span className="text-xs font-bold text-accent whitespace-nowrap ml-2">{item.years}</span>
                  </div>
                  <div className="text-sm text-foreground/50 leading-snug">
                    <p>{item.line1}</p>
                    <p>{item.line2}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section id="open-roles" className="relative px-4 md:px-8 lg:px-16 pb-32 z-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent flex-1" />
            <h2 className="text-2xl font-bold uppercase tracking-tight">Positions</h2>
            <div className="h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent flex-1" />
          </div>

          <div className="grid grid-cols-1 gap-6" data-testid="grid-jobs">
            {jobs.map((job) => (
              <div
                key={job.slug}
                className="relative bg-foreground/5 border border-foreground/10 rounded-lg p-8 md:p-10 opacity-40"
                data-testid={`card-job-${job.slug}`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl md:text-2xl font-bold text-foreground/60" data-testid={`text-job-title-${job.slug}`}>
                        {job.title}
                      </h3>
                      <span className="text-xs font-bold uppercase tracking-wider text-foreground/40 border border-foreground/20 px-2 py-1 rounded">Filled</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-foreground/30">
                      <span className="flex items-center gap-2" data-testid={`text-job-location-${job.slug}`}><MapPin className="w-4 h-4" /> {job.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* No openings message */}
          <div className="text-center mt-12">
            <p className="text-lg text-foreground/70 leading-relaxed max-w-xl mx-auto">
              We're all set for now — but always excited to hear from curious, rascally folks.{" "}
              <Link href="/contact" className="text-orange-500 hover:text-orange-400 font-semibold transition-colors">
                Drop us a line.
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative px-4 md:px-8 lg:px-16 py-12 border-t border-foreground/10 z-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/50" data-testid="text-copyright">
            © 2026 Wild Signal. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/" className="text-sm text-foreground/50 hover:text-orange-500 transition-colors" data-testid="link-footer-home">Home</Link>
            <Link href="/dispatches" className="text-sm text-foreground/50 hover:text-orange-500 transition-colors" data-testid="link-footer-dispatches">Dispatches</Link>
          </div>
        </div>
      </footer>

      <BackToTop />
      <JsonLd schema={[ORGANIZATION_SCHEMA, {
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
      }, {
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
      }]} />
    </div>
  );
}
