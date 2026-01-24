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
// CONFIGURATION
// ============================================
const DEBUG = true; // Red border on screen area

// Screen position as % of the TV container
// Adjust these until the red box sits inside the glass
const SCREEN_TOP = 17;
const SCREEN_LEFT = 10;
const SCREEN_WIDTH = 50;
const SCREEN_HEIGHT = 53;

// TV aspect ratio (measure your image: width / height)
// Your TV image looks roughly 1.35:1
const TV_ASPECT_RATIO = 1.35;

export function TVHero() {
  const [currentChannel, setCurrentChannel] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const [showStatic, setShowStatic] = useState(false);

  const tuneChannel = useCallback((direction: 'up' | 'down') => {
    setShowStatic(true);
    setIsGlitching(true);
    
    setTimeout(() => {
      setCurrentChannel((prev) => {
        if (direction === 'up') return prev < CHANNELS.length - 1 ? prev + 1 : 0;
        return prev > 0 ? prev - 1 : CHANNELS.length - 1;
      });
      setShowStatic(false);
    }, 150);

    setTimeout(() => setIsGlitching(false), 300);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') tuneChannel('up');
      if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') tuneChannel('down');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [tuneChannel]);

  return (
    <>
      <div
        style={{
          // THE TV IS THE CONTAINER - background image, not <img>
          width: '100%',
          maxWidth: '700px',
          aspectRatio: TV_ASPECT_RATIO,
          backgroundImage: `url(${tvImage})`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          position: 'relative',
          margin: '0 auto',
        }}
      >
        {/* Screen area - now INSIDE the TV container */}
        <div
          style={{
            position: 'absolute',
            top: `${SCREEN_TOP}%`,
            left: `${SCREEN_LEFT}%`,
            width: `${SCREEN_WIDTH}%`,
            height: `${SCREEN_HEIGHT}%`,
            borderRadius: '4px',
            overflow: 'hidden',
            border: DEBUG ? '2px solid red' : 'none',
          }}
        >
          {/* Dark background */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 10, 15, 0.92)',
              zIndex: 1,
            }}
          />

          {/* Scanlines */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgba(0, 0, 0, 0.4) 2px,
                rgba(0, 0, 0, 0.4) 4px
              )`,
              pointerEvents: 'none',
              zIndex: 10,
            }}
          />

          {/* Vignette */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `radial-gradient(
                ellipse at center,
                transparent 25%,
                rgba(0, 0, 0, 0.5) 65%,
                rgba(0, 0, 0, 0.9) 100%
              )`,
              pointerEvents: 'none',
              zIndex: 11,
            }}
          />

          {/* Static on channel change */}
          {showStatic && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: '#222',
                opacity: 0.85,
                zIndex: 20,
              }}
            />
          )}

          {/* Text */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '10%',
              zIndex: 5,
              animation: isGlitching ? 'tvGlitch 0.3s ease-in-out' : 'none',
            }}
          >
            <p
              style={{
                fontFamily: "'VT323', 'Courier New', monospace",
                fontSize: 'clamp(0.85rem, 2vw, 1.5rem)',
                fontWeight: 400,
                color: '#b8f4b8',
                textAlign: 'center',
                lineHeight: 1.5,
                margin: 0,
                textShadow: `
                  0 0 4px #b8f4b8,
                  0 0 8px #b8f4b8,
                  0 0 15px #4ade80,
                  0 0 30px #22c55e,
                  0 0 45px rgba(34, 197, 94, 0.4)
                `,
              }}
            >
              {CHANNELS[currentChannel]}
            </p>
          </div>

          {/* Channel badge */}
          <div
            style={{
              position: 'absolute',
              top: '6%',
              right: '6%',
              fontFamily: "'VT323', monospace",
              fontSize: 'clamp(0.6rem, 1vw, 0.85rem)',
              color: '#b8f4b8',
              textShadow: '0 0 4px #b8f4b8, 0 0 8px #4ade80',
              zIndex: 15,
              opacity: 0.8,
            }}
          >
            CH {String(currentChannel + 1).padStart(2, '0')}
          </div>
        </div>
      </div>

      {/* Keyframe animation */}
      <style>{`
        @keyframes tvGlitch {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
        }
      `}</style>
    </>
  );
}

export default TVHero;
