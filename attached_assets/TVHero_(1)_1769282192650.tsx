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
const DEBUG = true; // Red border to see screen bounds - set false when done

// Screen position as % of TV image (adjust these to fit your TV)
const SCREEN_TOP = 19;
const SCREEN_LEFT = 11;
const SCREEN_WIDTH = 49;
const SCREEN_HEIGHT = 50;

export default function TVHero() {
  const [currentChannel, setCurrentChannel] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const [showStatic, setShowStatic] = useState(false);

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
    <div className="tv-hero-container">
      {/* Single unified TV unit */}
      <div className="tv-unit">
        {/* TV image as the sizing reference */}
        <img src={tvImage} alt="CRT Television" className="tv-image" />
        
        {/* Screen overlay - lives inside the TV unit, positions relative to image */}
        <div 
          className="screen-area"
          style={{
            top: `${SCREEN_TOP}%`,
            left: `${SCREEN_LEFT}%`,
            width: `${SCREEN_WIDTH}%`,
            height: `${SCREEN_HEIGHT}%`,
            border: DEBUG ? '2px solid red' : 'none',
          }}
        >
          {/* CRT effect layers */}
          <div className="screen-bg" />
          <div className="scanlines" />
          <div className="vignette" />
          {showStatic && <div className="static-noise" />}
          
          {/* Content */}
          <div className={`text-wrapper ${isGlitching ? 'glitch' : ''}`}>
            <p className="manifesto-text">{CHANNELS[currentChannel]}</p>
          </div>
          
          <div className="channel-badge">CH {String(currentChannel + 1).padStart(2, '0')}</div>
        </div>
      </div>

      <p className="tune-hint">↑ ↓ to tune</p>
      
      {/* Inline styles to keep everything in one file */}
      <style>{`
        .tv-hero-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: #0a0a0a;
          padding: 2rem;
        }
        
        /* THE KEY: tv-unit is position:relative, image sets the size */
        .tv-unit {
          position: relative;
          display: inline-block;
          line-height: 0; /* removes gap under image */
        }
        
        .tv-image {
          display: block;
          max-width: 100%;
          max-height: 75vh;
          width: auto;
          height: auto;
        }
        
        /* Screen area positions RELATIVE to tv-unit (same size as image) */
        .screen-area {
          position: absolute;
          overflow: hidden;
          border-radius: 4px;
        }
        
        .screen-bg {
          position: absolute;
          inset: 0;
          background: rgba(0, 10, 15, 0.92);
          z-index: 1;
        }
        
        .scanlines {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 0, 0, 0.4) 2px,
            rgba(0, 0, 0, 0.4) 4px
          );
          pointer-events: none;
          z-index: 10;
        }
        
        .vignette {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            ellipse at center,
            transparent 25%,
            rgba(0, 0, 0, 0.5) 65%,
            rgba(0, 0, 0, 0.9) 100%
          );
          pointer-events: none;
          z-index: 11;
        }
        
        .static-noise {
          position: absolute;
          inset: 0;
          background: #222;
          opacity: 0.85;
          z-index: 20;
          animation: staticFlicker 0.1s steps(3) infinite;
        }
        
        .text-wrapper {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 10%;
          z-index: 5;
        }
        
        .text-wrapper.glitch {
          animation: glitch 0.3s ease-in-out;
        }
        
        .manifesto-text {
          font-family: 'VT323', 'Courier New', monospace;
          font-size: clamp(0.9rem, 2.2vw, 1.6rem);
          font-weight: 400;
          color: #b8f4b8;
          text-align: center;
          line-height: 1.5;
          margin: 0;
          text-shadow:
            0 0 4px #b8f4b8,
            0 0 8px #b8f4b8,
            0 0 15px #4ade80,
            0 0 30px #22c55e,
            0 0 45px rgba(34, 197, 94, 0.4);
        }
        
        .channel-badge {
          position: absolute;
          top: 6%;
          right: 6%;
          font-family: 'VT323', monospace;
          font-size: clamp(0.65rem, 1.2vw, 0.9rem);
          color: #b8f4b8;
          text-shadow: 0 0 4px #b8f4b8, 0 0 8px #4ade80;
          z-index: 15;
          opacity: 0.8;
        }
        
        .tune-hint {
          margin-top: 1.5rem;
          font-family: 'Space Mono', monospace;
          font-size: 0.75rem;
          color: #444;
          letter-spacing: 0.1em;
        }
        
        @keyframes glitch {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
        }
        
        @keyframes staticFlicker {
          0%, 100% { opacity: 0.8; }
          50% { opacity: 0.9; }
        }
      `}</style>
    </div>
  );
}
