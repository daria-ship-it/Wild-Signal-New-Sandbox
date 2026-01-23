import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, MapPin, DollarSign, Sparkles, Layers, ChevronDown } from "lucide-react";
import { BackToTop } from "@/components/BackToTop";
import { useEffect } from "react";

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
  "Client Comm", "Non-stop Curiosity", "AI-Native Tools", "Strategic Thinking",
  "New-Biz Energy", "GSD Mentality", "GEO Fluency", "Creative Ideation"
];

const levels = [
  { title: "Associate", subtitle: "Strategist", years: "0–2 yrs", line1: "Learning the model.", line2: "Showing promise." },
  { title: "Strategist", subtitle: "", years: "2–5 yrs", line1: "Executing independently.", line2: "Building range." },
  { title: "Senior", subtitle: "Strategist", years: "5–10 yrs", line1: "Owning relationships.", line2: "Mentoring others." },
  { title: "Expert", subtitle: "Strategist", years: "10+ yrs", line1: "Shaping the business.", line2: "Leading vision." }
];

function updateSeoTags() {
  document.title = "Careers - Join Wild Signal | AI-Native Agency";
  
  const metaUpdates: Record<string, string> = {
    'description': 'Join Wild Signal, the first AI-native agency built for the citation economy. View open positions for Strategists and Interns in Chicago, NYC, or remote.',
    'og:title': 'Careers - Join Wild Signal | AI-Native Agency',
    'og:description': 'Join the first AI-native agency built for the citation economy. We need builders.',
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

  const scrollToRoles = () => {
    document.getElementById('open-roles')?.scrollIntoView({ behavior: 'smooth' });
  };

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

      {/* Header */}
      <header className="relative px-4 md:px-8 lg:px-16 pt-8 pb-4 z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors group" data-testid="link-back-home">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to Home</span>
        </Link>
      </header>

      {/* Hero */}
      <section className="relative px-4 md:px-8 lg:px-16 pt-16 pb-20 z-10">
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
              Old agencies have layers. We burned them down.<br/>
              No vanity titles. No lanes. Just <span className="text-foreground font-semibold">Creative</span> and <span className="text-foreground font-semibold">Connections</span> strategists solving problems.
            </p>
            
            <button
              onClick={scrollToRoles}
              className="group inline-flex items-center gap-3 bg-gradient-to-r from-accent to-accent/80 text-background font-bold px-8 py-4 rounded-md hover:shadow-[0_0_40px_rgba(232,132,107,0.5)] transition-all duration-300 hover:scale-105 flex-shrink-0"
              data-testid="button-view-roles"
            >
              View Roles
              <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* The Methodology */}
      <section className="relative px-4 md:px-8 lg:px-16 py-16 z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-2xl md:text-4xl font-bold text-center mb-12">
            <span className="animated-gradient-text">Everyone's a Strategist.</span>{" "}
            <span className="text-primary">Everyone's a Maker.</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12">
            {/* Creative Card */}
            <motion.div 
              className="group relative bg-foreground/5 border border-foreground/10 hover:border-accent/50 rounded-lg p-8 transition-all duration-500"
              whileHover={{ y: -4 }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent to-transparent opacity-50 group-hover:opacity-100 transition-opacity rounded-t-lg" />
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-6 h-6 text-accent" />
                <h3 className="text-xl font-bold text-foreground">Creative Strategist</h3>
              </div>
              <p className="text-foreground/70 mb-6">You own the visual craft. You design, concept, and build the output.</p>
              <ul className="space-y-3 text-sm text-foreground/50">
                <li className="flex gap-3"><span className="text-accent">•</span> Design, video, & brand content</li>
                <li className="flex gap-3"><span className="text-accent">•</span> End-to-end visual ownership</li>
              </ul>
            </motion.div>

            {/* Connections Card */}
            <motion.div 
              className="group relative bg-foreground/5 border border-foreground/10 hover:border-primary/50 rounded-lg p-8 transition-all duration-500"
              whileHover={{ y: -4 }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent opacity-50 group-hover:opacity-100 transition-opacity rounded-t-lg" />
              <div className="flex items-center gap-3 mb-6">
                <Layers className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-bold text-foreground">Connections Strategist</h3>
              </div>
              <p className="text-foreground/70 mb-6">You own the operation. You manage the client, the media, and the metrics.</p>
              <ul className="space-y-3 text-sm text-foreground/50">
                <li className="flex gap-3"><span className="text-primary">•</span> Client & Influencer management</li>
                <li className="flex gap-3"><span className="text-primary">•</span> Measurement & Ops ownership</li>
              </ul>
            </motion.div>
          </div>

          {/* Lead With Your Core */}
          <div className="text-center pt-20 pb-10 max-w-3xl mx-auto">
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-foreground mb-6">
              <span className="block">Lead With Your Major.</span>
              <span className="block gradient-text">Support With Your Minor.</span>
            </h2>
            <p className="text-lg text-foreground/70 leading-relaxed">
              Creatives will lead calls. Connections will concept ideas.<br/>
              Everyone builds. Everyone helps. Everyone ships.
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
                <span key={skill} className="px-4 py-3 rounded-full border border-foreground/10 bg-foreground/5 text-sm font-medium hover:bg-foreground/10 hover:border-foreground/20 transition-colors cursor-default text-center">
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
                <div key={item.title} className="p-5 rounded-lg bg-foreground/5 border border-foreground/5 hover:border-primary/30 transition-colors flex flex-col">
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

      {/* Open Roles Section */}
      <section id="open-roles" className="relative px-4 md:px-8 lg:px-16 pb-32 z-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent flex-1" />
            <h2 className="text-2xl font-bold uppercase tracking-tight">Open Positions</h2>
            <div className="h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent flex-1" />
          </div>

          <div className="grid grid-cols-1 gap-6" data-testid="grid-jobs">
            {jobs.map((job) => (
              <motion.div
                key={job.slug}
                className="group relative bg-foreground/5 border border-foreground/10 hover:border-accent/50 rounded-lg p-8 md:p-10 transition-all duration-300 hover:shadow-[0_0_30px_-10px_rgba(232,132,107,0.15)]"
                whileHover={{ y: -4 }}
                data-testid={`card-job-${job.slug}`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  <div className="space-y-3">
                    <h3 className="text-xl md:text-2xl font-bold text-foreground group-hover:text-accent transition-colors" data-testid={`text-job-title-${job.slug}`}>
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-foreground/50">
                      <span className="flex items-center gap-2" data-testid={`text-job-location-${job.slug}`}><MapPin className="w-4 h-4" /> {job.location}</span>
                      <span className="w-1 h-1 bg-foreground/30 rounded-full" />
                      <span className="flex items-center gap-2 text-primary" data-testid={`text-job-salary-${job.slug}`}><DollarSign className="w-4 h-4" /> {job.salary}</span>
                    </div>
                    <p className="text-foreground/70 max-w-2xl pt-2" data-testid={`text-job-description-${job.slug}`}>
                      {job.description}
                    </p>
                  </div>
                  
                  <Link 
                    href={`/jobs/${job.slug}`}
                    className="flex items-center gap-2 text-accent hover:text-accent/80 font-bold transition-colors shrink-0"
                    data-testid={`link-job-${job.slug}`}
                  >
                    View Details
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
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
            <Link href="/" className="text-sm text-foreground/50 hover:text-primary transition-colors" data-testid="link-footer-home">Home</Link>
            <Link href="/dispatches" className="text-sm text-foreground/50 hover:text-primary transition-colors" data-testid="link-footer-dispatches">Dispatches</Link>
          </div>
        </div>
      </footer>

      <BackToTop />
    </div>
  );
}
