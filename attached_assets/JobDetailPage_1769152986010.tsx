import { Helmet } from "react-helmet-async";
import { Link, useParams } from "wouter";
import { NavigationSection } from "./sections/NavigationSection";
import { FooterSection } from "./sections/FooterSection";
import { useRef } from "react";
import { ArrowLeft, MapPin, DollarSign, Mail, Calendar, CheckCircle2, AlertTriangle, Sparkles, BrainCircuit, XCircle } from "lucide-react";
import { motion, useInView } from "framer-motion";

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

const AnimatedSection = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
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
};

export const JobDetailPage = (): JSX.Element => {
  const params = useParams();
  const slug = params.slug as string;
  const job = jobsData[slug];

  if (!job) {
    return (
      <div className="flex flex-col w-full min-h-screen bg-[#010616] text-white font-sans">
        <NavigationSection />
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="bg-white/5 border border-white/10 p-10 rounded-2xl text-center backdrop-blur-sm">
            <h1 className="text-4xl font-bold mb-4 text-[#fd6a4c]">404</h1>
            <p className="text-[#c7c9d1] mb-8 text-lg">The position you're looking for doesn't exist.</p>
            <Link href="/jobs" className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-[#fd6a4c] rounded-lg transition-colors font-bold">
              <ArrowLeft className="w-4 h-4" /> Back to Jobs
            </Link>
          </div>
        </div>
        <FooterSection />
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#010616] text-white relative font-sans selection:bg-[#fd6a4c] selection:text-white">
      <Helmet>
        <title>{job.title} | Wild Signal</title>
        <meta name="description" content={job.metaDescription} />
        <link rel="canonical" href={`https://www.wildsignal.agency/jobs/${slug}`} />
      </Helmet>
      <NavigationSection />
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#fd6a4c] rounded-full blur-[180px] opacity-[0.1]" />
        <div className="absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] bg-[#80dee5] rounded-full blur-[200px] opacity-[0.08]" />
      </div>
      <main className="relative z-10 flex-1">
        {/* Navigation Breadcrumb */}
        <div className="w-full max-w-5xl mx-auto px-6 pt-32 pb-8">
          <Link href="/jobs" className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm font-medium tracking-wide group" data-testid="link-back-to-jobs">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            BACK TO ALL POSITIONS
          </Link>
        </div>

        {/* Hero Section */}
        <section className="w-full max-w-5xl mx-auto px-6 mb-20">
          <div className="relative">
            {/* Decorative line */}
            <motion.div 
              className="absolute left-0 top-2 w-20 h-1 bg-gradient-to-r from-[#fd6a4c] to-[#80dee5]"
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            <motion.h1 
              className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tighter mb-10 pt-8 leading-[0.9]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {job.title}
            </motion.h1>
          </div>

          <motion.div 
            className="flex flex-wrap gap-6 md:gap-10 border-y border-white/10 py-8 mb-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className="flex items-center gap-3 text-white text-lg font-medium">
              <MapPin className="w-5 h-5 text-[#fd6a4c]" />
              {job.location}
            </span>
            <span className="flex items-center gap-3 text-white text-lg font-medium">
              <DollarSign className="w-5 h-5 text-[#fd6a4c]" />
              {job.salary}
            </span>
            <span className="flex items-center gap-3 text-white text-lg font-medium">
              <Calendar className="w-5 h-5 text-[#fd6a4c]" />
              Start: January 2026
            </span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div 
              className="md:col-span-2 space-y-6 text-xl text-[#d9e1f9] font-light leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {job.intro.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </motion.div>
            <motion.div 
              className="flex items-start md:justify-end"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <button
                onClick={() => document.getElementById('apply-section')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-8 py-5 bg-[#fd6a4c] text-white font-bold text-lg rounded-xl hover:bg-[#e55a3c] transition-all hover:scale-[1.02] shadow-[0_0_30px_-5px_rgba(253,106,76,0.4)]"
                data-testid="button-apply-top"
              >
                Apply Now <ArrowLeft className="w-5 h-5 rotate-[-135deg]" />
              </button>
            </motion.div>
          </div>
        </section>

        {/* The "Bento" Grid */}
        <section className="w-full bg-white/[0.02] border-y border-white/5 py-24 px-6">
          <div className="max-w-5xl mx-auto">
            <AnimatedSection>
              <div className="flex items-center gap-4 mb-12">
                <div className="p-3 bg-[#80dee5]/10 rounded-lg">
                  <BrainCircuit className="w-6 h-6 text-[#80dee5]" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">The Work</h2>
              </div>
            </AnimatedSection>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {job.whatYoullDo.map((item, idx) => (
                <motion.div 
                  key={idx} 
                  className={`p-8 rounded-2xl bg-[#0a0f20] border border-white/10 hover:border-[#80dee5]/40 transition-all duration-300 group ${idx === 0 ? 'md:col-span-2' : ''}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <h3 className="font-bold text-xl text-white mb-3 group-hover:text-[#80dee5] transition-colors">{item.title}</h3>
                  <p className="text-[#c7c9d1] leading-relaxed text-lg">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <div className="w-full max-w-5xl mx-auto px-6 py-24 space-y-24">
            
          {/* Persona Section - Visualized */}
          <section className="lg:grid lg:grid-cols-[280px,1fr] lg:gap-12">
            <aside className="lg:sticky lg:top-32 h-fit mb-8 lg:mb-0">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <div className="flex items-center gap-4 mb-6">
                  <motion.div 
                    className="p-3 bg-[#fd6a4c]/10 rounded-lg"
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
                  >
                    <Sparkles className="w-6 h-6 text-[#fd6a4c]" />
                  </motion.div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">The Fit</h2>
                </div>
                <p className="text-gray-400">We don't care about where you went to school. We care about how you think.</p>
              </motion.div>
            </aside>

            <div className="space-y-6">
              {job.whoYouAre.map((para, idx) => {
                const colonIndex = para.indexOf(':');
                const hasLabel = colonIndex > 0 && colonIndex < 30;
                return (
                  <motion.div 
                    key={idx} 
                    className="flex gap-5 p-6 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                  >
                    <motion.span 
                      className="shrink-0 w-2 h-2 rounded-full bg-[#fd6a4c] mt-3"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.08 + 0.2 }}
                    />
                    <p className="text-lg text-[#c7c9d1] leading-relaxed">
                      {hasLabel ? (
                        <>
                          <span className="block text-white font-bold text-xl mb-1">{para.substring(0, colonIndex)}</span>
                          {para.substring(colonIndex + 1)}
                        </>
                      ) : para}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </section>

          {/* Philosophy Section - Editorial Style */}
          {job.philosophyOnTitles && (
            <AnimatedSection>
              <section className="relative py-12">
                <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-[#fd6a4c] to-transparent opacity-50" />
                <div className="pl-8 md:pl-12">
                  <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-8">
                    "We don't hire specialists who protect their lanes. We hire <span className="text-[#fd6a4c] border-b-2 border-[#fd6a4c]">multi-hyphenates</span>."
                  </h2>
                  <p className="text-xl text-[#80dee5] font-light italic opacity-80 max-w-2xl">
                    — Our Philosophy on Titles
                  </p>
                </div>
              </section>
            </AnimatedSection>
          )}
          
          {/* Requirements (if exists) */}
          {job.whatWereLookingFor && (
            <AnimatedSection>
              <section className="p-8 md:p-12 rounded-3xl bg-[#0d1221] border border-white/10">
                <h2 className="font-bold text-xl text-gray-400 mb-8 uppercase tracking-widest">Hard Requirements</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {job.whatWereLookingFor.map((item, idx) => (
                    <motion.div 
                      key={idx} 
                      className="flex items-center gap-3 text-lg text-white font-medium p-3 bg-white/5 rounded-lg"
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 200, damping: 15, delay: idx * 0.1 + 0.1 }}
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#80dee5] shrink-0" />
                      </motion.div>
                      {item}
                    </motion.div>
                  ))}
                </div>
              </section>
            </AnimatedSection>
          )}

          {/* Reality Check (Anti-Sell) */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection>
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    initial={{ rotate: 0 }}
                    whileInView={{ rotate: [0, -10, 10, -10, 0] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <AlertTriangle className="w-8 h-8 text-[#fd6a4c]" />
                  </motion.div>
                  <h2 className="font-bold text-3xl text-white">Reality Check</h2>
                </div>
                <p className="text-gray-400 text-lg mb-8">
                  We value transparency over politeness. Most agencies hide the messy parts. We highlight them so you can opt-out now if this isn't for you.
                </p>
              </div>
            </AnimatedSection>
            
            <div className="space-y-4">
              {job.whyThisMightNotBeForYou.map((item, idx) => (
                <motion.div 
                  key={idx} 
                  className="flex items-start gap-4 p-4 rounded-lg bg-[#fd6a4c]/5 border-l-2 border-[#fd6a4c]"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.1 + 0.15 }}
                  >
                    <XCircle className="w-5 h-5 text-[#fd6a4c] shrink-0 mt-0.5" />
                  </motion.div>
                  <p className="text-[#ffcdc2]">{item}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Application Card */}
          <AnimatedSection>
            <section id="apply-section" className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-[#1a1f35] to-[#010616] border border-white/10 p-10 md:p-20 text-center">
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#fd6a4c] to-transparent shadow-[0_0_40px_rgba(253,106,76,0.5)]" />
              
              <div className="relative z-10">
                <motion.h2 
                  className="text-4xl md:text-6xl font-bold text-white mb-12 tracking-tighter"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  Ready to build?
                </motion.h2>
                
                <motion.div 
                  className="max-w-2xl mx-auto bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 mb-10 text-left text-[18px] pl-[40px] pr-[40px] pt-[40px] pb-[40px]"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <p className="text-white font-bold mb-4">Email <a href="mailto:jobs@wildsignal.agency" className="text-[#fd6a4c] hover:underline">jobs@wildsignal.agency</a> with:</p>
                  <ul className="space-y-4">
                    {job.howToApply.map((item, idx) => (
                      <motion.li 
                        key={idx} 
                        className="flex items-start gap-3 text-gray-300"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.4 + idx * 0.1 }}
                      >
                        <motion.span 
                          className="flex items-center justify-center w-6 h-6 rounded-full bg-white/10 text-xs font-bold shrink-0"
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.5 + idx * 0.1 }}
                        >
                          {idx + 1}
                        </motion.span>
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                <motion.a
                  href="mailto:jobs@wildsignal.agency"
                  className="inline-flex items-center gap-3 px-12 py-6 bg-[#fd6a4c] text-white font-bold text-xl rounded-2xl hover:bg-[#ff7b61] transition-all hover:scale-105 shadow-[0_10px_40px_-10px_rgba(253,106,76,0.5)]"
                  data-testid="button-apply-bottom"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Mail className="w-6 h-6" />
                  Send Application
                </motion.a>
                
                <motion.p 
                  className="text-[16px] text-gray-400 max-w-2xl mx-auto mt-8"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.7 }}
                >
                  We're reviewing applications on a rolling basis for a January 2026 start. 
                </motion.p>
              </div>
            </section>
          </AnimatedSection>

        </div>
      </main>
      <FooterSection />
    </div>
  );
};

export default JobDetailPage;
