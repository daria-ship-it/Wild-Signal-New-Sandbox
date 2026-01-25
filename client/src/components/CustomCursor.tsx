import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

type CursorStyle = "gradient-dot" | "signal-pulse" | "crosshairs" | "trail";

interface CustomCursorProps {
  style?: CursorStyle;
}

export function CustomCursor({ style = "gradient-dot" }: CustomCursorProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trailPositions, setTrailPositions] = useState<{ x: number; y: number }[]>([]);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isOverTVHero, setIsOverTVHero] = useState(false);
  const trailRef = useRef<{ x: number; y: number }[]>([]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia("(max-width: 768px)").matches || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
      
      // Check if over TV hero section
      const target = e.target as HTMLElement;
      setIsOverTVHero(!!target.closest('.tv-hero-container'));
      
      if (style === "trail") {
        trailRef.current = [{ x: e.clientX, y: e.clientY }, ...trailRef.current.slice(0, 7)];
        setTrailPositions([...trailRef.current]);
      }
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);

    const handleHoverStart = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"], input, textarea, select, [data-cursor-hover]')) {
        setIsHovering(true);
      }
    };

    const handleHoverEnd = () => setIsHovering(false);

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseover", handleHoverStart);
    document.addEventListener("mouseout", handleHoverEnd);

    document.body.style.cursor = "none";
    document.querySelectorAll("a, button, input, textarea, select").forEach(el => {
      (el as HTMLElement).style.cursor = "none";
    });

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseover", handleHoverStart);
      document.removeEventListener("mouseout", handleHoverEnd);
      document.body.style.cursor = "";
    };
  }, [isMobile, style]);

  if (isMobile || !isVisible || isOverTVHero) return null;

  const cursorStyles: Record<CursorStyle, JSX.Element> = {
    "gradient-dot": (
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
        initial={false}
      >
        <motion.div
          className="relative -translate-x-1/2 -translate-y-1/2"
          animate={{
            scale: isHovering ? 1.5 : 1,
          }}
          transition={{ duration: 0.15 }}
        >
          {/* Glow */}
          <div 
            className="absolute inset-0 rounded-full blur-md opacity-60"
            style={{
              width: "24px",
              height: "24px",
              background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))",
              transform: "translate(-50%, -50%)",
            }}
          />
          {/* Core dot */}
          <motion.div
            className="rounded-full"
            style={{
              width: "12px",
              height: "12px",
              background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))",
              transform: "translate(-50%, -50%)",
            }}
            animate={{
              boxShadow: isHovering 
                ? "0 0 20px hsl(var(--primary) / 0.8)" 
                : "0 0 10px hsl(var(--primary) / 0.5)",
            }}
          />
        </motion.div>
      </motion.div>
    ),

    "signal-pulse": (
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      >
        <div className="relative -translate-x-1/2 -translate-y-1/2">
          {/* Signal wave rings */}
          <motion.div
            className="absolute rounded-full border border-primary/40"
            style={{ width: "20px", height: "20px", transform: "translate(-50%, -50%)" }}
            animate={{
              scale: [1, 2, 1],
              opacity: [0.6, 0, 0.6],
            }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
          />
          <motion.div
            className="absolute rounded-full border border-accent/40"
            style={{ width: "20px", height: "20px", transform: "translate(-50%, -50%)" }}
            animate={{
              scale: [1, 1.6, 1],
              opacity: [0.4, 0, 0.4],
            }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut", delay: 0.3 }}
          />
          {/* Center blip */}
          <motion.div
            className="rounded-full bg-primary"
            style={{ width: "6px", height: "6px", transform: "translate(-50%, -50%)" }}
            animate={{
              scale: isHovering ? [1, 1.3, 1] : 1,
              boxShadow: isHovering 
                ? ["0 0 8px hsl(var(--primary))", "0 0 16px hsl(var(--primary))", "0 0 8px hsl(var(--primary))"]
                : "0 0 6px hsl(var(--primary))",
            }}
            transition={{ duration: 0.6, repeat: isHovering ? Infinity : 0 }}
          />
        </div>
      </motion.div>
    ),

    "crosshairs": (
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      >
        <motion.div 
          className="relative -translate-x-1/2 -translate-y-1/2"
          animate={{ 
            scale: isHovering ? 1.2 : 1,
            rotate: isHovering ? 45 : 0,
          }}
          transition={{ duration: 0.2 }}
        >
          {/* Vertical line */}
          <div 
            className="absolute bg-gradient-to-b from-primary via-foreground/80 to-accent rounded-full"
            style={{ 
              width: "2px", 
              height: "20px", 
              left: "-1px",
              top: "-10px",
            }}
          />
          {/* Horizontal line */}
          <div 
            className="absolute bg-gradient-to-r from-primary via-foreground/80 to-accent rounded-full"
            style={{ 
              width: "20px", 
              height: "2px", 
              left: "-10px",
              top: "-1px",
            }}
          />
          {/* Center dot */}
          <motion.div
            className="absolute rounded-full"
            style={{ 
              width: "4px", 
              height: "4px",
              left: "-2px",
              top: "-2px",
              background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))",
            }}
            animate={{
              boxShadow: isHovering ? "0 0 12px hsl(var(--primary))" : "none",
            }}
          />
        </motion.div>
      </motion.div>
    ),

    "trail": (
      <>
        {/* Trail dots - render from oldest to newest so main cursor is on top */}
        {trailPositions.slice(1).reverse().map((pos, i) => {
          const reverseIndex = trailPositions.length - 2 - i;
          const size = Math.max(3, 10 - reverseIndex * 1.2);
          const opacity = Math.max(0.1, 0.7 - reverseIndex * 0.1);
          return (
            <div
              key={i}
              className="fixed pointer-events-none z-[9998] rounded-full"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                background: `linear-gradient(135deg, hsl(var(--primary) / ${opacity}), hsl(var(--accent) / ${opacity}))`,
                transform: `translate(${pos.x - size/2}px, ${pos.y - size/2}px)`,
                boxShadow: `0 0 ${size}px hsl(var(--primary) / ${opacity * 0.5})`,
              }}
            />
          );
        })}
        {/* Main cursor */}
        <motion.div
          className="fixed pointer-events-none z-[9999]"
          style={{
            transform: `translate(${position.x}px, ${position.y}px)`,
          }}
        >
          <motion.div
            className="relative -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              width: "12px",
              height: "12px",
              background: "linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))",
            }}
            animate={{
              scale: isHovering ? 1.4 : 1,
              boxShadow: isHovering 
                ? "0 0 20px hsl(var(--primary) / 0.8)" 
                : "0 0 10px hsl(var(--primary) / 0.5)",
            }}
            transition={{ duration: 0.15 }}
          />
        </motion.div>
      </>
    ),
  };

  return cursorStyles[style];
}
