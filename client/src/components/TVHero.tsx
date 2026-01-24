import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import tvImage from "@/assets/tv-dark-web.jpg";

const CHANNELS = [
  { text: "Our industry doesn't need another rebrand." },
  { text: "It needs a <span class='text-[#E8846B]'>correction</span>." },
  { text: "We gave in to vanity metrics, lazy briefs, and outdated business models." },
  { text: "There's a new signal, hiding in plain sight." },
  { text: "Call it GEO. AEO. SEO. <span class='opacity-50'>Who cares.</span>" },
  { text: "It's a cheat code for precision and resonance." },
  { text: "The inciting incident for what comes next." },
  { text: "<span class='text-[#E8846B]'>Truth</span> over <span class='text-[#4ECDC4]'>tradition</span>." },
];

const SCREEN_POSITION = {
  top: "33%",
  left: "24%",
  width: "42%",
  height: "48%",
  borderRadius: "6px",
  rotateY: "-3deg",
  skewY: "0.5deg",
};

const ZOOM_START = 1;
const ZOOM_END = 1.8;
const ZOOM_DURATION = 0.6;

export function TVHero({ onEnter }: { onEnter?: () => void }) {
  const [currentChannel, setCurrentChannel] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const zoomProgress = currentChannel / (CHANNELS.length - 1);
  const currentZoom = ZOOM_START + (ZOOM_END - ZOOM_START) * zoomProgress;

  const prefersReducedMotion = 
    typeof window !== 'undefined' && 
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const timer = setTimeout(() => setIsInitialLoad(false), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (hasEntered) return;
      
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          tuneNext();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          tunePrev();
          break;
        case 'Enter':
          handleEnter();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentChannel, hasEntered]);

  const tuneNext = () => {
    if (hasEntered) return;
    setCurrentChannel((prev) => (prev + 1) % CHANNELS.length);
  };

  const tunePrev = () => {
    if (hasEntered) return;
    setCurrentChannel((prev) => (prev - 1 + CHANNELS.length) % CHANNELS.length);
  };

  const handleEnter = () => {
    if (hasEntered) return;
    setHasEntered(true);
    setCurrentChannel(CHANNELS.length - 1);
    setTimeout(() => {
      onEnter?.();
    }, 800);
  };

  const [touchStart, setTouchStart] = useState(0);
  
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.changedTouches[0].screenX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (hasEntered) return;
    const diff = touchStart - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? tuneNext() : tunePrev();
    }
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ backgroundColor: '#0a0908' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      data-testid="tv-hero"
    >
      <motion.div
        className="relative"
        initial={{ scale: ZOOM_START, opacity: 0, y: 20 }}
        animate={{ 
          scale: hasEntered ? ZOOM_END * 1.2 : currentZoom,
          opacity: hasEntered ? 0 : 1,
          y: hasEntered ? -100 : 0,
        }}
        transition={{ 
          duration: prefersReducedMotion ? 0.1 : ZOOM_DURATION,
          ease: [0.25, 0.4, 0.25, 1],
        }}
        style={{ width: 'min(95vw, 1100px)' }}
      >
        <img
          src={tvImage}
          alt="Vintage television"
          className="w-full h-auto block"
        />

        <div
          className="absolute overflow-hidden"
          style={{
            top: SCREEN_POSITION.top,
            left: SCREEN_POSITION.left,
            width: SCREEN_POSITION.width,
            height: SCREEN_POSITION.height,
            borderRadius: SCREEN_POSITION.borderRadius,
            transform: `rotateY(${SCREEN_POSITION.rotateY}) skewY(${SCREEN_POSITION.skewY})`,
            background: '#0c0e0d',
          }}
        >
          <div 
            className="absolute inset-0 pointer-events-none z-20"
            style={{
              background: 'radial-gradient(ellipse 70% 60% at 50% 50%, transparent 0%, transparent 50%, rgba(0,0,0,0.5) 100%)',
            }}
          />

          <div 
            className="absolute inset-0 pointer-events-none z-10"
            style={{
              background: 'repeating-linear-gradient(to bottom, transparent 0px, transparent 2px, rgba(0,0,0,0.12) 2px, rgba(0,0,0,0.12) 4px)',
            }}
          />

          <motion.div 
            className="absolute inset-0 pointer-events-none z-10 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            }}
            animate={prefersReducedMotion ? {} : {
              x: [0, -0.5, 0.5, 0],
              y: [0, 0.5, -0.5, 0],
            }}
            transition={{
              duration: 0.12,
              repeat: Infinity,
              ease: "linear",
            }}
          />

          <div 
            className="absolute pointer-events-none z-30"
            style={{
              top: '3%',
              left: '8%',
              width: '50%',
              height: '20%',
              background: 'linear-gradient(160deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 40%, transparent 70%)',
              borderRadius: '50%',
              filter: 'blur(4px)',
            }}
          />

          <div className="absolute inset-0 flex items-center justify-center p-[10%] z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentChannel}
                initial={isInitialLoad ? { opacity: 1 } : { 
                  opacity: 0.3, 
                  x: -4,
                  scaleY: 1.05,
                  filter: 'blur(2px)',
                }}
                animate={{ 
                  opacity: 1, 
                  x: 0,
                  scaleY: 1,
                  filter: 'blur(0px)',
                }}
                exit={{ 
                  opacity: 0,
                  x: 4,
                  filter: 'blur(1px)',
                }}
                transition={{ 
                  duration: prefersReducedMotion ? 0.1 : 0.3,
                  ease: [0.25, 0.4, 0.25, 1],
                }}
                className="text-center leading-[1.4]"
                style={{
                  fontFamily: "'STIX Two Text', serif",
                  fontSize: 'clamp(0.75rem, 1.8vw, 1.25rem)',
                  color: 'rgba(180, 220, 210, 0.9)',
                  textShadow: `
                    0 0 2px rgba(200, 235, 230, 1),
                    0 0 5px rgba(150, 210, 200, 0.9),
                    0 0 10px rgba(91, 191, 179, 0.7),
                    0 0 20px rgba(91, 191, 179, 0.5),
                    0 0 30px rgba(91, 191, 179, 0.35)
                  `,
                }}
                dangerouslySetInnerHTML={{ __html: CHANNELS[currentChannel].text }}
              />
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      <motion.div
        className="mt-8 text-center font-mono text-sm tracking-[0.15em]"
        style={{ color: 'rgba(232, 228, 220, 0.3)' }}
        animate={{ opacity: hasEntered ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        CH {String(currentChannel + 1).padStart(2, '0')}
      </motion.div>

      <motion.div
        className="mt-6 flex gap-4 flex-wrap justify-center"
        animate={{ 
          opacity: hasEntered ? 0 : 1,
          y: hasEntered ? 20 : 0,
        }}
        transition={{ duration: 0.3 }}
      >
        <button
          onClick={tuneNext}
          className="px-6 py-3 font-mono text-sm tracking-[0.1em] uppercase border rounded bg-transparent transition-all"
          style={{ 
            borderColor: 'rgba(232, 224, 213, 0.2)',
            color: 'rgba(232, 224, 213, 0.9)',
          }}
          disabled={hasEntered}
          data-testid="button-tune"
        >
          ◀ Tune ▶
        </button>
        <button
          onClick={handleEnter}
          className="px-6 py-3 font-mono text-sm tracking-[0.1em] uppercase rounded transition-all"
          style={{ 
            backgroundColor: '#4ECDC4',
            color: '#0a0908',
          }}
          disabled={hasEntered}
          data-testid="button-enter-signal"
        >
          Enter the Signal →
        </button>
      </motion.div>

      <motion.button
        onClick={handleEnter}
        className="absolute bottom-8 font-mono text-xs tracking-[0.05em] transition-colors"
        style={{ color: 'rgba(232, 224, 213, 0.25)' }}
        animate={{ opacity: hasEntered ? 0 : 1 }}
        data-testid="button-skip-intro"
      >
        Skip intro
      </motion.button>
    </section>
  );
}

export default TVHero;
