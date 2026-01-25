import { useState, useEffect, useCallback } from 'react';
import tvImage from '../assets/tv-hero-flat.jpg';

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

const DEBUG = false;

const SCREEN_TOP = 36;
const SCREEN_LEFT = 37;
const SCREEN_WIDTH = 26;
const SCREEN_HEIGHT = 28;
const TV_ASPECT_RATIO = 1.35;

interface TVHeroProps {
  onEnter?: () => void;
}

export function TVHero({ onEnter }: TVHeroProps) {
  const [currentChannel, setCurrentChannel] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const [showStatic, setShowStatic] = useState(false);
  const [isRolling, setIsRolling] = useState(false);
  const [showFlash, setShowFlash] = useState(false);

  const tuneChannel = useCallback((direction: 'up' | 'down') => {
    if (isGlitching) return; // Prevent spam
    
    // 1. Start Chaos
    setShowStatic(true);
    setIsGlitching(true);
    setIsRolling(true);
    setShowFlash(true);
    
    // 2. Change Channel mid-chaos (after 200ms)
    setTimeout(() => {
      setCurrentChannel((prev) => {
        if (direction === 'up') return prev < CHANNELS.length - 1 ? prev + 1 : 0;
        return prev > 0 ? prev - 1 : CHANNELS.length - 1;
      });
    }, 200);

    // 3. Lock Signal (after 600ms total)
    setTimeout(() => {
      setShowStatic(false);
      setIsRolling(false);
      setIsGlitching(false);
      setShowFlash(false);
    }, 600);
  }, [isGlitching]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') tuneChannel('up');
      if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') tuneChannel('down');
      if (e.key === 'Enter' && onEnter) onEnter();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [tuneChannel, onEnter]);

  return (
    <div className="tv-hero-container">
      <div 
        className="tv-unit"
        style={{
          width: '100vw',
          maxWidth: '1400px',
          aspectRatio: TV_ASPECT_RATIO,
          backgroundImage: `url(${tvImage})`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          position: 'relative',
          margin: '0 auto',
          maskImage: 'radial-gradient(circle at center, black 30%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 70%)',
        }}
      >
        <div
          className="crt-screen"
          style={{
            position: 'absolute',
            top: `${SCREEN_TOP}%`,
            left: `${SCREEN_LEFT}%`,
            width: `${SCREEN_WIDTH}%`,
            height: `${SCREEN_HEIGHT}%`,
            borderRadius: '5%',
            backgroundColor: 'transparent',
            boxShadow: 'inset 0 0 50px rgba(0,0,0,0.9)',
            overflow: 'hidden',
            border: DEBUG ? '2px solid red' : 'none',
          }}
        >
          <div className="screen-bg" />
          <div className="scanlines" />
          <div className="vignette" />
          
          {showStatic && <div className="static-noise" />}
          {showFlash && <div className="white-flash" />}

          <div className={`text-wrapper ${isGlitching ? 'glitch' : ''} ${isRolling ? 'rolling' : ''}`}>
            <p className="crt-text">{CHANNELS[currentChannel]}</p>
          </div>

          <div className="channel-badge">
            CH {String(currentChannel + 1).padStart(2, '0')}
          </div>
        </div>
      </div>

      <p className="channel-display">CH {String(currentChannel + 1).padStart(2, '0')}</p>

      <div className="controls">
        <button
          onClick={() => tuneChannel('down')}
          className="tune-btn"
          data-testid="button-tune"
        >
          ◀ TUNE ▶
        </button>
        
        <button
          onClick={onEnter}
          className="enter-btn"
          data-testid="button-enter-signal"
        >
          ENTER THE SIGNAL →
        </button>
      </div>

      <p className="hint">↑ ↓ to tune</p>

      <style>{`
        .tv-hero-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: #000;
          padding: 2rem;
          padding-bottom: 5vh;
          overflow: hidden;
          position: relative;
        }

        .tv-hero-container::after {
          content: '';
          position: absolute;
          inset: 0;
          background: radial-gradient(
            circle at center, 
            transparent 50%, 
            black 100%
          );
          pointer-events: none;
          z-index: 50;
        }

        .screen-bg {
          position: absolute;
          inset: 0;
          background-color: transparent;
          z-index: 1;
        }

        .scanlines {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            rgba(18, 16, 16, 0) 50%, 
            rgba(0, 0, 0, 0.25) 50%
          );
          background-size: 100% 3px;
          pointer-events: none;
          z-index: 10;
        }

        .vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            circle, 
            rgba(0,0,0,0) 40%, 
            rgba(0,0,0,0.9) 95%
          );
          pointer-events: none;
          z-index: 11;
        }

        .static-noise {
          position: absolute;
          inset: 0;
          background-color: #e0e0e0;
          background-image: repeating-radial-gradient(circle, #000 0, transparent 2px);
          background-size: 6px 4px;
          animation: noise 0.05s infinite linear;
          opacity: 0.8;
          mix-blend-mode: hard-light;
          z-index: 20;
        }

        @keyframes noise {
          0% { background-position: 0 0; }
          100% { background-position: 4px 4px; }
        }

        .text-wrapper {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 12%;
          z-index: 5;
        }

        .text-wrapper.glitch {
          animation: tvGlitch 0.3s ease-in-out;
        }

        .crt-text {
          font-family: 'Courier New', Courier, monospace;
          font-weight: bold;
          font-size: clamp(10px, 1.8vw, 20px);
          line-height: 1.5;
          text-align: center;
          margin: 0;
          color: #e0ffe0;
          text-shadow: 
            0 0 2px #5cdb5c, 
            0 0 10px #5cdb5c, 
            0 0 20px #00ff41;
          filter: blur(0.6px) contrast(1.2);
          mix-blend-mode: screen;
        }

        .channel-badge {
          position: absolute;
          top: 8%;
          right: 8%;
          font-family: 'VT323', monospace;
          font-size: clamp(0.5rem, 0.9vw, 0.75rem);
          color: #a5ffa5;
          text-shadow: 0 0 4px #5cdb5c;
          z-index: 15;
          opacity: 0.75;
        }

        .channel-display {
          margin-top: 1.5rem;
          font-family: 'Space Mono', monospace;
          font-size: 0.9rem;
          color: #e8e0d5;
          letter-spacing: 0.15em;
        }

        .controls {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }

        .tune-btn {
          font-family: 'Space Mono', monospace;
          font-size: 0.85rem;
          letter-spacing: 0.1em;
          padding: 0.75rem 1.5rem;
          border: 1px solid #e8e0d5;
          background: transparent;
          color: #e8e0d5;
          cursor: pointer;
          transition: background 0.2s;
        }

        .tune-btn:hover {
          background: rgba(232, 224, 213, 0.1);
        }

        .enter-btn {
          font-family: 'Space Mono', monospace;
          font-size: 0.85rem;
          letter-spacing: 0.1em;
          padding: 0.75rem 1.5rem;
          border: 1px solid #4ECDC4;
          background: #4ECDC4;
          color: #0a0908;
          cursor: pointer;
          transition: opacity 0.2s;
        }

        .enter-btn:hover {
          opacity: 0.9;
        }

        .hint {
          margin-top: 1.5rem;
          font-family: 'Space Mono', monospace;
          font-size: 0.75rem;
          color: #555;
          letter-spacing: 0.1em;
        }

        @keyframes tvGlitch {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
        }

        @keyframes verticalRoll {
          0% { transform: translateY(0); }
          100% { transform: translateY(-100%); }
        }

        @keyframes whiteNoiseFlash {
          0% { opacity: 0; }
          10% { opacity: 1; }
          50% { opacity: 0.8; }
          100% { opacity: 0; }
        }

        @keyframes textGlow {
          0% { text-shadow: 0 0 4px #3f3, 0 0 15px #3f3; opacity: 1; }
          50% { text-shadow: 0 0 2px #2d2, 0 0 8px #2d2; opacity: 0.85; }
          100% { text-shadow: 0 0 4px #3f3, 0 0 15px #3f3; opacity: 1; }
        }

        .text-wrapper.rolling {
          animation: verticalRoll 0.2s linear infinite;
          filter: blur(4px) contrast(2);
          opacity: 0.7;
        }

        .white-flash {
          position: absolute;
          inset: 0;
          background: white;
          animation: whiteNoiseFlash 0.2s ease-out forwards;
          z-index: 25;
        }

        .crt-text {
          animation: textGlow 4s infinite;
        }
      `}</style>
    </div>
  );
}

export default TVHero;
