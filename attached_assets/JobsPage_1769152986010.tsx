import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { NavigationSection } from "./sections/NavigationSection";
import { FooterSection } from "./sections/FooterSection";
import { ArrowRight, MapPin, DollarSign, Sparkles, Layers, ChevronDown } from "lucide-react";

export const JobsPage = (): JSX.Element => {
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
      salary: "22/hour",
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

  const scrollToRoles = () => {
    document.getElementById('open-roles')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#010616] text-white relative overflow-hidden font-sans selection:bg-[#fd6a4c] selection:text-white">
      <Helmet>
        <title>Careers | Wild Signal</title>
        <meta name="description" content="Join Wild Signal. AI-Native Agency Careers." />
        <link rel="canonical" href="https://www.wildsignal.agency/jobs" />
      </Helmet>
      <NavigationSection />
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-[#fd6a4c] rounded-full blur-[180px] opacity-[0.15]" />
        <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-[#80dee5] rounded-full blur-[200px] opacity-[0.1]" />
      </div>
      <main className="relative z-10">
        {/* Condensed Hero */}
        <section className="relative w-full px-6 md:px-12 lg:px-24 pt-40 pb-20">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-6xl md:text-8xl lg:text-[110px] leading-[0.9] font-bold tracking-tighter uppercase mb-4">
              This is{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fd6a4c] via-[#ff9d7f] to-[#80dee5] opacity-90">
                different.
              </span>
            </h1>
            <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#80dee5] uppercase tracking-[-1px] mb-8">
              Has to be.
            </p>
            
            <div className="flex flex-col md:flex-row md:items-end gap-8 justify-between w-full">
              <p className="text-xl md:text-2xl text-[#d9e1f9] font-light max-w-xl leading-relaxed">
                Old agencies have layers. We burned them down. <br/>
                No vanity titles. No lanes. Just <span className="text-white font-semibold">Creative</span> and <span className="text-white font-semibold">Connections</span> strategists solving problems.
              </p>
              
              <button
                onClick={scrollToRoles}
                className="group inline-flex items-center gap-3 bg-gradient-to-r from-[#fd6a4c] to-[#ff8c6b] text-white font-bold px-8 py-4 rounded-md hover:shadow-[0_0_40px_rgba(253,106,76,0.5)] transition-all duration-300 hover:scale-105 flex-shrink-0 animate-[pulse-glow_2s_ease-in-out_infinite]"
                style={{
                  animation: 'pulse-glow 2s ease-in-out infinite'
                }}
                data-testid="button-view-roles"
              >
                View Roles
                <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </button>
              <style>{`
                @keyframes pulse-glow {
                  0%, 100% {
                    box-shadow: 0 0 20px rgba(253, 106, 76, 0.4);
                  }
                  50% {
                    box-shadow: 0 0 40px rgba(253, 106, 76, 0.7), 0 0 60px rgba(253, 106, 76, 0.3);
                  }
                }
              `}</style>
            </div>
          </div>
        </section>

        {/* The Methodology - Grid Layout */}
        <section className="w-full px-6 md:px-12 lg:px-24 pt-8 pb-16">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#fd6a4c] via-[#ff9d7f] to-[#80dee5]">Everyone's a Strategist.</span>{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#80dee5] via-[#ff9d7f] to-[#fd6a4c]">Everyone's a Maker.</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-12">
              
              {/* Creative Card */}
              <div className="group relative bg-[#0a0f20]/60 backdrop-blur-sm border border-white/10 hover:border-[#fd6a4c]/50 rounded-2xl p-8 transition-colors duration-500">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#fd6a4c] to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center gap-3 mb-6">
                  <Sparkles className="w-6 h-6 text-[#fd6a4c]" />
                  <h3 className="text-2xl font-bold text-white">Creative Strategist</h3>
                </div>
                <p className="text-[#d9e1f9] mb-6 min-h-[48px]">You own the visual craft. You design, concept, and build the output.</p>
                <ul className="space-y-3 text-sm md:text-base text-gray-400">
                  <li className="flex gap-3"><span className="text-[#fd6a4c]">•</span> Design, video, & brand content</li>
                  <li className="flex gap-3"><span className="text-[#fd6a4c]">•</span> End-to-end visual ownership</li>
                </ul>
              </div>

              {/* Connections Card */}
              <div className="group relative bg-[#0a0f20]/60 backdrop-blur-sm border border-white/10 hover:border-[#80dee5]/50 rounded-2xl p-8 transition-colors duration-500">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#80dee5] to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center gap-3 mb-6">
                  <Layers className="w-6 h-6 text-[#80dee5]" />
                  <h3 className="text-2xl font-bold text-white">Connections Strategist</h3>
                </div>
                <p className="text-[#d9e1f9] mb-6 min-h-[48px]">You own the operation. You manage the client, the media, and the metrics.</p>
                <ul className="space-y-3 text-sm md:text-base text-gray-400">
                  <li className="flex gap-3"><span className="text-[#80dee5]">•</span> Client & Influencer management</li>
                  <li className="flex gap-3"><span className="text-[#80dee5]">•</span> Measurement & Ops ownership</li>
                  <li className="flex gap-3"><span className="text-[#80dee5]">•</span> Earned strategy and execution (in the spring)</li>
                </ul>
              </div>
            </div>

            {/* Lead With Your Core - Center Aligned */}
            <div className="text-center pt-20 pb-10 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                <span className="block">Lead With Your Major.</span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#fd6a4c] via-[#ff9d7f] to-[#80dee5]">Support With Your Minor.</span>
              </h2>
              <p className="text-xl text-[#d9e1f9] font-light leading-relaxed">
                Creatives will lead calls. Connections will concept ideas.<br/>
                Everyone builds. Everyone helps. Everyone ships.
              </p>
            </div>
          </div>
        </section>

        {/* Expectations Section (Skills & Levels) */}
        <section className="w-full px-6 md:px-12 lg:px-24 pb-24">
          <div className="max-w-6xl mx-auto bg-white/[0.02] border border-white/5 rounded-3xl p-8 md:p-12 lg:p-16">
            
            {/* Skills Pills */}
            <div className="mb-16">
              <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wide text-white mb-8 text-center">Foundational Mandates</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {commonSkills.map((skill) => (
                  <span key={skill} className="px-4 py-3 rounded-full border border-white/10 bg-white/5 text-sm md:text-base font-medium hover:bg-white/10 hover:border-white/20 transition-colors cursor-default text-center">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Levels Grid */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-wide text-white mb-8 text-center">Four Levels. Fair Pay. Reviewed Often.</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {levels.map((item) => (
                  <div key={item.title} className="p-5 rounded-xl bg-white/5 border border-white/5 hover:border-[#80dee5]/30 transition-colors flex flex-col">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex flex-col h-[52px]">
                        <span className="text-xl font-bold text-[#80dee5]">{item.title}</span>
                        {item.subtitle && <span className="text-xl font-bold text-[#80dee5]">{item.subtitle}</span>}
                      </div>
                      <span className="text-xs font-bold text-[#fd6a4c] whitespace-nowrap ml-2">{item.years}</span>
                    </div>
                    <div className="text-sm text-gray-400 leading-snug">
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
        <section id="open-roles" className="w-full px-6 md:px-12 lg:px-24 pb-32">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center gap-4 mb-10">
              <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent flex-1" />
              <h2 className="text-3xl font-bold uppercase tracking-tight">Open Positions</h2>
              <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent flex-1" />
            </div>

            <div className="grid grid-cols-1 gap-6">
              {jobs.map((job) => (
                <div
                  key={job.slug}
                  className="group relative bg-[#0a0f20] border border-white/10 hover:border-[#fd6a4c]/50 rounded-2xl p-8 md:p-10 transition-all duration-300 hover:shadow-[0_0_30px_-10px_rgba(253,106,76,0.15)]"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                    <div className="space-y-3">
                      <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-[#fd6a4c] transition-colors">
                        {job.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 font-mono">
                        <span className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {job.location}</span>
                        <span className="w-1 h-1 bg-gray-600 rounded-full" />
                        <span className="flex items-center gap-2 text-[#80dee5]"><DollarSign className="w-4 h-4" /> {job.salary}</span>
                      </div>
                      <p className="text-gray-300 max-w-2xl pt-2">
                        {job.description}
                      </p>
                    </div>
                    
                    <Link
                      href={`/jobs/${job.slug}`}
                      className="inline-flex items-center justify-center gap-3 border border-white rounded-md px-8 py-4 text-white font-bold hover:bg-white/10 transition-all whitespace-nowrap mt-4 md:mt-0"
                      data-testid={`link-job-${job.slug}`}
                    >
                      View Role <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center py-20 max-w-3xl mx-auto">
              <p className="text-xl text-[#d9e1f9] font-light leading-relaxed mb-2">
                We get it. Wild Signal isn't for everyone. <span className="text-[#fd6a4c]">That's by design.</span>
              </p>
              <p className="text-xl text-[#d9e1f9] font-light leading-relaxed">
                But if you think it might be for you, we're here.
              </p>
            </div>
          </div>
        </section>
      </main>
      <FooterSection />
    </div>
  );
};

export default JobsPage;
