import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Link } from 'wouter';
import tvImage from '../assets/tv-hero-flat.jpg';
import tuneSound from '../assets/tv-static.mp3';
import enterSound from '../assets/seinfeld-bass.mp3';
import logoImage from '@assets/Frame_1321317143_1770693622533.png';
import { getSoundEnabled } from './SoundToggle';

const EDITOR_MODE = false; // Set to TRUE to re-enable position editor
const KNOB_DEBUG = false; // Set to TRUE to see the knob click zone

// Channel content with accent markers and transition personalities
// transition types: quick, slow, glitchy, smooth, dramatic, choppy, dreamy, crisp
const CHANNELS = [
  { 
    text: "Our industry doesn't need another rebrand.",
    accents: [],
    transition: { type: 'smooth', staticDuration: 400, textEntrance: 'fade' }
  },
  { 
    text: "It needs a correction.",
    accents: [{ word: "correction", style: "pulse" }],
    transition: { type: 'quick', staticDuration: 200, textEntrance: 'snap' }
  },
  { 
    text: "We gave in to vanity metrics, lazy briefs, and outdated business models.",
    accents: [
      { word: "vanity metrics", style: "flicker" },
      { word: "lazy briefs", style: "flicker" }
    ],
    transition: { type: 'glitchy', staticDuration: 600, textEntrance: 'scramble' }
  },
  { 
    text: "A new signal is hiding in plain sight.",
    accents: [{ word: "signal", style: "glow" }],
    transition: { type: 'dreamy', staticDuration: 500, textEntrance: 'bloom' }
  },
  { 
    text: "Call it GEO, AEO, SEO.\nWho cares.",
    accents: [{ word: "Who cares.", style: "attitude" }],
    transition: { type: 'choppy', staticDuration: 300, textEntrance: 'shake' }
  },
  { 
    text: "It's a cheat code for precision and resonance.",
    accents: [{ word: "cheat code", style: "glitch" }],
    transition: { type: 'glitchy', staticDuration: 450, textEntrance: 'glitch' }
  },
  { 
    text: "An inciting incident for a comms industry ready for change.",
    accents: [{ word: "inciting incident", style: "surge" }],
    transition: { type: 'dramatic', staticDuration: 700, textEntrance: 'surge' }
  },
  { 
    text: "Truth over tradition.",
    accents: [{ word: "Truth", style: "hero" }, { word: "tradition", style: "fade" }],
    transition: { type: 'crisp', staticDuration: 350, textEntrance: 'reveal' }
  },
];

// Render text with accented words
function renderChannelText(channel: typeof CHANNELS[0]) {
  if (channel.accents.length === 0) {
    return <span>{channel.text}</span>;
  }
  
  let result: (string | JSX.Element)[] = [];
  let remainingText = channel.text;
  let keyIndex = 0;
  
  // Sort accents by their position in the text
  const sortedAccents = [...channel.accents].sort((a, b) => 
    channel.text.indexOf(a.word) - channel.text.indexOf(b.word)
  );
  
  for (const accent of sortedAccents) {
    const index = remainingText.indexOf(accent.word);
    if (index === -1) continue;
    
    // Add text before the accent
    if (index > 0) {
      result.push(remainingText.substring(0, index));
    }
    
    // Add the accented word
    result.push(
      <span key={keyIndex++} className={`accent-${accent.style}`}>
        {accent.word}
      </span>
    );
    
    // Update remaining text
    remainingText = remainingText.substring(index + accent.word.length);
  }
  
  // Add any remaining text
  if (remainingText) {
    result.push(remainingText);
  }
  
  return <>{result}</>;
}

const TV_ASPECT_RATIO = 1.35;

// Locked-in position values
const SCREEN_POS = { top: 41.7, left: 35.8, width: 23.7, height: 25.8 };
const SCREEN_TRANSFORM = { x: 4, y: 1.5, p: 570 };

interface TVHeroProps {
  onEnter?: (skipped?: boolean) => void;
}

export function TVHero({ onEnter }: TVHeroProps) {
  const [currentChannel, setCurrentChannel] = useState(0); // Start on first channel, "Truth over tradition" is the destination
  const [isGlitching, setIsGlitching] = useState(false);
  const [showStatic, setShowStatic] = useState(false);
  const [isRolling, setIsRolling] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [hasTunedAway, setHasTunedAway] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [textEntrance, setTextEntrance] = useState<string>('fade');
  const [isEntering, setIsEntering] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [zoomComplete, setZoomComplete] = useState(false);

  // Preload TV image
  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setImageLoaded(true);
      // After zoom animation (3.5s), enable the antenna sway
      setTimeout(() => setZoomComplete(true), 3600);
    };
    img.src = tvImage;
  }, []);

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

  // Bass riff when entering the main site
  const playEnterSound = useCallback(async () => {
    if (!getSoundEnabled()) return;
    
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const response = await fetch(enterSound);
      const arrayBuffer = await response.arrayBuffer();
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
      
      const source = audioContext.createBufferSource();
      const gainNode = audioContext.createGain();
      
      source.buffer = audioBuffer;
      source.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      // Full bass riff energy
      gainNode.gain.value = 0.5;
      
      source.start(0);
      
      // Let it play through naturally
      source.onended = () => {
        audioContext.close();
      };
    } catch (e) {
      // Silent fail - entering works without sound
    }
  }, []);

  const tuneChannel = useCallback((direction: 'up' | 'down') => {
    if (isGlitching) return;
    
    // If at channel 7 and trying to tune up, enter the site instead of looping
    if (currentChannel === 7 && direction === 'up' && onEnter) {
      playEnterSound();
      onEnter();
      return;
    }
    
    // If at channel 0 and trying to tune down, do nothing (no wrap)
    if (currentChannel === 0 && direction === 'down') {
      return;
    }
    
    // Calculate next channel to get its transition settings
    const nextChannel = direction === 'up' 
      ? Math.min(currentChannel + 1, CHANNELS.length - 1)
      : Math.max(currentChannel - 1, 0);
    
    const transition = CHANNELS[nextChannel].transition;
    const staticDuration = transition.staticDuration;
    
    // Play static sound with unique audio personality per channel
    // Sound duration matches the dial turn - dies when static clears
    const playChannelAudio = async () => {
      if (!getSoundEnabled()) return;
      
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const response = await fetch(tuneSound);
        const arrayBuffer = await response.arrayBuffer();
        const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
        
        const source = audioContext.createBufferSource();
        const gainNode = audioContext.createGain();
        
        source.buffer = audioBuffer;
        source.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Each transition type has unique audio characteristics
        const audioSettings: Record<string, { volume: number; rate: number }> = {
          'smooth': { volume: 0.25, rate: 1.0 },    // Normal, clean
          'quick': { volume: 0.25, rate: 1.4 },     // High-pitched chirp
          'glitchy': { volume: 0.4, rate: 0.85 },   // Heavier, degraded
          'dreamy': { volume: 0.18, rate: 0.7 },    // Low, ethereal
          'choppy': { volume: 0.35, rate: 1.2 },    // Quick, nervous
          'dramatic': { volume: 0.45, rate: 0.65 }, // Deep rumble
          'crisp': { volume: 0.3, rate: 1.15 },     // Bright, articulate
        };
        
        const settings = audioSettings[transition.type] || { volume: 0.3, rate: 1.0 };
        
        gainNode.gain.value = settings.volume;
        source.playbackRate.value = settings.rate;
        
        source.start(0);
        
        // Cut audio when static clears - sound dies with the dial turn
        const fadeOutTime = staticDuration * 0.7; // Match when static clears
        setTimeout(() => {
          // Quick fade out instead of abrupt cut
          gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.08);
          setTimeout(() => {
            source.stop();
            audioContext.close();
          }, 100);
        }, fadeOutTime);
        
      } catch (e) {
        // Fallback to simple audio if Web Audio API fails
        const audio = new Audio(tuneSound);
        audio.volume = 0.3;
        audio.play().catch(() => {});
      }
    };
    
    playChannelAudio();
    
    setHasInteracted(true);
    setShowStatic(true);
    setIsGlitching(true);
    setTextEntrance(transition.textEntrance);
    setIsEntering(false);
    
    // Different effects based on transition type
    const shouldRoll = ['glitchy', 'dramatic', 'choppy'].includes(transition.type);
    const shouldFlash = ['quick', 'glitchy', 'crisp', 'dramatic'].includes(transition.type);
    
    if (shouldRoll) setIsRolling(true);
    if (shouldFlash) setShowFlash(true);
    
    // Change channel partway through static
    setTimeout(() => {
      setCurrentChannel(nextChannel);
      
      // Track if user tunes away from channel 7
      if (currentChannel === 7 && nextChannel !== 7) {
        setHasTunedAway(true);
      }
    }, staticDuration * 0.4);

    // Clear static effects
    setTimeout(() => {
      setShowStatic(false);
      setIsRolling(false);
      setShowFlash(false);
    }, staticDuration * 0.7);
    
    // Trigger text entrance animation
    setTimeout(() => {
      setIsEntering(true);
    }, staticDuration * 0.5);
    
    // Clear glitching state
    setTimeout(() => {
      setIsGlitching(false);
    }, staticDuration);
  }, [isGlitching, currentChannel, onEnter]);

  // Auto-enter when reaching "Truth over tradition" (channel 7) after tuning
  useEffect(() => {
    if (hasInteracted && currentChannel === 7 && onEnter) {
      const timer = setTimeout(() => {
        playEnterSound();
        onEnter();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [currentChannel, hasInteracted, onEnter, playEnterSound]);

  // Auto-tune every 2.5 seconds if user is inactive
  useEffect(() => {
    if (!zoomComplete || isGlitching) return;
    
    const autoTuneTimer = setInterval(() => {
      // Only auto-tune if not currently glitching and not at final channel
      if (!isGlitching && currentChannel < 7) {
        tuneChannel('up');
      }
    }, 3500);
    
    return () => clearInterval(autoTuneTimer);
  }, [zoomComplete, isGlitching, currentChannel, tuneChannel]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') tuneChannel('up');
      if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') tuneChannel('down');
      if (e.key === 'Enter' && onEnter) {
        playEnterSound();
        onEnter();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [tuneChannel, onEnter, playEnterSound]);

  return (
    <div className="tv-hero-container">
      <div 
        className={`tv-unit ${imageLoaded ? 'zoom-in' : ''} ${zoomComplete ? 'sway-enabled' : ''}`}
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
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 35%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 50%, black 35%, transparent 70%)',
          opacity: imageLoaded ? 1 : 0,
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

          <div className={`text-wrapper ${isGlitching ? 'glitch' : ''} ${isRolling ? 'rolling' : ''} ${isEntering ? `entrance-${textEntrance}` : ''}`}>
            <p className="crt-text" data-text={CHANNELS[currentChannel].text}>{renderChannelText(CHANNELS[currentChannel])}</p>
          </div>

        </div>

        {/* Invisible Knob Hotspots - two vertical circles for tuning */}
        <div 
          className={`knob-hotspot knob-hotspot-top ${KNOB_DEBUG ? 'debug' : ''}`}
          onClick={() => tuneChannel('up')}
          title="Click to tune up"
          data-testid="knob-hotspot-top"
        />
        <div 
          className={`knob-hotspot knob-hotspot-bottom ${KNOB_DEBUG ? 'debug' : ''}`}
          onClick={() => tuneChannel('down')}
          title="Click to tune down"
          data-testid="knob-hotspot-bottom"
        />

      </div>{/* end tv-unit */}

      {/* Logo - upper right, pulsing moon presence */}
      <div className="tv-logo-container">
        <img 
          src={logoImage} 
          alt="Wild Signal" 
          className="tv-logo"
          data-testid="logo-tv-hero"
        />
      </div>

      {/* Skip link - upper right */}
      <div className="skip-link" onClick={() => onEnter?.(true)} data-testid="skip-link">
        skip the show
      </div>

      {/* Bottom fade to match top */}
      <div className="bottom-fade" />

      {/* Hamburger Menu */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="menu-toggle"
        data-testid="button-hamburger-menu-tv"
        aria-label="Toggle menu"
      >
        <AnimatePresence mode="wait">
          {menuOpen ? (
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
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="menu-overlay"
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="menu-nav"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.15 }}
              >
                <button
                  onClick={() => { setMenuOpen(false); onEnter?.(); }}
                  className="menu-item"
                  data-testid="link-menu-home"
                >
                  Home
                </button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.23 }}
              >
                <Link href="/contact" className="menu-item" data-testid="link-menu-contact">
                  Contact
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.31 }}
              >
                <Link href="/dispatches" className="menu-item" data-testid="link-menu-dispatches">
                  Dispatches
                </Link>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.39 }}
              >
                <Link href="/jobs" className="menu-item" data-testid="link-menu-jobs">
                  Jobs
                </Link>
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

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
          overflow: hidden;
          position: relative;
          cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='18' viewBox='0 0 12 18'%3E%3Crect x='0' y='0' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='3' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='3' y='3' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='6' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='3' y='6' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='6' y='6' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='9' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='6' y='9' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='12' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='9' y='9' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='15' width='3' height='3' fill='%23E8846B'/%3E%3C/svg%3E") 0 0, auto !important;
        }

        .tv-hero-container * {
          cursor: inherit !important;
        }

        /* Bunny ears antenna sway - subtle wobble from the base */
        .antenna-sway {
          animation: antennaSway 8s ease-in-out infinite;
          transform-origin: center 85%;
        }
        
        @keyframes antennaSway {
          0%, 100% {
            transform: rotate(0deg);
          }
          25% {
            transform: rotate(0.3deg);
          }
          50% {
            transform: rotate(0deg);
          }
          75% {
            transform: rotate(-0.3deg);
          }
        }

        /* Dolly zoom on load - starts small and far, zooms to full size */
        @keyframes dollyZoomIn {
          0% {
            transform: scale(0.4);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .tv-unit.zoom-in {
          animation: dollyZoomIn 3.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        
        /* After zoom completes, enable the subtle antenna sway */
        .tv-unit.zoom-in.sway-enabled {
          animation: antennaSway 8s ease-in-out infinite;
        }
        
        /* Mobile: zoom in TV by 80% for closer view, centered */
        @media (max-width: 768px) {
          .tv-hero-container {
            align-items: center;
            justify-content: center;
            padding: 0;
          }
          .tv-unit {
            width: 180vw !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
            margin-top: calc(-18vh + 90px) !important;
          }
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

        .tv-hero-container .bottom-fade {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 24vh;
          background: linear-gradient(to top, #000 0%, #000 25%, rgba(0,0,0,0.8) 50%, transparent 100%);
          pointer-events: none;
          z-index: 100;
        }

        .tv-hero-container::after {
          content: '';
          position: absolute;
          inset: -20%;
          background: radial-gradient(
            ellipse 60% 50% at center, 
            transparent 30%, 
            rgba(0,0,0,0.4) 50%,
            black 80%
          );
          pointer-events: none;
          z-index: 50;
        }

        .knob-hotspot {
          position: absolute;
          z-index: 100;
          cursor: inherit;
          left: calc(62% + 33px);
          width: 2.24%;
          height: 3.07%;
          border-radius: 50%;
        }

        .knob-hotspot-top {
          top: calc(38% + 40px);
        }

        .knob-hotspot-bottom {
          top: calc(47% + 8px);
        }

        .knob-hotspot:hover {
          cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='18' viewBox='0 0 12 18'%3E%3Crect x='0' y='0' width='3' height='3' fill='%234ECDC4'/%3E%3Crect x='0' y='3' width='3' height='3' fill='%234ECDC4'/%3E%3Crect x='3' y='3' width='3' height='3' fill='%234ECDC4'/%3E%3Crect x='0' y='6' width='3' height='3' fill='%234ECDC4'/%3E%3Crect x='3' y='6' width='3' height='3' fill='%234ECDC4'/%3E%3Crect x='6' y='6' width='3' height='3' fill='%234ECDC4'/%3E%3Crect x='0' y='9' width='3' height='3' fill='%234ECDC4'/%3E%3Crect x='6' y='9' width='3' height='3' fill='%234ECDC4'/%3E%3Crect x='0' y='12' width='3' height='3' fill='%234ECDC4'/%3E%3Crect x='9' y='9' width='3' height='3' fill='%234ECDC4'/%3E%3Crect x='0' y='15' width='3' height='3' fill='%234ECDC4'/%3E%3C/svg%3E") 0 0, pointer !important;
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
          inset: -4px;
          border-radius: 50%;
          border: 2px solid rgba(78, 205, 196, 0.6);
          box-shadow: 0 0 8px rgba(78, 205, 196, 0.5), 0 0 16px rgba(78, 205, 196, 0.3), inset 0 0 8px rgba(78, 205, 196, 0.2);
          animation: knobPulse 2.5s ease-in-out infinite;
          pointer-events: none;
        }

        @keyframes knobPulse {
          0%, 100% { 
            opacity: 0.4; 
            transform: scale(0.95);
            box-shadow: 0 0 6px rgba(78, 205, 196, 0.4), 0 0 12px rgba(78, 205, 196, 0.2);
          }
          50% { 
            opacity: 0.9; 
            transform: scale(1.05);
            box-shadow: 0 0 12px rgba(78, 205, 196, 0.7), 0 0 24px rgba(78, 205, 196, 0.4), 0 0 36px rgba(78, 205, 196, 0.2);
          }
        }

        /* Logo - upper right moon presence */
        .tv-logo-container {
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 150;
        }
        
        .tv-logo {
          width: 48px;
          height: 48px;
          object-fit: contain;
          animation: moonGlow 3s ease-in-out infinite;
          filter: drop-shadow(0 0 15px rgba(78, 205, 196, 0.6));
        }
        
        @keyframes moonGlow {
          0%, 100% {
            opacity: 0.8;
            filter: drop-shadow(0 0 12px rgba(78, 205, 196, 0.5)) drop-shadow(0 0 25px rgba(78, 205, 196, 0.25));
            transform: scale(1);
          }
          50% {
            opacity: 1;
            filter: drop-shadow(0 0 25px rgba(78, 205, 196, 0.8)) drop-shadow(0 0 50px rgba(78, 205, 196, 0.4));
            transform: scale(1.05);
          }
        }
        
        @media (min-width: 768px) {
          .tv-logo-container {
            top: 28px;
            right: 28px;
          }
          .tv-logo {
            width: 56px;
            height: 56px;
          }
        }

        .skip-link {
          position: fixed;
          bottom: 64px;
          right: 20px;
          font-family: 'Courier New', monospace;
          font-size: 19px;
          letter-spacing: 2px;
          text-transform: lowercase;
          color: rgba(232, 224, 213, 0.4);
          cursor: inherit;
          z-index: 200;
          transition: color 0.2s ease;
        }

        .skip-link:hover {
          color: rgba(232, 224, 213, 0.8);
        }

        .menu-toggle {
          position: fixed;
          top: 16px;
          left: 16px;
          z-index: 200;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: rgba(232, 224, 213, 0.5);
          transition: color 0.3s ease;
        }

        .menu-toggle:hover {
          color: rgba(232, 224, 213, 0.9);
        }

        .menu-overlay {
          position: fixed;
          inset: 0;
          z-index: 150;
          background: rgba(10, 9, 8, 0.95);
          backdrop-filter: blur(4px);
        }

        .menu-nav {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          height: 100%;
          padding-left: 48px;
        }

        .menu-item {
          font-family: 'STIX Two Text', Georgia, serif;
          font-size: 2.5rem;
          color: rgba(232, 224, 213, 0.7);
          background: transparent;
          border: none;
          padding: 12px 0;
          cursor: inherit;
          transition: color 0.2s ease;
          text-decoration: none;
          display: block;
        }

        .menu-item:hover {
          color: rgba(232, 224, 213, 1);
        }

        @media (min-width: 768px) {
          .menu-toggle {
            top: 24px;
            left: 24px;
            width: 48px;
            height: 48px;
          }

          .menu-nav {
            padding-left: 80px;
          }

          .menu-item {
            font-size: 3.5rem;
          }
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
          padding-top: 12%;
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
          white-space: pre-line;
          margin: 0;
          background: linear-gradient(135deg, #4ECDC4 0%, #E8846B 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 8px rgba(78, 205, 196, 0.6)) drop-shadow(0 0 20px rgba(78, 205, 196, 0.3));
          animation: 
            vhsJitter 0.15s infinite,
            textGlow 4s infinite ease-in-out,
            trackingWobble 3s infinite ease-in-out,
            signalDrift 8s infinite;
          position: relative;
        }

        /* Chromatic aberration pseudo-elements */
        .crt-text::before,
        .crt-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          background: inherit;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .crt-text::before {
          animation: chromaShiftRed 2.5s infinite;
          opacity: 0.8;
        }

        .crt-text::after {
          animation: chromaShiftCyan 2.5s infinite;
          opacity: 0.8;
        }

        @keyframes chromaShiftRed {
          0%, 90%, 100% { transform: translate(0, 0); opacity: 0; }
          92% { transform: translate(-2px, 0); opacity: 0.5; mix-blend-mode: screen; }
          94% { transform: translate(1px, 1px); opacity: 0.3; }
          96% { transform: translate(-1px, -1px); opacity: 0.4; }
          98% { transform: translate(2px, 0); opacity: 0.2; }
        }

        @keyframes chromaShiftCyan {
          0%, 88%, 100% { transform: translate(0, 0); opacity: 0; }
          90% { transform: translate(2px, 0); opacity: 0.4; mix-blend-mode: screen; }
          93% { transform: translate(-1px, 1px); opacity: 0.3; }
          95% { transform: translate(1px, -1px); opacity: 0.5; }
          97% { transform: translate(-2px, 0); opacity: 0.2; }
        }

        @keyframes vhsJitter {
          0%, 100% { transform: translate(0, 0) skewX(0deg); }
          10% { transform: translate(-0.5px, 0.5px) skewX(0.1deg); }
          20% { transform: translate(0.5px, -0.3px) skewX(-0.05deg); }
          30% { transform: translate(-0.3px, 0px) skewX(0.08deg); }
          40% { transform: translate(0.4px, 0.4px) skewX(-0.1deg); }
          50% { transform: translate(-0.2px, -0.5px) skewX(0.05deg); }
          60% { transform: translate(0.3px, 0.2px) skewX(-0.08deg); }
          70% { transform: translate(-0.4px, 0.3px) skewX(0.1deg); }
          80% { transform: translate(0.2px, -0.2px) skewX(-0.05deg); }
          90% { transform: translate(-0.3px, 0.4px) skewX(0.08deg); }
        }

        @keyframes trackingWobble {
          0%, 100% { transform: scaleX(1) translateX(0); }
          15% { transform: scaleX(1.002) translateX(-1px); }
          30% { transform: scaleX(0.998) translateX(1px); }
          45% { transform: scaleX(1.003) translateX(0); }
          60% { transform: scaleX(0.997) translateX(-0.5px); }
          75% { transform: scaleX(1.001) translateX(0.5px); }
          85% { transform: scaleX(1) translateX(0); }
          90% { transform: scaleX(1.005) translateX(-2px); }
          95% { transform: scaleX(0.995) translateX(2px); }
        }

        @keyframes signalDrift {
          0%, 100% { opacity: 1; filter: brightness(1) contrast(1); }
          10% { opacity: 0.98; }
          20% { opacity: 1; filter: brightness(1.05) contrast(1.02); }
          35% { opacity: 0.95; filter: brightness(0.95) contrast(1); }
          40% { opacity: 1; }
          55% { opacity: 0.97; filter: brightness(1.02) contrast(0.98); }
          70% { opacity: 1; filter: brightness(1) contrast(1); }
          85% { opacity: 0.92; filter: brightness(0.9) contrast(1.05); }
          87% { opacity: 1; filter: brightness(1.1) contrast(1); }
          90% { opacity: 0.96; }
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

        /* ========== ACCENT STYLES ========== */
        
        /* Base accent style - inherit gradient from parent */
        .crt-text span[class^="accent-"] {
          background: inherit;
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        /* PULSE - "correction" - throbs with urgency */
        .accent-pulse {
          animation: accentPulse 1.2s ease-in-out infinite;
          display: inline;
        }
        @keyframes accentPulse {
          0%, 100% { 
            filter: brightness(1) drop-shadow(0 0 4px rgba(232, 132, 107, 0.5));
          }
          50% { 
            filter: brightness(1.3) drop-shadow(0 0 12px rgba(232, 132, 107, 0.9));
          }
        }

        /* FLICKER - "vanity metrics", "lazy briefs" - unstable, unreliable */
        .accent-flicker {
          animation: accentFlicker 1.5s infinite;
          display: inline;
        }
        @keyframes accentFlicker {
          0%, 100% { opacity: 1; filter: brightness(1); }
          15% { opacity: 0.85; filter: brightness(0.9); }
          30% { opacity: 1; filter: brightness(1.1); }
          45% { opacity: 0.75; filter: brightness(0.85); }
          55% { opacity: 0.9; filter: brightness(1); }
          70% { opacity: 1; filter: brightness(1.15); }
          85% { opacity: 0.8; filter: brightness(0.95); }
        }

        /* GLOW - "signal" - the brand, warm and inviting */
        .accent-glow {
          animation: accentGlow 2s ease-in-out infinite;
          display: inline;
        }
        @keyframes accentGlow {
          0%, 100% { 
            filter: drop-shadow(0 0 8px rgba(78, 205, 196, 0.8)) drop-shadow(0 0 20px rgba(78, 205, 196, 0.4));
          }
          50% { 
            filter: drop-shadow(0 0 15px rgba(78, 205, 196, 1)) drop-shadow(0 0 35px rgba(78, 205, 196, 0.7));
          }
        }

        /* ATTITUDE - "Who cares." - dismissive, punk energy */
        .accent-attitude {
          animation: accentAttitude 2s infinite;
          font-style: normal;
          letter-spacing: 0.05em;
          display: inline;
        }
        @keyframes accentAttitude {
          0%, 85%, 100% { 
            transform: translateX(0) rotate(0);
            filter: brightness(1);
          }
          88% { 
            transform: translateX(-3px) rotate(-0.5deg);
            filter: brightness(1.2);
          }
          91% { 
            transform: translateX(2px) rotate(0.3deg);
            filter: brightness(0.9);
          }
          94% { 
            transform: translateX(-1px) rotate(-0.2deg);
            filter: brightness(1.15);
          }
        }

        /* GLITCH - "cheat code" - digital, playful disruption */
        .accent-glitch {
          animation: accentGlitch 3s infinite;
          position: relative;
          display: inline;
        }
        @keyframes accentGlitch {
          0%, 90%, 100% { 
            transform: translate(0);
            filter: none;
          }
          91% { 
            transform: translate(-2px, 1px) skewX(2deg);
            filter: hue-rotate(90deg);
          }
          92% { 
            transform: translate(2px, -1px) skewX(-1deg);
            filter: hue-rotate(-90deg);
          }
          93% { 
            transform: translate(-1px, 2px) skewX(1deg);
            filter: hue-rotate(180deg);
          }
          94% { 
            transform: translate(1px, -2px);
            filter: none;
          }
          95% { 
            transform: translate(0);
            filter: hue-rotate(45deg);
          }
        }

        /* SURGE - "inciting incident" - dramatic brightness burst */
        .accent-surge {
          animation: accentSurge 4s ease-in-out infinite;
          display: inline;
        }
        @keyframes accentSurge {
          0%, 70%, 100% { 
            filter: brightness(1) contrast(1);
          }
          75% { 
            filter: brightness(0.7) contrast(1.1);
          }
          80% { 
            filter: brightness(1.8) contrast(1.3) drop-shadow(0 0 20px rgba(255, 255, 255, 0.8));
          }
          85% { 
            filter: brightness(1.2) contrast(1.1);
          }
          90% { 
            filter: brightness(1) contrast(1);
          }
        }

        /* HERO - "Truth" - the star, commanding presence */
        .accent-hero {
          animation: accentHero 3s ease-in-out infinite;
          font-weight: 700;
          display: inline;
        }
        @keyframes accentHero {
          0%, 100% { 
            filter: drop-shadow(0 0 10px rgba(78, 205, 196, 0.9)) drop-shadow(0 0 25px rgba(78, 205, 196, 0.5));
            transform: scale(1);
          }
          50% { 
            filter: drop-shadow(0 0 18px rgba(78, 205, 196, 1)) drop-shadow(0 0 40px rgba(78, 205, 196, 0.8));
            transform: scale(1.02);
          }
        }

        /* FADE - "tradition" - fading away, becoming obsolete */
        .accent-fade {
          animation: accentFade 4s ease-in-out infinite;
          display: inline;
        }
        @keyframes accentFade {
          0%, 100% { 
            opacity: 0.9;
            filter: blur(0);
          }
          50% { 
            opacity: 0.5;
            filter: blur(0.5px);
          }
        }

        /* ITALIC - simple italic emphasis */
        .accent-italic {
          font-style: italic;
          display: inline;
        }

        /* ========== END ACCENT STYLES ========== */

        /* ========== TEXT ENTRANCE ANIMATIONS ========== */
        /* Each channel has a unique text entrance personality */
        
        /* FADE - smooth, gentle appearance */
        .entrance-fade {
          animation: entranceFade 0.5s ease-out forwards;
        }
        @keyframes entranceFade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        /* SNAP - instant, decisive */
        .entrance-snap {
          animation: entranceSnap 0.15s steps(1) forwards;
        }
        @keyframes entranceSnap {
          0% { opacity: 0; transform: scale(1.02); }
          100% { opacity: 1; transform: scale(1); }
        }
        
        /* SCRAMBLE - glitchy letter arrival */
        .entrance-scramble {
          animation: entranceScramble 0.4s ease-out forwards;
        }
        @keyframes entranceScramble {
          0% { 
            opacity: 0; 
            filter: blur(4px);
            transform: translateX(-5px);
          }
          25% { 
            opacity: 0.5; 
            filter: blur(2px);
            transform: translateX(3px);
          }
          50% { 
            opacity: 0.8; 
            filter: blur(1px);
            transform: translateX(-2px);
          }
          100% { 
            opacity: 1; 
            filter: blur(0);
            transform: translateX(0);
          }
        }
        
        /* BLOOM - dreamy, soft expansion */
        .entrance-bloom {
          animation: entranceBloom 0.6s ease-out forwards;
        }
        @keyframes entranceBloom {
          0% { 
            opacity: 0; 
            filter: blur(8px) brightness(1.5);
            transform: scale(0.95);
          }
          60% { 
            opacity: 0.9; 
            filter: blur(2px) brightness(1.2);
            transform: scale(1.01);
          }
          100% { 
            opacity: 1; 
            filter: blur(0) brightness(1);
            transform: scale(1);
          }
        }
        
        /* SHAKE - jittery, nervous energy */
        .entrance-shake {
          animation: entranceShake 0.35s ease-out forwards;
        }
        @keyframes entranceShake {
          0% { opacity: 0; transform: translateX(-3px); }
          20% { opacity: 0.4; transform: translateX(3px); }
          40% { opacity: 0.6; transform: translateX(-2px); }
          60% { opacity: 0.8; transform: translateX(2px); }
          80% { opacity: 0.9; transform: translateX(-1px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        
        /* GLITCH - digital corruption */
        .entrance-glitch {
          animation: entranceGlitch 0.45s steps(4) forwards;
        }
        @keyframes entranceGlitch {
          0% { 
            opacity: 0; 
            filter: blur(3px);
            clip-path: inset(20% 0 40% 0);
          }
          25% { 
            opacity: 0.6; 
            filter: blur(2px);
            clip-path: inset(60% 0 10% 0);
          }
          50% { 
            opacity: 0.8; 
            filter: blur(1px);
            clip-path: inset(10% 0 50% 0);
          }
          75% { 
            opacity: 0.9; 
            filter: blur(0.5px);
            clip-path: inset(40% 0 20% 0);
          }
          100% { 
            opacity: 1; 
            filter: blur(0);
            clip-path: none;
          }
        }
        
        /* SURGE - powerful, building momentum */
        .entrance-surge {
          animation: entranceSurge 0.55s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        @keyframes entranceSurge {
          0% { 
            opacity: 0; 
            transform: translateY(8px) scale(0.98);
            filter: brightness(0.8);
          }
          50% { 
            opacity: 0.7; 
            transform: translateY(-2px) scale(1.01);
            filter: brightness(1.3);
          }
          100% { 
            opacity: 1; 
            transform: translateY(0) scale(1);
            filter: brightness(1);
          }
        }
        
        /* REVEAL - theatrical unveiling */
        .entrance-reveal {
          animation: entranceReveal 0.4s ease-out forwards;
        }
        @keyframes entranceReveal {
          0% { 
            opacity: 0;
            clip-path: inset(0 100% 0 0);
          }
          100% { 
            opacity: 1;
            clip-path: inset(0 0 0 0);
          }
        }

        /* ========== END TEXT ENTRANCE ANIMATIONS ========== */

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
