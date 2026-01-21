import { motion, useScroll, useTransform, useSpring, useMotionValue, useVelocity } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRef, useEffect, useState } from "react";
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

const wordReveal = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 }
};

function CompanionOrb() {
  const { scrollYProgress } = useScroll();
  const [windowHeight, setWindowHeight] = useState(0);
  const [windowWidth, setWindowWidth] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isBouncing, setIsBouncing] = useState(false);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);
  const lastSide = useRef<'left' | 'right'>('left');
  
  useEffect(() => {
    setWindowHeight(window.innerHeight);
    setWindowWidth(window.innerWidth);
    
    const handleResize = () => {
      setWindowHeight(window.innerHeight);
      setWindowWidth(window.innerWidth);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const scrollVelocity = useVelocity(scrollYProgress);
  
  useEffect(() => {
    const unsubscribe = scrollVelocity.on("change", (velocity) => {
      if (Math.abs(velocity) > 0.001) {
        setIsScrolling(true);
        if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
        scrollTimeout.current = setTimeout(() => setIsScrolling(false), 150);
      }
    });
    return () => unsubscribe();
  }, [scrollVelocity]);

  const orbSize = windowWidth < 768 ? 40 : 56;
  const margin = windowWidth < 768 ? 16 : 32;
  
  const contentWidth = Math.min(1200, windowWidth - margin * 2);
  const contentLeft = (windowWidth - contentWidth) / 2;
  const contentRight = contentLeft + contentWidth;
  
  const leftGutter = Math.max(margin, contentLeft - orbSize - 20);
  const rightGutter = Math.min(windowWidth - orbSize - margin, contentRight + 20);

  const targetY = useTransform(
    scrollYProgress,
    [0, 0.03, 0.08, 0.12, 0.18, 0.22, 0.28, 0.35, 0.42, 0.48, 0.55, 0.62, 0.70, 0.78, 0.85, 0.92, 0.97, 1],
    [
      80,
      windowHeight * 0.25,
      windowHeight * 0.45,
      windowHeight * 0.65,
      windowHeight * 0.40,
      windowHeight * 0.55,
      windowHeight * 0.70,
      windowHeight * 0.35,
      windowHeight * 0.50,
      windowHeight * 0.68,
      windowHeight * 0.42,
      windowHeight * 0.58,
      windowHeight * 0.45,
      windowHeight * 0.62,
      windowHeight * 0.48,
      windowHeight * 0.55,
      windowHeight * 0.50,
      windowHeight * 0.50
    ]
  );
  
  const targetX = useTransform(
    scrollYProgress,
    [0, 0.05, 0.10, 0.12, 0.20, 0.22, 0.32, 0.34, 0.45, 0.47, 0.58, 0.60, 0.72, 0.74, 0.88, 0.92, 1],
    [
      margin,
      margin,
      leftGutter,
      leftGutter + 15,
      leftGutter,
      rightGutter - 15,
      rightGutter,
      rightGutter - 15,
      rightGutter,
      leftGutter + 15,
      leftGutter,
      rightGutter - 15,
      rightGutter,
      leftGutter + 15,
      leftGutter,
      windowWidth / 2 - orbSize / 2,
      windowWidth / 2 - orbSize / 2
    ]
  );

  useEffect(() => {
    const unsubscribe = targetX.on("change", (value) => {
      const center = windowWidth / 2;
      const currentSide = value < center ? 'left' : 'right';
      if (currentSide !== lastSide.current) {
        lastSide.current = currentSide;
        setIsBouncing(true);
        setTimeout(() => setIsBouncing(false), 300);
      }
    });
    return () => unsubscribe();
  }, [targetX, windowWidth]);

  const springConfig = { damping: 25, stiffness: 120, mass: 0.8 };
  const x = useSpring(targetX, springConfig);
  const y = useSpring(targetY, { damping: 20, stiffness: 100, mass: 0.6 });
  
  const wobbleX = useTransform(
    scrollYProgress,
    [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
    [0, 8, -5, 10, -8, 6, -10, 8, -6, 4, 0]
  );
  const springWobbleX = useSpring(wobbleX, { damping: 15, stiffness: 200 });
  
  const wobbleY = useTransform(
    scrollYProgress,
    [0, 0.15, 0.25, 0.35, 0.45, 0.55, 0.65, 0.75, 0.85, 0.95, 1],
    [0, -6, 8, -10, 6, -8, 10, -6, 8, -4, 0]
  );
  const springWobbleY = useSpring(wobbleY, { damping: 15, stiffness: 200 });
  
  const rotation = useTransform(scrollYProgress, [0, 1], [0, 540]);
  const springRotation = useSpring(rotation, { damping: 40, stiffness: 80 });

  const baseScale = useTransform(
    scrollYProgress,
    [0, 0.95, 1],
    [1, 1, 1.15]
  );
  const bounceScale = isBouncing ? 0.85 : 1;
  const springBaseScale = useSpring(baseScale, { damping: 20, stiffness: 150 });

  const glowOpacity = isScrolling ? 0.7 : 0.35;
  const glowScale = isBouncing ? 2.2 : 1.8;
  
  const orbOpacity = useTransform(
    scrollYProgress,
    [0, 0.02, 0.95, 1],
    [0, 0.9, 0.9, 1]
  );

  if (windowHeight === 0) return null;

  return (
    <motion.div
      className="fixed pointer-events-none z-50"
      style={{
        x,
        y,
        width: orbSize,
        height: orbSize,
      }}
      data-testid="companion-orb"
    >
      <motion.div 
        style={{ x: springWobbleX, y: springWobbleY }}
        className="relative w-full h-full"
      >
        <motion.div
          className="absolute inset-0 rounded-full blur-xl"
          style={{
            background: "radial-gradient(circle, hsl(var(--primary) / 0.5) 0%, transparent 70%)",
            opacity: glowOpacity,
            scale: glowScale,
            transition: "opacity 0.2s ease, transform 0.3s ease",
          }}
        />
        <motion.div
          className="absolute inset-0 rounded-full blur-md"
          style={{
            background: "radial-gradient(circle, hsl(var(--primary) / 0.35) 0%, transparent 60%)",
            opacity: glowOpacity * 0.6,
            scale: glowScale * 1.3,
            transition: "opacity 0.2s ease, transform 0.3s ease",
          }}
        />
        <motion.img
          src={logoImage}
          alt=""
          className="w-full h-full object-contain"
          style={{
            opacity: orbOpacity,
            rotate: springRotation,
            scale: springBaseScale,
            filter: isScrolling ? "brightness(1.2)" : "brightness(1)",
          }}
          animate={{
            scale: bounceScale,
          }}
          transition={{
            scale: { type: "spring", damping: 10, stiffness: 400 }
          }}
        />
      </motion.div>
    </motion.div>
  );
}

function SectionNumber({ number }: { number: string }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <motion.span 
      ref={ref}
      style={{ y }}
      className="text-xs font-light tracking-[0.2em] text-muted-foreground uppercase mb-8 block"
      data-testid={`section-number-${number}`}
    >
      {number}
    </motion.span>
  );
}

function GradientDivider() {
  return (
    <motion.div 
      className="gradient-divider max-w-[800px] mx-auto"
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: "easeOut" }}
    />
  );
}


function AnimatedWords({ text, className }: { text: string; className?: string }) {
  const words = text.split(' ');
  return (
    <motion.span className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={wordReveal}
          className="inline-block mr-[0.25em]"
          transition={{ duration: 0.5, delay: index * 0.08 }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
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

function ManifestoBlock({ 
  children, 
  className = "",
  delay = 0
}: { 
  children: React.ReactNode; 
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ duration: 1, delay, ease: [0.25, 0.4, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Hero() {
  return (
    <section className="relative" data-testid="section-hero">
      {/* Opening - The Hook */}
      <div className="min-h-screen flex flex-col justify-center py-16 px-6 relative">
        <motion.div 
          className="max-w-[1200px] mx-auto w-full"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          {/* Logo now handled by CompanionOrb */}
          <div className="h-16 md:h-20 mb-12 md:mb-16" aria-hidden="true" />
          
          <h1 className="font-serif" data-testid="hero-headline">
            <motion.span 
              className="block text-4xl md:text-6xl lg:text-7xl xl:text-8xl tracking-[-0.03em] leading-[0.95]"
              initial={{ opacity: 0, y: 80, skewY: 2 }}
              animate={{ opacity: 1, y: 0, skewY: 0 }}
              transition={{ duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
            >
              Our industry doesn't need
            </motion.span>
            <motion.span 
              className="block text-4xl md:text-6xl lg:text-7xl xl:text-8xl tracking-[-0.03em] leading-[0.95]"
              initial={{ opacity: 0, y: 80, skewY: 2 }}
              animate={{ opacity: 1, y: 0, skewY: 0 }}
              transition={{ duration: 1.2, delay: 0.15, ease: [0.25, 0.4, 0.25, 1] }}
            >
              another rebrand.
            </motion.span>
            <motion.span 
              className="block text-4xl md:text-6xl lg:text-7xl xl:text-8xl tracking-[-0.03em] leading-[0.95] animated-gradient-text mt-4"
              initial={{ opacity: 0, y: 80, skewY: 2 }}
              animate={{ opacity: 1, y: 0, skewY: 0 }}
              transition={{ duration: 1.2, delay: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
            >
              It needs a correction.
            </motion.span>
          </h1>
        </motion.div>
        
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <motion.div 
            className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          >
            <motion.div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
          </motion.div>
        </motion.div>
      </div>

      {/* The Critique */}
      <div className="min-h-[70vh] flex items-center py-24 md:py-32 px-6">
        <div className="max-w-[1000px] mx-auto w-full">
          <ManifestoBlock>
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-[1.6] text-muted-foreground">
              While much of the industry gave in to vanity metrics, lazy briefs, and outdated business models, something else was happening.
            </p>
          </ManifestoBlock>
        </div>
      </div>

      {/* The Revelation */}
      <div className="min-h-[80vh] flex items-center py-24 md:py-32 px-6">
        <div className="max-w-[1200px] mx-auto w-full">
          <ManifestoBlock>
            <p className="font-serif text-3xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[-0.03em] leading-[1.0]">
              A new signal,<br />
              <span className="text-muted-foreground">hiding in plain sight.</span>
            </p>
          </ManifestoBlock>
          <ManifestoBlock delay={0.2} className="mt-12 md:mt-16">
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-[1.6] text-foreground/90 max-w-3xl">
              A cheat code to precision, accountability, and resonance.
            </p>
          </ManifestoBlock>
        </div>
      </div>

      {/* The Dismissal + What Matters */}
      <div className="min-h-[80vh] flex items-center py-24 md:py-32 px-6">
        <div className="max-w-[1200px] mx-auto w-full">
          <ManifestoBlock>
            <p className="font-serif text-3xl md:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.1] text-muted-foreground">
              Call it GEO. AEO. SEO.<br />
              <span className="italic">Who cares.</span>
            </p>
          </ManifestoBlock>
          <ManifestoBlock delay={0.3} className="mt-12 md:mt-20">
            <p className="font-serif text-3xl md:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.1]">
              What matters is <span className="animated-gradient-text">the shift:</span>
            </p>
          </ManifestoBlock>
          <ManifestoBlock delay={0.5} className="mt-8 md:mt-12">
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-[1.6] text-foreground/90 max-w-4xl">
              a new intelligence layer that finally serves as the foundation for the best briefs we've ever built.
            </p>
          </ManifestoBlock>
        </div>
      </div>

      {/* AI POV */}
      <div className="min-h-[60vh] flex items-center py-24 md:py-32 px-6">
        <div className="max-w-[1000px] mx-auto w-full">
          <ManifestoBlock>
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-[1.6] text-foreground/90">
              And a clear point of view on AI —<br />
              <span className="text-primary">not as output, but as leverage.</span>
            </p>
          </ManifestoBlock>
        </div>
      </div>

      {/* The Resolution */}
      <div className="min-h-[90vh] flex items-center py-24 md:py-32 px-6">
        <div className="max-w-[1200px] mx-auto w-full">
          <ManifestoBlock>
            <p className="font-serif text-3xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[-0.03em] leading-[1.0]">
              Add it up and you get<br />
              <span className="animated-gradient-text">a new operating system</span><br />
              for communications.
            </p>
          </ManifestoBlock>
          <ManifestoBlock delay={0.3} className="mt-12 md:mt-16">
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-[1.6] text-muted-foreground max-w-3xl">
              A new standard, arriving just in time.<br />
              Built for the now, the near, and what comes next.
            </p>
          </ManifestoBlock>
        </div>
      </div>

      {/* The Punchline */}
      <div className="min-h-[80vh] flex flex-col items-center justify-center py-24 md:py-32 px-6 text-center">
        <div className="max-w-[1200px] mx-auto w-full">
          <ManifestoBlock>
            <p className="font-serif text-5xl md:text-7xl lg:text-8xl xl:text-[10rem] tracking-[-0.04em] leading-[0.9] animated-gradient-text">
              Truth over<br />tradition.
            </p>
          </ManifestoBlock>
          <ManifestoBlock delay={0.4} className="mt-16 md:mt-24">
            <CTAButton href="#mirror">Enter the Signal</CTAButton>
          </ManifestoBlock>
        </div>
      </div>
    </section>
  );
}

function TheMirror() {
  return (
    <section id="mirror" className="py-32 md:py-40 px-6" data-testid="section-mirror">
      <motion.div 
        className="max-w-[1200px] mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <SectionNumber number="01 / The Mirror" />
        
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.0] tracking-[-0.03em] mb-16">
          GEO is not a tactic.<br />
          <span className="animated-gradient-text">It's a mirror.</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 md:gap-20">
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
          </div>
          
          <div className="space-y-8 text-lg md:text-xl font-light leading-[1.75] text-foreground/90">
            <p>
              We use that signal as the starting line.<br />
              Not to rank — to know.
            </p>
            
            <p>
              To build the most precise creative briefs, media strategies, and community playbooks the industry has ever seen.
            </p>
            
            <p className="text-muted-foreground italic">
              It's a reverse-engineered treasure map.<br />
              Comms dorks like us — and likely you — have been dreaming about this for years.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function TheMethod() {
  const methodItems = [
    {
      title: "Earned",
      content: "Which journalists and outlets are actually driving authority in your niche — not the ones on last year's list."
    },
    {
      title: "Creative",
      content: "Which narratives are saturated, which are missing, and where the real white space lives."
    },
    {
      title: "Community",
      content: "Where trust is being built (Reddit, YouTube, Substack) — and where it's being burned."
    },
    {
      title: "Owned",
      content: "How to leverage your inherent domain authority. If AI systems have your .com born on third base, you might as well steal home."
    }
  ];

  return (
    <section className="py-32" data-testid="section-method">
      <motion.div 
        className="max-w-[1200px] mx-auto px-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <SectionNumber number="02 / The Method" />
        
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.03em] mb-8">
          Better inputs.<br />
          <span className="animated-gradient-text">Better outcomes.</span>
        </h2>
        
        <div className="space-y-8 text-lg md:text-xl font-light leading-[1.75] text-foreground/90 mb-16 max-w-3xl">
          <p>
            Most agencies start with a brainstorm based on vibes.<br />
            We've been guilty of it too. <span className="text-secondary">No longer.</span>
          </p>
          
          <p>
            Now we start with thousands of answers — the world's most important focus group, tuned specifically to your next launch, your emerging crisis, your untapped strength.
          </p>
        </div>
      </motion.div>
      
      <div className="full-bleed py-8">
        <div className="horizontal-scroll gap-6 px-6 md:px-12">
          {methodItems.map((item, index) => (
            <motion.div 
              key={index}
              className="horizontal-scroll-item w-[320px] md:w-[400px] p-8 rounded-lg bg-card/80 border border-border/50 group cursor-default"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              data-testid={`method-item-${index}`}
            >
              <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-4 block">0{index + 1}</span>
              <h3 className="text-2xl md:text-3xl font-serif text-primary mb-4 tracking-[-0.02em]">{item.title}</h3>
              <p className="text-foreground/80 font-light leading-relaxed">{item.content}</p>
            </motion.div>
          ))}
          <div className="horizontal-scroll-item w-8 flex-shrink-0" aria-hidden="true" />
        </div>
      </div>
      
      <motion.div 
        className="max-w-[1200px] mx-auto px-6 mt-16"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="space-y-6 text-lg md:text-xl font-light leading-[1.75] text-foreground/90">
          <p className="text-primary font-medium text-2xl">We stop guessing.</p>
          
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
      title: "Gap Identification",
      content: "Why does the market trust your competitor for \"innovation\" but not you?"
    },
    {
      title: "Authority Mapping",
      content: "Which three reporters drive 80% of the signal in your category?"
    },
    {
      title: "Narrative Fit",
      content: "Does your creative actually answer the questions the world is asking?"
    },
    {
      title: "Action Plans",
      content: "This isn't just data. It's years of human pattern recognition applied to rows of signal on your behalf. Built by hand. Backed by the machine."
    }
  ];

  return (
    <section className="py-32 md:py-40 px-6" data-testid="section-wayfinder">
      <motion.div 
        className="max-w-[1200px] mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <SectionNumber number="03 / Wayfinder" />
        
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mb-16">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.0] tracking-[-0.03em]">
              The diagnostic<br />that becomes<br />
              <span className="animated-gradient-text">the brief.</span>
            </h2>
          </div>
          
          <div className="flex items-end">
            <div className="space-y-6 text-lg md:text-xl font-light leading-[1.75] text-foreground/90">
              <p>
                Wayfinder isn't a scorecard.<br />
                <span className="text-primary">It's a strategic roadmap.</span>
              </p>
              
              <p>
                We reverse-engineer the authority landscape to hand your team — or ours — a playbook that's impossible to ignore.
              </p>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mb-16">
          {wayfindItems.map((item, index) => (
            <motion.div 
              key={index}
              className="p-8 rounded-lg bg-card/50 border border-border/50 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              data-testid={`wayfinder-item-${index}`}
            >
              <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-4 block">0{index + 1}</span>
              <h3 className="text-xl md:text-2xl font-serif text-secondary mb-3 tracking-[-0.02em]">{item.title}</h3>
              <p className="text-foreground/80 font-light leading-relaxed">{item.content}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="text-primary font-medium text-xl">Available now.</p>
          <CTAButton href="#contact">Get a Wayfinder Report</CTAButton>
        </div>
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
    <section className="py-32 md:py-40 px-6" data-testid="section-signal-os">
      <motion.div 
        className="max-w-[1200px] mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <SectionNumber number="04 / Signal OS" />
        
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 mb-16">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.0] tracking-[-0.03em] mb-4">
              Modern comms.<br />
              <span className="animated-gradient-text">Built from the bottom up.</span>
            </h2>
            
            <p className="text-secondary text-xl font-light italic mt-6">Spring 2026</p>
          </div>
          
          <div className="flex items-end">
            <p className="text-lg md:text-xl font-light leading-[1.75] text-foreground/90">
              We kept the best parts of the industry that got us here.<br />
              We shed the parts that expired a long time ago.
            </p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="p-8 rounded-lg bg-card/50 border border-border/50"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              data-testid={`signal-os-feature-${index}`}
            >
              <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-4 block">0{index + 1}</span>
              <h3 className="text-xl md:text-2xl font-serif text-primary mb-4 tracking-[-0.02em]">{feature.title}</h3>
              <p className="text-foreground/80 font-light leading-relaxed">{feature.content}</p>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center">
          <p className="text-muted-foreground italic text-xl mb-4">We're building it now.</p>
          <p className="text-xl md:text-2xl font-light">If you want to be early, we're talking.</p>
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
      shortBio: "12 years building Praytell. Now building the future.",
      bio: "Previously built Praytell into a multi-award-winning agency over 12 years. When AI search began reshaping visibility, he saw the opportunity to build something purpose-built for this moment."
    },
    {
      name: "Daria Dubois",
      role: "Strategy & Intelligence",
      shortBio: "In the weeds before it was trendy.",
      bio: "Former Innovation Leader at Weber Shandwick. Deep expertise in data systems — and how AI models actually retrieve and cite information. In the weeds before it was trendy."
    }
  ];

  return (
    <section className="py-32 px-6" data-testid="section-who">
      <motion.div 
        className="max-w-[1200px] mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <SectionNumber number="05 / Who" />
        
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.03em] mb-16">
          The team behind<br />
          <span className="animated-gradient-text">the signal.</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {team.map((person, index) => (
            <motion.div 
              key={index}
              className="team-card p-8 md:p-10 rounded-lg bg-card/50 border border-border/50 min-h-[280px] cursor-default"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.02 }}
              data-testid={`team-member-${index}`}
            >
              <div className="team-card-content">
                <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-4 block">0{index + 1}</span>
                <h3 className="font-serif text-3xl md:text-4xl text-foreground mb-3 tracking-[-0.02em]">{person.name}</h3>
                <p className="text-primary font-medium text-lg mb-4">{person.role}</p>
                <p className="text-muted-foreground font-light italic mb-6">{person.shortBio}</p>
              </div>
              <div className="team-card-reveal bg-gradient-to-t from-card via-card/95 to-transparent p-8 pt-12">
                <p className="text-foreground/90 font-light leading-relaxed">{person.bio}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Close() {
  return (
    <section id="contact" className="py-32 md:py-48 px-6" data-testid="section-close">
      <motion.div 
        className="max-w-[1200px] mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2 
          className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-[-0.03em] mb-12"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          This is what<br />
          <span className="animated-gradient-text">clarity feels like.</span>
        </motion.h2>
        
        <motion.div 
          className="space-y-4 text-xl md:text-2xl font-light text-muted-foreground mb-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <p>A map instead of a mood.</p>
          <p>Signal instead of spin.</p>
          <p>Momentum you can actually measure.</p>
        </motion.div>
        
        <motion.p 
          className="text-2xl md:text-3xl font-light text-foreground mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Less noise. <span className="animated-gradient-text">More signal.</span>
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <CTAButton href="mailto:hello@wildsignal.co" variant="primary">Let's talk</CTAButton>
        </motion.div>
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

function FilmGrain() {
  return <div className="film-grain" aria-hidden="true" />;
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      <FilmGrain />
      <CompanionOrb />
      <Hero />
      <GradientDivider />
      <TheMirror />
      <GradientDivider />
      <TheMethod />
      <GradientDivider />
      <Wayfinder />
      <GradientDivider />
      <SignalOS />
      <GradientDivider />
      <Who />
      <GradientDivider />
      <Close />
      <Footer />
    </div>
  );
}
