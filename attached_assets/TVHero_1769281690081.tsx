import { useState, useEffect, useCallback } from 'react';
import tvImage from '../assets/tv-dark-web.jpg';

// ============================================
// MANIFESTO CHANNELS
// ============================================
const CHANNELS = [
  "Our industry doesn't need another rebrand.",
  "It needs a correction.",
  "We gave in to vanity metrics, lazy briefs, and outdated business models.",
  "There's a new signal, hiding in plain sight.",
  "Call it GEO. AEO. SEO. Who cares.",
  "It's a cheat code for precision and resonance.",
  "The inciting incident for what comes next.",
  "Truth over tradition.",
];

// ============================================
// SCREEN POSITIONING - ADJUST THESE VALUES
// Set DEBUG to true to see the screen boundary
// ============================================
const DEBUG = true; // Set to false once positioned correctly

const SCREEN = {
  top: '18%',      // Distance from top of TV image
  left: '8%',      // Distance from left of TV image  
  width: '53%',    // Width of screen area
  height: '52%',   // Height of screen area
  borderRadius: '6px',
};

export default function TVHero() {
  const [currentChannel, setCurrentChannel] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const [showStatic, setShowStatic] = useState(false);

  // Channel navigation
  const tuneChannel = useCallback((direction: 'up' | 'down') => {
    setShowStatic(true);
    setIsGlitching(true);
    
    setTimeout(() => {
      setCurrentChannel((prev) => {
        if (direction === 'up') {
          return prev < CHANNELS.length - 1 ? prev + 1 : 0;
        }
        return prev > 0 ? prev - 1 : CHANNELS.length - 1;
      });
      setShowStatic(false);
    }, 150);

    setTimeout(() => {
      setIsGlitching(false);
    }, 300);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
        tuneChannel('up');
      } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
        tuneChannel('down');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [tuneChannel]);

  return (
    <div style={styles.container}>
      {/* TV Frame - this is the positioning parent */}
      <div style={styles.tvWrapper}>
        {/* The TV image */}
        <img 
          src={tvImage} 
          alt="Vintage CRT Television" 
          style={styles.tvImage}
        />
        
        {/* Screen area - positioned absolutely within tvWrapper */}
        <div style={{
          ...styles.screenArea,
          // Debug border to see positioning
          ...(DEBUG ? { border: '2px solid red' } : {}),
        }}>
          {/* Dark screen background */}
          <div style={styles.screenBackground} />
          
          {/* Scanlines overlay */}
          <div style={styles.scanlines} />
          
          {/* Vignette overlay */}
          <div style={styles.vignette} />
          
          {/* Static noise on channel change */}
          {showStatic && <div style={styles.static} />}

          {/* Text content */}
          <div style={{
            ...styles.textContainer,
            ...(isGlitching ? { animation: 'glitch 0.3s ease-in-out' } : {}),
          }}>
            <p style={styles.manifestoText}>
              {CHANNELS[currentChannel]}
            </p>
          </div>

          {/* Channel indicator */}
          <div style={styles.channelIndicator}>
            CH {String(currentChannel + 1).padStart(2, '0')}
          </div>
        </div>
      </div>

      {/* Tuning hint */}
      <p style={styles.instructions}>
        ↑ ↓ to tune
      </p>
    </div>
  );
}

// ============================================
// STYLES
// ============================================
const styles: Record<string, React.CSSProperties> = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    backgroundColor: '#0a0a0a',
    padding: '2rem',
  },

  tvWrapper: {
    position: 'relative',
    display: 'inline-block',
    // This ensures children position relative to this
  },

  tvImage: {
    display: 'block',
    maxWidth: '100%',
    width: '800px', // Set a consistent width
    height: 'auto',
  },

  // The screen area - positioned over the TV's glass
  screenArea: {
    position: 'absolute',
    top: SCREEN.top,
    left: SCREEN.left,
    width: SCREEN.width,
    height: SCREEN.height,
    borderRadius: SCREEN.borderRadius,
    overflow: 'hidden',
  },

  screenBackground: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(0, 8, 12, 0.9)',
    zIndex: 1,
  },

  // Scanlines - horizontal lines
  scanlines: {
    position: 'absolute',
    inset: 0,
    background: `repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0, 0, 0, 0.35) 2px,
      rgba(0, 0, 0, 0.35) 4px
    )`,
    pointerEvents: 'none',
    zIndex: 10,
  },

  // Vignette - darkened edges  
  vignette: {
    position: 'absolute',
    inset: 0,
    background: `radial-gradient(
      ellipse at center,
      transparent 30%,
      rgba(0, 0, 0, 0.5) 70%,
      rgba(0, 0, 0, 0.85) 100%
    )`,
    pointerEvents: 'none',
    zIndex: 11,
  },

  // Static noise
  static: {
    position: 'absolute',
    inset: 0,
    backgroundColor: '#1a1a1a',
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
    opacity: 0.9,
    zIndex: 20,
  },

  textContainer: {
    position: 'absolute',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '8%',
    zIndex: 5,
  },

  // Phosphor glow text
  manifestoText: {
    fontFamily: "'VT323', 'Courier New', monospace",
    fontSize: 'clamp(1rem, 2.5vw, 1.75rem)',
    fontWeight: 400,
    color: '#c0f4c0',
    textAlign: 'center',
    lineHeight: 1.5,
    margin: 0,
    textShadow: `
      0 0 4px #c0f4c0,
      0 0 8px #c0f4c0,
      0 0 16px #4ade80,
      0 0 32px #22c55e,
      0 0 48px rgba(34, 197, 94, 0.4)
    `,
  },

  channelIndicator: {
    position: 'absolute',
    top: '6%',
    right: '6%',
    fontFamily: "'VT323', 'Courier New', monospace",
    fontSize: 'clamp(0.7rem, 1.5vw, 1rem)',
    color: '#c0f4c0',
    textShadow: '0 0 4px #c0f4c0, 0 0 8px #4ade80',
    zIndex: 15,
    opacity: 0.85,
  },

  instructions: {
    marginTop: '1.5rem',
    fontFamily: "'Space Mono', monospace",
    fontSize: '0.8rem',
    color: '#555',
    letterSpacing: '0.1em',
  },
};
