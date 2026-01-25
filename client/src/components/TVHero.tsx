import { useState, useRef, useEffect, useCallback } from 'react';
import tvImage from '../assets/tv-hero-flat.jpg';

const EDITOR_MODE = false; // Set to TRUE to re-enable position editor
const KNOB_DEBUG = false; // Set to TRUE to see the knob click zone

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

const TV_ASPECT_RATIO = 1.35;

// Locked-in position values
const SCREEN_POS = { top: 41.7, left: 35.8, width: 23.7, height: 25.8 };
const SCREEN_TRANSFORM = { x: 4, y: 1.5, p: 570 };

interface TVHeroProps {
  onEnter?: () => void;
}

export function TVHero({ onEnter }: TVHeroProps) {
  const [currentChannel, setCurrentChannel] = useState(7); // Start on "Truth over tradition"
  const [isGlitching, setIsGlitching] = useState(false);
  const [showStatic, setShowStatic] = useState(false);
  const [isRolling, setIsRolling] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [hasTunedAway, setHasTunedAway] = useState(false);

  // Editor state - Position
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(SCREEN_POS);
  
  // Editor state - Keystone/Perspective
  const [rot, setRot] = useState(SCREEN_TRANSFORM);

  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, top: 0, left: 0, width: 0, height: 0 });

  const handleMouseDown = (e: React.MouseEvent, type: 'move' | 'resize') => {
    if (!EDITOR_MODE) return;
    e.preventDefault();
    e.stopPropagation();
    
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      top: pos.top,
      left: pos.left,
      width: pos.width,
      height: pos.height
    };

    if (type === 'move') setIsDragging(true);
    if (type === 'resize') setIsResizing(true);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging && !isResizing) return;
      if (!containerRef.current) return;

      const parentRect = containerRef.current.parentElement?.getBoundingClientRect();
      if (!parentRect) return;

      const deltaXPercent = ((e.clientX - dragStart.current.x) / parentRect.width) * 100;
      const deltaYPercent = ((e.clientY - dragStart.current.y) / parentRect.height) * 100;

      if (isDragging) {
        setPos(p => ({
          ...p,
          top: Number((dragStart.current.top + deltaYPercent).toFixed(1)),
          left: Number((dragStart.current.left + deltaXPercent).toFixed(1)),
        }));
      } else if (isResizing) {
        setPos(p => ({
          ...p,
          width: Number((dragStart.current.width + deltaXPercent).toFixed(1)),
          height: Number((dragStart.current.height + deltaYPercent).toFixed(1)),
        }));
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
    };

    if (EDITOR_MODE) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing]);

  const tuneChannel = useCallback((direction: 'up' | 'down') => {
    if (isGlitching) return;
    
    setHasInteracted(true);
    setShowStatic(true);
    setIsGlitching(true);
    setIsRolling(true);
    setShowFlash(true);
    
    setTimeout(() => {
      setCurrentChannel((prev) => {
        const next = direction === 'up' 
          ? (prev < CHANNELS.length - 1 ? prev + 1 : 0)
          : (prev > 0 ? prev - 1 : CHANNELS.length - 1);
        
        // Track if user tunes away from channel 7
        if (prev === 7 && next !== 7) {
          setHasTunedAway(true);
        }
        return next;
      });
    }, 200);

    setTimeout(() => {
      setShowStatic(false);
      setIsRolling(false);
      setIsGlitching(false);
      setShowFlash(false);
    }, 600);
  }, [isGlitching]);

  // Auto-enter when returning to "Truth over tradition" (channel 7)
  useEffect(() => {
    if (hasTunedAway && currentChannel === 7 && onEnter) {
      const timer = setTimeout(() => {
        onEnter();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentChannel, hasTunedAway, onEnter]);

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
          maxWidth: 'none',
          aspectRatio: TV_ASPECT_RATIO,
          backgroundImage: `url(${tvImage})`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center',
          position: 'relative',
          marginTop: '-18vh',
          maskImage: 'radial-gradient(circle at 50% 40%, black 30%, transparent 85%)',
          WebkitMaskImage: 'radial-gradient(circle at 50% 40%, black 30%, transparent 85%)',
        }}
      >
        <div
          ref={containerRef}
          className="crt-screen"
          style={{
            position: 'absolute',
            zIndex: 60,
            top: `${pos.top}%`,
            left: `${pos.left}%`,
            width: `${pos.width}%`,
            height: `${pos.height}%`,
            borderRadius: '5%',
            backgroundColor: 'transparent',
            boxShadow: 'inset 0 0 50px rgba(0,0,0,0.9)',
            overflow: 'hidden',
            transform: `perspective(${rot.p}px) rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
            transformStyle: 'preserve-3d',
            cursor: EDITOR_MODE ? 'grab' : 'default',
            border: EDITOR_MODE ? '1px dashed #0f0' : 'none',
            background: EDITOR_MODE ? 'rgba(0, 255, 0, 0.1)' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onMouseDown={(e) => handleMouseDown(e, 'move')}
        >
          {EDITOR_MODE && (
            <div
              className="resize-handle"
              onMouseDown={(e) => handleMouseDown(e, 'resize')}
              style={{
                position: 'absolute',
                bottom: -5,
                right: -5,
                width: '20px',
                height: '20px',
                background: '#0f0',
                cursor: 'nwse-resize',
                zIndex: 100,
                borderRadius: '50%',
              }}
            />
          )}

          <div className="screen-bg" />
          <div className="scanlines" />
          <div className="vignette" />
          
          {showStatic && <div className="static-noise" />}
          {showFlash && <div className="white-flash" />}

          <div className={`text-wrapper ${isGlitching ? 'glitch' : ''} ${isRolling ? 'rolling' : ''}`}>
            <p className="crt-text">{CHANNELS[currentChannel]}</p>
          </div>

        </div>

        {/* Invisible Knob Hotspot - click to tune */}
        <div 
          className={`knob-hotspot ${KNOB_DEBUG ? 'debug' : ''}`}
          onClick={() => tuneChannel('up')}
          onContextMenu={(e) => { e.preventDefault(); tuneChannel('down'); }}
          title="Click to tune (right-click for previous)"
          data-testid="knob-hotspot"
        />

        {/* Interaction Hint - disappears after first use */}
        {!hasInteracted && (
          <div className="interaction-hint">
            ← CLICK DIAL TO TUNE →
          </div>
        )}
      </div>

      <div className="controls">
        <button
          onClick={() => tuneChannel('down')}
          className="tune-btn"
          data-testid="button-tune"
        >
          TUNE
        </button>
        
        <button
          onClick={onEnter}
          className="enter-btn"
          data-testid="button-enter-signal"
        >
          Enter the Signal
        </button>
      </div>

      <p className="hint">arrows to tune</p>

      {EDITOR_MODE && (
        <div className="editor-panel">
          <div className="header">KEYSTONE EDITOR</div>
          
          <div className="section">
            <label>Position</label>
            <small>Drag box to move, corner to resize</small>
          </div>

          <div className="section">
            <label>Tilt X (Vertical Shape)</label>
            <input 
              type="range" 
              min="-20" 
              max="20" 
              step="0.5" 
              value={rot.x} 
              onChange={(e) => setRot({...rot, x: Number(e.target.value)})} 
            />
            <span>{rot.x}°</span>
          </div>

          <div className="section">
            <label>Tilt Y (Horizontal Shape)</label>
            <input 
              type="range" 
              min="-20" 
              max="20" 
              step="0.5" 
              value={rot.y} 
              onChange={(e) => setRot({...rot, y: Number(e.target.value)})} 
            />
            <span>{rot.y}°</span>
          </div>

          <div className="section">
            <label>Depth (Perspective)</label>
            <input 
              type="range" 
              min="300" 
              max="1500" 
              step="10" 
              value={rot.p} 
              onChange={(e) => setRot({...rot, p: Number(e.target.value)})} 
            />
            <span>{rot.p}px</span>
          </div>

          <div className="code-block">
            <strong>COPY THIS CSS:</strong>
            <textarea 
              readOnly 
              value={`top: ${pos.top}%;
left: ${pos.left}%;
width: ${pos.width}%;
height: ${pos.height}%;
transform: perspective(${rot.p}px) rotateX(${rot.x}deg) rotateY(${rot.y}deg);`} 
            />
          </div>
        </div>
      )}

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
          cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='18' viewBox='0 0 12 18'%3E%3Crect x='0' y='0' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='3' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='3' y='3' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='6' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='3' y='6' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='6' y='6' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='9' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='6' y='9' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='12' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='9' y='9' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='15' width='3' height='3' fill='%23E8846B'/%3E%3C/svg%3E") 0 0, auto !important;
        }

        .tv-hero-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 15vh;
          background: linear-gradient(to bottom, #000 20%, transparent 100%);
          pointer-events: none;
          z-index: 20;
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

        .knob-hotspot {
          position: absolute;
          z-index: 100;
          cursor: pointer;
          /* Position aligned with screen, moved up 20% and cinched 20% */
          top: 31.8%;
          left: 62%;
          width: 6.4%;
          height: 24%;
        }

        .knob-hotspot:active {
          transform: scale(0.98);
        }

        .knob-hotspot.debug {
          background: rgba(255, 0, 0, 0.5);
        }

        .knob-hotspot::before {
          content: '';
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(78, 205, 196, 0.4) 0%, transparent 70%);
          animation: knobPulse 2.5s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes knobPulse {
          0%, 100% { 
            opacity: 0.3; 
            transform: scale(0.9);
          }
          50% { 
            opacity: 0.7; 
            transform: scale(1.1);
          }
        }

        .interaction-hint {
          position: absolute;
          bottom: 32%;
          left: 50%;
          transform: translateX(-50%);
          font-family: 'Courier New', monospace;
          font-size: 10px;
          letter-spacing: 2px;
          color: #4ECDC4;
          opacity: 0.7;
          text-shadow: 0 0 5px #4ECDC4;
          pointer-events: none;
          z-index: 90;
          animation: hintBlink 2s infinite;
        }

        @keyframes hintBlink {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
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
          user-select: none;
        }

        .text-wrapper.glitch {
          animation: tvGlitch 0.3s ease-in-out;
        }

        .crt-text {
          font-family: 'STIX Two Text', Georgia, serif;
          font-weight: 600;
          font-style: italic;
          font-size: clamp(16px, 2.4vw, 32px);
          line-height: 1.3;
          text-align: center;
          margin: 0;
          background: linear-gradient(135deg, #4ECDC4 0%, #E8846B 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 8px rgba(78, 205, 196, 0.6)) drop-shadow(0 0 20px rgba(78, 205, 196, 0.3));
        }

        .controls {
          position: absolute;
          bottom: 8%;
          z-index: 60;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          font-family: 'Courier New', monospace;
          text-transform: uppercase;
          letter-spacing: 3px;
        }

        .tune-btn {
          background: transparent;
          border: none;
          color: #444;
          font-family: 'Courier New', monospace;
          font-size: 12px;
          letter-spacing: 3px;
          text-transform: uppercase;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .tune-btn::before {
          content: '<';
          opacity: 0.5;
          transition: all 0.3s;
        }

        .tune-btn::after {
          content: '>';
          opacity: 0.5;
          transition: all 0.3s;
        }

        .tune-btn:hover {
          color: #aaffaa;
          text-shadow: 0 0 8px rgba(51, 255, 51, 0.6);
        }

        .tune-btn:hover::before {
          transform: translateX(-5px);
          opacity: 1;
          color: #aaffaa;
        }

        .tune-btn:hover::after {
          transform: translateX(5px);
          opacity: 1;
          color: #aaffaa;
        }

        .enter-btn {
          background: transparent;
          border: none;
          border-bottom: 1px solid transparent;
          padding-bottom: 5px;
          font-family: 'Courier New', monospace;
          font-size: 14px;
          letter-spacing: 3px;
          text-transform: uppercase;
          color: #666;
          cursor: pointer;
          transition: all 0.5s;
        }

        .enter-btn:hover {
          color: #fff;
          border-color: #3f3;
          text-shadow: 0 0 10px #3f3;
        }

        .hint {
          margin-top: 0.5rem;
          font-family: 'Courier New', monospace;
          font-size: 10px;
          color: #333;
          letter-spacing: 2px;
          text-transform: uppercase;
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
          0% { filter: drop-shadow(0 0 8px rgba(78, 205, 196, 0.6)) drop-shadow(0 0 20px rgba(78, 205, 196, 0.3)); opacity: 1; }
          50% { filter: drop-shadow(0 0 4px rgba(78, 205, 196, 0.4)) drop-shadow(0 0 12px rgba(78, 205, 196, 0.2)); opacity: 0.9; }
          100% { filter: drop-shadow(0 0 8px rgba(78, 205, 196, 0.6)) drop-shadow(0 0 20px rgba(78, 205, 196, 0.3)); opacity: 1; }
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
          animation: textGlow 4s infinite ease-in-out;
        }

        .editor-panel {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background: #000;
          color: #0f0;
          padding: 15px;
          border: 1px solid #0f0;
          z-index: 9999;
          font-family: monospace;
          border-radius: 8px;
          width: 280px;
        }

        .editor-panel .header {
          font-weight: bold;
          border-bottom: 1px solid #333;
          margin-bottom: 10px;
          padding-bottom: 5px;
          color: white;
        }

        .editor-panel .section {
          margin-bottom: 12px;
          display: flex;
          flex-direction: column;
        }

        .editor-panel label {
          font-size: 11px;
          color: #888;
          text-transform: uppercase;
          margin-bottom: 4px;
        }

        .editor-panel small {
          font-size: 10px;
          color: #555;
        }

        .editor-panel input[type=range] {
          width: 100%;
          cursor: pointer;
          accent-color: #0f0;
        }

        .editor-panel span {
          font-size: 12px;
          text-align: right;
          color: #fff;
        }

        .editor-panel .code-block {
          margin-top: 15px;
          border-top: 1px solid #333;
          padding-top: 10px;
        }

        .editor-panel .code-block strong {
          font-size: 10px;
          color: #888;
        }

        .editor-panel textarea {
          width: 100%;
          height: 100px;
          background: #111;
          color: #ccc;
          border: none;
          font-size: 11px;
          font-family: monospace;
          margin-top: 5px;
          padding: 5px;
          resize: none;
        }
      `}</style>
    </div>
  );
}

export default TVHero;
