import { motion, useScroll, useTransform, useSpring, useMotionValue, useVelocity, AnimatePresence, useInView } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useRef, useEffect, useState } from "react";
import logoImage from "@assets/Frame_1321317143_1770693622533.png";
import { TVHero } from "@/components/TVHero";
import { RetroAccordion } from "@/components/RetroAccordion";

function ScrollIndicator() {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolling(true);
      setIsVisible(false);
      
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      
      scrollTimeoutRef.current = setTimeout(() => {
        setIsScrolling(false);
        setIsVisible(true);
      }, 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  return (
    <motion.div 
      className="hidden md:block fixed bottom-8 right-[68px] z-40"
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div 
        className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center pt-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      >
        <motion.div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
      </motion.div>
    </motion.div>
  );
}

function EasterEggDash() {
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    if (isHovered) {
      const timer = setTimeout(() => setShowTooltip(true), 1000);
      return () => clearTimeout(timer);
    } else {
      setShowTooltip(false);
    }
  }, [isHovered]);

  return (
    <span 
      className="relative inline-block cursor-default"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span className={`signal-tune ${isHovered ? '' : ''}`} style={{ animation: isHovered ? 'signal-glitch 0.3s ease-out 3' : 'none' }}>
        —
      </span>
      <AnimatePresence>
        {showTooltip && (
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute left-1/2 -translate-x-1/2 top-full mt-4 w-72 md:w-80 text-sm italic text-foreground/60 leading-relaxed text-center pointer-events-none z-50"
          >
            Em dashes have been good writing since the 1800s. AI didn't invent them. Neither did we. Can we focus now?
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

function SignalText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [isTuned, setIsTuned] = useState(false);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setIsTuned(true), 1500);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  return (
    <span 
      ref={ref}
      className={`signal-tune ${isTuned ? 'tuned' : ''} ${className}`}
      style={{ animationPlayState: isInView ? 'running' : 'paused' }}
    >
      {children}
    </span>
  );
}

function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: "Contact", href: "/contact", isAnchor: false },
    { label: "Dispatches", href: "/dispatches", isAnchor: false },
    { label: "Jobs", href: "/jobs", isAnchor: false },
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed top-4 left-4 md:top-6 md:left-6 z-50 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-foreground/50 md:text-foreground/80 hover:text-foreground transition-all duration-300"
        data-testid="button-hamburger-menu"
        aria-label="Toggle menu"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6 md:w-7 md:h-7" strokeWidth={1.5} />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ opacity: 0, rotate: 90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -90 }}
              transition={{ duration: 0.2 }}
            >
              <Menu className="w-6 h-6 md:w-7 md:h-7" strokeWidth={1.5} />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          >
            <motion.nav
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex flex-col items-start justify-center h-full pl-12 md:pl-20"
              onClick={(e) => e.stopPropagation()}
            >
              {menuItems.map((item, index) => (
                item.isAnchor ? (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, delay: 0.15 + index * 0.08 }}
                    onClick={() => setIsOpen(false)}
                    className="font-serif text-4xl md:text-6xl text-foreground/70 hover:text-foreground transition-colors py-3"
                    data-testid={`link-menu-${item.label.toLowerCase()}`}
                  >
                    {item.label}
                  </motion.a>
                ) : (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3, delay: 0.15 + index * 0.08 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="font-serif text-4xl md:text-6xl text-foreground/70 hover:text-foreground transition-colors py-3 block"
                      data-testid={`link-menu-${item.label.toLowerCase()}`}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                )
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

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
  const orbSize = 56;
  const margin = 32;

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.12],
    [1, 1, 0]
  );

  return (
    <motion.div
      className="fixed pointer-events-none z-40"
      style={{
        right: margin,
        top: margin,
        width: orbSize,
        height: orbSize,
        opacity,
      }}
      data-testid="companion-orb"
    >
      <motion.div
        className="absolute inset-0 rounded-full blur-xl"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary) / 0.5) 0%, transparent 70%)",
          scale: 2.2,
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute inset-0 rounded-full blur-md"
        style={{
          background: "radial-gradient(circle, hsl(var(--primary) / 0.35) 0%, transparent 60%)",
          scale: 3,
        }}
        animate={{
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
      <motion.img
        src={logoImage}
        alt="Wild Signal"
        className="w-full h-full object-contain"
        animate={{
          scale: [1, 1.04, 1],
          opacity: [0.85, 1, 0.85],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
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

function GradientDivider({ className = "" }: { className?: string }) {
  return (
    <motion.div 
      className={`gradient-divider max-w-[800px] mx-auto ${className}`}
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

function SignalTuningText({ 
  children, 
  className = "",
  startLocked = false
}: { 
  children: React.ReactNode; 
  className?: string;
  startLocked?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isIntersectingRef = useRef(false);
  const [isLocked, setIsLocked] = useState(startLocked);
  
  useEffect(() => {
    if (startLocked) return;
    
    const element = ref.current;
    if (!element) return;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          isIntersectingRef.current = entry.isIntersecting && entry.intersectionRatio > 0.5;
          
          if (isIntersectingRef.current) {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => {
              if (isIntersectingRef.current) {
                setIsLocked(true);
              }
            }, 200);
          } else {
            if (timeoutRef.current) {
              clearTimeout(timeoutRef.current);
              timeoutRef.current = null;
            }
            setIsLocked(false);
          }
        });
      },
      {
        threshold: [0, 0.5, 1],
        rootMargin: '-10% 0px -10% 0px'
      }
    );
    
    observer.observe(element);
    return () => {
      observer.disconnect();
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [startLocked]);
  
  return (
    <div 
      ref={ref}
      className={`signal-text ${isLocked ? 'signal-locked' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

function ManifestoBlock({ 
  children, 
  className = "",
  delay = 0,
  tuning = false
}: { 
  children: React.ReactNode; 
  className?: string;
  delay?: number;
  tuning?: boolean;
}) {
  const content = (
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
  
  if (tuning) {
    return <SignalTuningText>{content}</SignalTuningText>;
  }
  
  return content;
}

function Hero() {
  return (
    <section className="relative" data-testid="section-hero">
      {/* Opening - The Hook */}
      <div className="min-h-[auto] md:min-h-screen flex flex-col justify-center py-16 md:py-16 px-6 md:pl-16 relative snap-section">
        <motion.div 
          className="max-w-[1200px] mx-auto w-full"
          initial="initial"
          animate="animate"
          variants={staggerContainer}
        >
          {/* Logo now handled by CompanionOrb */}
          <div className="h-16 md:h-20 mb-12 md:mb-16" aria-hidden="true" />
          
          <h1 className="font-serif mt-10 md:mt-0" data-testid="hero-headline">
            <motion.span 
              className="block text-[2.75rem] md:text-6xl lg:text-7xl xl:text-8xl tracking-[-0.03em] leading-[0.9]"
              initial={{ opacity: 0, y: 80, skewY: 2 }}
              animate={{ opacity: 1, y: 0, skewY: 0 }}
              transition={{ duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
            >
              Our industry doesn't need
            </motion.span>
            <motion.span 
              className="block text-[2.75rem] md:text-6xl lg:text-7xl xl:text-8xl tracking-[-0.03em] leading-[0.9]"
              initial={{ opacity: 0, y: 80, skewY: 2 }}
              animate={{ opacity: 1, y: 0, skewY: 0 }}
              transition={{ duration: 1.2, delay: 0.15, ease: [0.25, 0.4, 0.25, 1] }}
            >
              another rebrand.
            </motion.span>
            <motion.span 
              className="block text-[2.75rem] md:text-6xl lg:text-7xl xl:text-8xl tracking-[-0.03em] leading-[0.9] animated-gradient-text mt-4"
              initial={{ opacity: 0, y: 80, skewY: 2 }}
              animate={{ opacity: 1, y: 0, skewY: 0 }}
              transition={{ duration: 1.2, delay: 0.35, ease: [0.25, 0.4, 0.25, 1] }}
            >
              It needs a correction.
            </motion.span>
          </h1>
          
          <motion.a
            href="#method"
            className="inline-flex items-center gap-2 mt-8 text-white font-medium tracking-wide hover:opacity-70 transition-opacity text-[16px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('method')?.scrollIntoView({ behavior: 'smooth' });
            }}
            data-testid="link-what-we-do"
          >
            What We Do
            <ArrowRight className="w-4 h-4 text-primary" strokeWidth={1.5} />
          </motion.a>
        </motion.div>
      </div>
      {/* Mobile Consolidated Section A - Hidden on desktop */}
      <div className="md:hidden flex items-center py-32 px-6">
        <div className="max-w-[1000px] mx-auto w-full">
          <ManifestoBlock tuning>
            <p className="text-xl font-light leading-[1.5] text-foreground mb-8 mt-5">
              While much of the industry gave in to <span className="text-secondary italic">vanity metrics</span>, <span className="text-secondary italic">lazy briefs</span>, and <span className="text-secondary italic">outdated business models</span>, something else was happening.
            </p>
            <p className="text-xl font-light leading-[1.5] text-foreground">
              <span className="text-primary font-medium">The gap is widening.</span> Brands that see it are building authority. Brands that don't are <span className="text-muted-foreground/50 line-through">disappearing</span>.
            </p>
          </ManifestoBlock>
        </div>
      </div>
      {/* Mobile Consolidated Section B - Hidden on desktop */}
      <div className="md:hidden flex items-center py-40 px-6">
        <div className="max-w-[1200px] mx-auto w-full">
          <ManifestoBlock tuning>
            <p className="font-serif text-5xl tracking-[-0.03em] leading-[1.1] mb-10">
              A new <span className="animated-gradient-text">signal</span> is<br />
              <span className="text-muted-foreground">hiding in plain sight.</span>
            </p>
          </ManifestoBlock>
          <ManifestoBlock delay={0.2} tuning>
            <p className="text-3xl font-light leading-[1.4] text-foreground/90">
              A cheat code to precision, authority, and resonance.
            </p>
          </ManifestoBlock>
        </div>
      </div>
      {/* The Critique - Desktop only */}
      <div className="hidden md:flex min-h-[70vh] items-center py-32 px-6 md:pl-16">
        <div className="max-w-[1000px] mx-auto w-full">
          <ManifestoBlock tuning>
            <p className="text-2xl lg:text-3xl font-light leading-[1.6] text-foreground">
              While much of the industry gave in to vanity metrics, lazy briefs, and outdated business models, something else was happening.
            </p>
          </ManifestoBlock>
        </div>
      </div>
      {/* The Revelation - Desktop only */}
      <div className="hidden md:flex min-h-[80vh] items-center py-32 px-6 md:pl-16 snap-section">
        <div className="max-w-[1200px] mx-auto w-full">
          <motion.p 
            className="font-serif text-5xl lg:text-6xl xl:text-7xl tracking-[-0.03em] leading-[1.0]"
            initial={{ opacity: 0, y: 80, skewY: 2 }}
            whileInView={{ opacity: 1, y: 0, skewY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
          >
            A new <SignalText>signal</SignalText> is<br />
            <span className="text-muted-foreground">hiding in plain sight.</span>
          </motion.p>
          <motion.p 
            className="text-2xl lg:text-3xl font-light leading-[1.6] text-foreground/90 max-w-3xl mt-16"
            initial={{ opacity: 0, y: 80, skewY: 2 }}
            whileInView={{ opacity: 1, y: 0, skewY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 0.4, 0.25, 1] }}
          >
            A cheat code to precision, accountability, and resonance.
          </motion.p>
        </div>
      </div>
      {/* The Dismissal + What Matters */}
      <div className="flex items-center py-40 md:py-32 md:min-h-[80vh] px-6 md:pl-16 snap-section">
        <div className="max-w-[1200px] mx-auto w-full">
          <motion.p 
            className="font-serif text-5xl md:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.1] text-muted-foreground"
            initial={{ opacity: 0, y: 80, skewY: 2 }}
            whileInView={{ opacity: 1, y: 0, skewY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: [0.25, 0.4, 0.25, 1] }}
          >
            Call it GEO. AEO. SEO.<br />
            <span className="italic">Who cares.</span>
          </motion.p>
          <motion.p 
            className="font-serif text-5xl md:text-5xl lg:text-6xl tracking-[-0.03em] leading-[1.1] mt-12 md:mt-20"
            initial={{ opacity: 0, y: 80, skewY: 2 }}
            whileInView={{ opacity: 1, y: 0, skewY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.15, ease: [0.25, 0.4, 0.25, 1] }}
          >
            What matters is <span className="animated-gradient-text">the shift:</span>
          </motion.p>
          <motion.p 
            className="text-3xl md:text-2xl lg:text-3xl font-light leading-[1.4] text-foreground/90 max-w-4xl mt-10 md:mt-12"
            initial={{ opacity: 0, y: 80, skewY: 2 }}
            whileInView={{ opacity: 1, y: 0, skewY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
          >
            A new intelligence layer that finally serves as the foundation for the best briefs we've ever built.
          </motion.p>
        </div>
      </div>
      {/* AI POV - Desktop only */}
      <div className="hidden md:flex items-center py-32 min-h-[60vh] px-6 md:pl-16">
        <div className="max-w-[1000px] mx-auto w-full">
          <ManifestoBlock tuning>
            <p className="text-xl md:text-2xl lg:text-3xl font-light leading-[1.6] text-foreground/90">
              And a clear point of view on AI <EasterEggDash /><br />
              <span className="text-primary">not as output, but as leverage.</span>
            </p>
          </ManifestoBlock>
        </div>
      </div>
      {/* The Resolution */}
      <div className="flex items-center py-40 md:py-32 md:min-h-[90vh] px-6 md:pl-16">
        <div className="max-w-[1200px] mx-auto w-full">
          <ManifestoBlock tuning>
            <p className="font-serif text-5xl md:text-5xl lg:text-6xl xl:text-7xl tracking-[-0.03em] leading-[1.05]">
              Add it up and you get<br />
              <span className="animated-gradient-text">a new operating system</span><br />
              for communications.
            </p>
          </ManifestoBlock>
          <ManifestoBlock delay={0.3} className="mt-12 md:mt-16" tuning>
            <p className="text-3xl md:text-2xl lg:text-3xl font-light leading-[1.4] text-muted-foreground max-w-3xl">
              A new standard, arriving just in time.<br />
              Built for the now, the near, and what comes next.
            </p>
          </ManifestoBlock>
        </div>
      </div>
      {/* The Punchline */}
      <div id="truth" className="flex flex-col items-center justify-center py-40 md:py-32 md:min-h-[80vh] px-2 text-center min-h-[80vh] snap-section">
        <div className="max-w-[1200px] mx-auto w-full">
          <ManifestoBlock>
            <p className="font-serif text-[6rem] md:text-7xl lg:text-8xl xl:text-[10rem] tracking-[-0.06em] leading-[0.75] animated-gradient-text">
              Truth<br />over<br />tradition.
            </p>
          </ManifestoBlock>
        </div>
      </div>
    </section>
  );
}

function MobileAccordionSections() {
  return (
    <div className="md:hidden px-4 py-16" data-testid="mobile-accordion-sections">
      <div className="max-w-[1000px] mx-auto border-t border-foreground/10">
        <RetroAccordion sectionNumber="01" title="The Mirror">
          <div className="space-y-6 text-base font-light leading-[1.6] text-foreground/90">
            <h3 className="font-serif text-2xl leading-tight mb-4">
              GEO is not a tactic.<br />
              <span className="animated-gradient-text">It's a mirror.</span>
            </h3>
            <p>
              When an LLM answers a question about your brand, it isn't guessing. It's pulling from your earned media, your community sentiment, your historic messaging.
            </p>
            <p className="text-muted-foreground">
              It's the most brutal, honest audit of your brand's reality that has ever existed.
            </p>
            <p>
              We use that signal as the starting line. Not to rank — to know.
            </p>
          </div>
        </RetroAccordion>

        <RetroAccordion sectionNumber="02" title="The Method">
          <div className="space-y-6 text-base font-light leading-[1.6] text-foreground/90">
            <h3 className="font-serif text-2xl leading-tight mb-4">
              Better inputs.<br />
              <span className="animated-gradient-text">Better outcomes.</span>
            </h3>
            <p>
              Most agencies start with a brainstorm based on vibes. We start with thousands of answers — the world's most important focus group.
            </p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="p-3 rounded bg-card/50 border border-border/50">
                <span className="text-xs text-primary uppercase tracking-wider">Earned</span>
                <p className="text-sm mt-1 text-foreground/70">Which outlets are driving authority</p>
              </div>
              <div className="p-3 rounded bg-card/50 border border-border/50">
                <span className="text-xs text-primary uppercase tracking-wider">Creative</span>
                <p className="text-sm mt-1 text-foreground/70">Where white space lives</p>
              </div>
              <div className="p-3 rounded bg-card/50 border border-border/50">
                <span className="text-xs text-primary uppercase tracking-wider">Community</span>
                <p className="text-sm mt-1 text-foreground/70">Where trust is being built</p>
              </div>
              <div className="p-3 rounded bg-card/50 border border-border/50">
                <span className="text-xs text-primary uppercase tracking-wider">Owned</span>
                <p className="text-sm mt-1 text-foreground/70">Leverage your domain authority</p>
              </div>
            </div>
          </div>
        </RetroAccordion>

        <RetroAccordion sectionNumber="03" title="Signal OS">
          <div className="space-y-6 text-base font-light leading-[1.6] text-foreground/90">
            <h3 className="font-serif text-2xl leading-tight mb-4">
              Modern comms.<br />
              <span className="animated-gradient-text">Built from the bottom up.</span>
            </h3>
            <p className="text-secondary italic">Spring 2026</p>
            <p>
              We kept the best parts of the industry. We shed the parts that expired.
            </p>
            <div className="space-y-3 mt-4">
              <div className="p-3 rounded bg-card/50 border border-border/50">
                <span className="text-sm text-primary font-medium">Total Field Vision</span>
                <p className="text-sm mt-1 text-foreground/70">If it builds authority, we do it.</p>
              </div>
              <div className="p-3 rounded bg-card/50 border border-border/50">
                <span className="text-sm text-primary font-medium">The End of Vanity</span>
                <p className="text-sm mt-1 text-foreground/70">We report on impact, not eyeballs.</p>
              </div>
              <div className="p-3 rounded bg-card/50 border border-border/50">
                <span className="text-sm text-primary font-medium">Purpose-Built</span>
                <p className="text-sm mt-1 text-foreground/70">Signal OS understands the citation economy.</p>
              </div>
            </div>
          </div>
        </RetroAccordion>
      </div>
    </div>
  );
}

function TheMirror() {
  return (
    <section id="mirror" className="hidden md:block py-10 md:py-40 px-6 snap-section" data-testid="section-mirror">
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
            
            <p className="italic">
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
            
            <p className="italic">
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
    <section id="method" className="hidden md:block py-10 md:py-32 snap-section" data-testid="section-method">
      {/* Section intro */}
      <motion.div 
        className="max-w-[1200px] mx-auto px-6 mb-24"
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
        
        <div className="space-y-8 text-lg md:text-xl font-light leading-[1.75] text-foreground/90 max-w-3xl">
          <p>
            Most agencies start with a brainstorm based on vibes.<br />
            We've been guilty of it too. <span className="text-secondary">No longer.</span>
          </p>
          
          <p>
            Now we start with thousands of answers — the world's most important focus group, tuned specifically to your next launch, your emerging crisis, your untapped strength.
          </p>
        </div>
      </motion.div>
      
      {/* Pillar Grid */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {methodItems.map((item, index) => (
            <motion.div 
              key={index}
              className="p-8 rounded-lg bg-card/50 border border-border/50 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              data-testid={`method-item-${index}`}
            >
              <span className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-4 block">0{index + 1}</span>
              <h3 className="text-xl md:text-2xl font-serif text-primary mb-3 tracking-[-0.02em]">{item.title}</h3>
              <p className="text-foreground/80 font-light leading-relaxed">{item.content}</p>
            </motion.div>
          ))}
        </div>
      </div>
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
    <section className="py-10 md:py-40 px-6 snap-section" data-testid="section-wayfinder">
      <motion.div 
        className="max-w-[1200px] mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <SectionNumber number="04 / Wayfinder" />
        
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
    <section className="hidden md:block py-10 md:py-40 px-6 snap-section" data-testid="section-signal-os">
      <motion.div 
        className="max-w-[1200px] mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <SectionNumber number="03 / Signal OS" />
        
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
      shortBio: "Deep expertise in data systems and AI.",
      bio: "Deeply curious human, former innovation leader at Weber Shandwick. Daria brings deep expertise in data systems, AI logic and non-stop humanity to the table."
    }
  ];

  return (
    <section className="hidden md:block py-10 md:py-32 px-6 snap-section" data-testid="section-who">
      <motion.div 
        className="max-w-[1200px] mx-auto"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <SectionNumber number="05 / Who" />
        
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-[-0.03em] mb-6">
          The signal<br />
          <span className="animated-gradient-text">starters.</span>
        </h2>
        
        <p className="text-lg md:text-xl font-light text-muted-foreground mb-16">
          Two founders. A growing crew. No traditional titles.{" "}
          <Link href="/jobs" className="text-primary hover:text-primary/80 transition-colors">
            See our operating system →
          </Link>
        </p>
        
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
    <section id="contact" className="py-10 md:py-48 px-6 snap-section" data-testid="section-close">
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
          <p><SignalText>Signal</SignalText> instead of spin.</p>
          <p>Momentum you can actually measure.</p>
        </motion.div>
        
        <motion.p 
          className="text-2xl md:text-3xl font-light text-foreground mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Less noise. <span className="animated-gradient-text">More <SignalText>signal</SignalText>.</span>
        </motion.p>
        
        <motion.div
          className="hidden md:block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <CTAButton href="/contact" variant="primary">Let's talk</CTAButton>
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

function MarginIndex() {
  const [activeSection, setActiveSection] = useState(0);
  const sections = ['hero', 'mirror', 'method', 'wayfinder', 'signalos', 'who', 'close'];
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight - windowHeight;
      const scrollPercent = scrollY / docHeight;
      
      const sectionIndex = Math.min(
        Math.floor(scrollPercent * sections.length),
        sections.length - 1
      );
      setActiveSection(sectionIndex);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections.length]);
  
  return (
    <div 
      className="fixed left-4 md:left-6 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-4 pointer-events-none z-10"
      aria-hidden="true"
    >
      {sections.map((_, index) => {
        const isActive = index === activeSection;
        const isPast = index < activeSection;
        
        return (
          <div key={index} className="flex items-center gap-2">
            <div 
              className="w-1.5 h-1.5 rounded-full transition-opacity duration-300"
              style={{
                backgroundColor: 'hsl(174 15% 45%)',
                opacity: isActive ? 0.6 : isPast ? 0.25 : 0.2
              }}
            />
            {isActive && (
              <div 
                className="w-3 h-px"
                style={{
                  backgroundColor: 'hsl(174 15% 45%)',
                  opacity: 0.4
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function Home() {
  // Show TV experience on desktop only (skip on mobile for now, keep all functionality intact)
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const [showIntro, setShowIntro] = useState(!isMobile);
  const [cameFromTV, setCameFromTV] = useState(false);
  const [skippedShow, setSkippedShow] = useState(false);

  // Always start at top of page on load/reload
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleEnterSignal = (skipped?: boolean) => {
    setCameFromTV(true);
    setSkippedShow(!!skipped);
    setShowIntro(false);
  };

  useEffect(() => {
    // If user skipped the show, go to top of page
    // If user watched the show (Enter the Signal), scroll to truth
    if (!showIntro && cameFromTV) {
      // Both skip and full TV experience land on "Truth over tradition"
      const scrollToTruth = () => {
        const truthSection = document.getElementById('truth');
        if (truthSection) {
          window.scrollTo({
            top: truthSection.offsetTop - (window.innerHeight / 2) + (truthSection.offsetHeight / 2),
            behavior: 'instant'
          });
        }
      };
      
      setTimeout(scrollToTruth, 100);
      setTimeout(scrollToTruth, 500);
      setTimeout(scrollToTruth, 900);
    }
  }, [showIntro, cameFromTV, skippedShow]);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      <AnimatePresence mode="wait">
        {showIntro ? (
          <motion.div
            key="tv-hero"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <TVHero onEnter={handleEnterSignal} />
          </motion.div>
        ) : (
          <motion.div
            key="main-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="scanlines"
          >
            <FilmGrain />
            <MarginIndex />
            <HamburgerMenu />
            <Link href="/">
              <img
                src={logoImage}
                alt="Wild Signal"
                className="fixed top-4 right-4 md:top-6 md:right-6 z-50 w-10 h-10 md:w-12 md:h-12 object-contain"
                style={{ filter: 'drop-shadow(0 0 10px rgba(78, 205, 196, 0.5))' }}
                data-testid="logo-fixed-main"
              />
            </Link>
            <CompanionOrb />
            <ScrollIndicator />
            <Hero />
            <GradientDivider />
            <MobileAccordionSections />
            <TheMirror />
            <GradientDivider className="hidden md:block" />
            <TheMethod />
            <GradientDivider className="hidden md:block" />
            <Wayfinder />
            <GradientDivider />
            <SignalOS />
            <GradientDivider />
            <Who />
            <GradientDivider />
            <Close />
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
