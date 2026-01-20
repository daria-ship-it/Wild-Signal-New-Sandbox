import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/WS_Dot-Sea_1768946693964.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: [0.25, 0.4, 0.25, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

function SectionNumber({ number }: { number: string }) {
  return (
    <span 
      className="text-xs font-light tracking-[0.2em] text-muted-foreground uppercase mb-8 block"
      data-testid={`section-number-${number}`}
    >
      {number}
    </span>
  );
}

function CTAButton({ children, href, variant = "primary" }: { children: React.ReactNode; href: string; variant?: "primary" | "outline" }) {
  return (
    <Button 
      asChild 
      variant={variant === "primary" ? "default" : "outline"}
      className="font-light tracking-[0.05em] group"
      data-testid={`cta-button-${children?.toString().toLowerCase().replace(/\s+/g, '-')}`}
    >
      <a href={href}>
        {children}
        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
      </a>
    </Button>
  );
}

function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center py-32 px-6" data-testid="section-hero">
      <motion.div 
        className="max-w-[1000px] mx-auto w-full"
        initial="initial"
        animate="animate"
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="mb-16">
          <img 
            src={logoImage} 
            alt="Wild Signal" 
            className="w-16 h-16 md:w-20 md:h-20"
            data-testid="logo-hero"
          />
        </motion.div>
        
        <motion.h1 
          variants={fadeInUp}
          className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] tracking-[-0.02em] mb-8"
          data-testid="hero-headline"
        >
          GEO isn't just the next SEO.<br />
          <span className="text-primary">It's the best brief a comms team has ever had.</span>
        </motion.h1>
        
        <motion.p 
          variants={fadeInUp}
          className="text-lg md:text-xl font-light leading-relaxed text-muted-foreground max-w-2xl mb-12"
          data-testid="hero-subheadline"
        >
          We don't guess what the market thinks of you.<br />
          We ask the systems that index the world.
        </motion.p>
        
        <motion.div variants={fadeInUp}>
          <CTAButton href="#mirror">See the Intelligence Layer</CTAButton>
        </motion.div>
      </motion.div>
    </section>
  );
}

function TheMirror() {
  return (
    <section id="mirror" className="py-32 px-6" data-testid="section-mirror">
      <motion.div 
        className="max-w-[1000px] mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <SectionNumber number="01 / The Mirror" />
        
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-[1.15] tracking-[-0.02em] mb-12">
          GEO is not a tactic.<br />
          <span className="text-primary">It's a mirror.</span>
        </h2>
        
        <div className="space-y-8 text-lg md:text-xl font-light leading-[1.75] text-foreground/90">
          <p>
            When an LLM answers a question about your brand, it isn't guessing. It's pulling from your earned media, your community sentiment, your historic messaging, your competitors' authority.
          </p>
          
          <p className="text-muted-foreground">
            It's the most brutal, honest, and comprehensive audit of your brand's reality that has ever existed.
          </p>
          
          <p>
            Most of the industry thinks GEO is about writing blog posts to trick an algorithm.
            <span className="text-secondary"> They're missing the point.</span>
          </p>
          
          <p>
            We use that signal as the starting line.<br />
            Not to rank — <span className="text-primary">to know.</span>
          </p>
          
          <p>
            To build the most precise creative briefs, media strategies, and community playbooks the industry has ever seen.
          </p>
          
          <p className="text-muted-foreground italic">
            It's a reverse-engineered treasure map.<br />
            Comms dorks like us — and likely you — have been dreaming about this for years.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

function TheMethod() {
  const methodItems = [
    {
      title: "For Earned:",
      content: "Which journalists and outlets are actually driving authority in your niche — not the ones on last year's list."
    },
    {
      title: "For Creative:",
      content: "Which narratives are saturated, which are missing, and where the real white space lives."
    },
    {
      title: "For Community:",
      content: "Where trust is being built (Reddit, YouTube, Substack) — and where it's being burned."
    },
    {
      title: "For Owned:",
      content: "How to leverage your inherent domain authority. If AI systems have your .com born on third base, you might as well steal home."
    }
  ];

  return (
    <section className="py-32 px-6" data-testid="section-method">
      <motion.div 
        className="max-w-[1000px] mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <SectionNumber number="02 / The Method" />
        
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-[1.15] tracking-[-0.02em] mb-8">
          Better inputs. <span className="text-primary">Better outcomes.</span>
        </h2>
        
        <div className="space-y-8 text-lg md:text-xl font-light leading-[1.75] text-foreground/90 mb-16">
          <p>
            Most agencies start with a brainstorm based on vibes.<br />
            We've been guilty of it too. <span className="text-secondary">No longer.</span>
          </p>
          
          <p>
            Now we start with thousands of answers — the world's most important focus group, tuned specifically to your next launch, your emerging crisis, your untapped strength.
          </p>
        </div>
        
        <div className="space-y-10 mb-16">
          {methodItems.map((item, index) => (
            <motion.div 
              key={index}
              className="border-l-2 border-primary/30 pl-6"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              data-testid={`method-item-${index}`}
            >
              <h3 className="text-primary font-medium text-lg mb-2">{item.title}</h3>
              <p className="text-foreground/80 font-light leading-relaxed">{item.content}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="space-y-6 text-lg md:text-xl font-light leading-[1.75] text-foreground/90">
          <p className="text-primary font-medium">We stop guessing.</p>
          
          <p className="text-muted-foreground italic">
            As one client put it: we end the PR spam.
          </p>
          
          <p>
            In an era of inefficiency, this is a fast-pass to surgical precision.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

function Wayfinder() {
  const wayfindItems = [
    {
      title: "Gap Identification:",
      content: "Why does the market trust your competitor for \"innovation\" but not you?"
    },
    {
      title: "Authority Mapping:",
      content: "Which three reporters drive 80% of the signal in your category?"
    },
    {
      title: "Narrative Fit:",
      content: "Does your creative actually answer the questions the world is asking?"
    },
    {
      title: "Action Plans:",
      content: "This isn't just data. It's years of human pattern recognition applied to rows of signal on your behalf. Built by hand. Backed by the machine."
    }
  ];

  return (
    <section className="py-32 px-6" data-testid="section-wayfinder">
      <motion.div 
        className="max-w-[1000px] mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <SectionNumber number="03 / Wayfinder" />
        
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-[1.15] tracking-[-0.02em] mb-8">
          The diagnostic that becomes <span className="text-primary">the brief.</span>
        </h2>
        
        <div className="space-y-8 text-lg md:text-xl font-light leading-[1.75] text-foreground/90 mb-16">
          <p>
            Wayfinder isn't a scorecard.<br />
            <span className="text-primary">It's a strategic roadmap.</span>
          </p>
          
          <p>
            We reverse-engineer the authority landscape to hand your team — or ours — a playbook that's impossible to ignore.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {wayfindItems.map((item, index) => (
            <motion.div 
              key={index}
              className="p-6 rounded-lg bg-card/50 border border-border/50"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              data-testid={`wayfinder-item-${index}`}
            >
              <h3 className="text-secondary font-medium text-lg mb-3">{item.title}</h3>
              <p className="text-foreground/80 font-light leading-relaxed">{item.content}</p>
            </motion.div>
          ))}
        </div>
        
        <p className="text-primary font-medium text-lg mb-8">Available now.</p>
        
        <CTAButton href="#contact">Get a Wayfinder Report</CTAButton>
      </motion.div>
    </section>
  );
}

function SignalOS() {
  const features = [
    {
      title: "Total Field Vision",
      content: "We're agnostic to channel but obsessed with outcome. A Tier-1 feature matters. So does a dominant Reddit thread, a YouTube creator partnership, or fixing your schema markup. If it builds authority, we do it."
    },
    {
      title: "The End of Vanity",
      content: "Impressions are perishable. We don't report on eyeballs. We report on impact. Metrics that prove we're moving the needle — not just moving air."
    },
    {
      title: "Purpose-Built for the Now",
      content: "This isn't a legacy agency trying to pivot. Signal OS understands the citation economy and uses it to build authority that compounds."
    }
  ];

  return (
    <section className="py-32 px-6" data-testid="section-signal-os">
      <motion.div 
        className="max-w-[1000px] mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <SectionNumber number="04 / Signal OS" />
        
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-[1.15] tracking-[-0.02em] mb-4">
          Modern comms. <span className="text-primary">Built from the bottom up.</span>
        </h2>
        
        <p className="text-secondary text-lg font-light mb-12 italic">Spring 2026</p>
        
        <p className="text-lg md:text-xl font-light leading-[1.75] text-foreground/90 mb-16">
          We kept the best parts of the industry that got us here.<br />
          We shed the parts that expired a long time ago.
        </p>
        
        <div className="space-y-12 mb-16">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              data-testid={`signal-os-feature-${index}`}
            >
              <h3 className="text-xl md:text-2xl font-serif text-primary mb-4 tracking-[-0.01em]">{feature.title}</h3>
              <p className="text-foreground/80 font-light leading-relaxed text-lg">{feature.content}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="space-y-4 text-lg md:text-xl font-light leading-[1.75] text-foreground/90">
          <p className="text-muted-foreground italic">We're building it now.</p>
          <p>If you want to be early, <span className="text-primary">we're talking.</span></p>
        </div>
      </motion.div>
    </section>
  );
}

function Who() {
  const team = [
    {
      name: "Andy Pray",
      role: "Founder",
      bio: "Previously built Praytell into a multi-award-winning agency over 12 years. When AI search began reshaping visibility, he saw the opportunity to build something purpose-built for this moment."
    },
    {
      name: "Daria Dubois",
      role: "Strategy & Intelligence",
      bio: "Former Innovation Leader at Weber Shandwick. Deep expertise in data systems — and how AI models actually retrieve and cite information. In the weeds before it was trendy."
    }
  ];

  return (
    <section className="py-32 px-6" data-testid="section-who">
      <motion.div 
        className="max-w-[1000px] mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <SectionNumber number="05 / Who" />
        
        <div className="grid md:grid-cols-2 gap-16">
          {team.map((person, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              data-testid={`team-member-${index}`}
            >
              <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-2 tracking-[-0.01em]">{person.name}</h3>
              <p className="text-primary font-light text-lg mb-6">{person.role}</p>
              <p className="text-foreground/80 font-light leading-relaxed">{person.bio}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Close() {
  return (
    <section id="contact" className="py-32 px-6" data-testid="section-close">
      <motion.div 
        className="max-w-[1000px] mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-[1.2] tracking-[-0.02em] mb-12">
          This is what clarity feels like.
        </h2>
        
        <div className="space-y-3 text-lg md:text-xl font-light text-muted-foreground mb-12">
          <p>A map instead of a mood.</p>
          <p>Signal instead of spin.</p>
          <p>Momentum you can actually measure.</p>
        </div>
        
        <p className="text-xl md:text-2xl font-light text-foreground mb-12">
          Less noise. <span className="text-primary">More signal.</span>
        </p>
        
        <CTAButton href="mailto:hello@wildsignal.co" variant="primary">Let's talk</CTAButton>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-border/30" data-testid="footer">
      <div className="max-w-[1000px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4">
          <img 
            src={logoImage} 
            alt="Wild Signal" 
            className="w-10 h-10"
            data-testid="logo-footer"
          />
          <span className="text-sm text-muted-foreground">Wild Signal &copy; 2026</span>
        </div>
        <p className="text-sm text-muted-foreground italic">Truth over tradition.</p>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary">
      <Hero />
      <TheMirror />
      <TheMethod />
      <Wayfinder />
      <SignalOS />
      <Who />
      <Close />
      <Footer />
    </div>
  );
}
