# Wild Signal Style Guide
A bold, theatrical aesthetic blending VHS nostalgia with modern editorial design.

---

## Color Palette

### Core Colors
```css
/* Background */
--background: #0a0908;          /* Warm black - HSL(15, 11%, 4%) */

/* Text */
--text-primary: #e8e0d5;        /* Cream - HSL(41, 39%, 87%) */
--text-secondary: rgba(232, 224, 213, 0.7);
--text-muted: rgba(232, 224, 213, 0.4);

/* Accents */
--accent-teal: #4ECDC4;         /* Primary - HSL(174, 58%, 55%) */
--accent-coral: #E8846B;        /* Secondary - HSL(13, 73%, 66%) */
```

### Usage Guidelines
- **Teal** → Interactive elements, links, CTAs, glows, highlights
- **Coral** → Hover states, secondary actions, decorative accents
- **Cream on Warm Black** → All body text and headlines

---

## Typography

### Font Stack
```css
/* Headlines - Editorial, serif */
font-family: 'STIX Two Text', Georgia, serif;

/* Body - Clean, modern */
font-family: 'Lexend Deca', sans-serif;
font-weight: 300;

/* Monospace - Technical, retro */
font-family: 'Courier New', monospace;
```

### Scale
| Element | Size | Weight | Tracking |
|---------|------|--------|----------|
| H1 (Hero) | 4-6rem | 400 | -0.02em |
| H2 (Section) | 2.5-3rem | 400 | normal |
| H3 (Subsection) | 1.5-2rem | 400 | normal |
| Body | 1.125rem | 300 | 0.01em |
| Small/UI | 0.875rem | 400 | 0.05em |
| Mono Labels | 0.75rem | 400 | 0.15em |

### Text Styles
```css
/* Gradient text animation */
.gradient-text {
  background: linear-gradient(90deg, #4ECDC4, #ffffff, #E8846B, #4ECDC4);
  background-size: 400% 100%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 8s linear infinite;
}

@keyframes gradientShift {
  0% { background-position: 0% 50%; }
  100% { background-position: 400% 50%; }
}
```

---

## VHS/Analog Effects

### Film Grain Overlay
```css
.film-grain {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 1000;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
  animation: grainShift 0.5s steps(10) infinite;
}

@keyframes grainShift {
  0%, 100% { transform: translate(0, 0); }
  10% { transform: translate(-2%, -2%); }
  30% { transform: translate(1%, 2%); }
  50% { transform: translate(-1%, 1%); }
  70% { transform: translate(2%, -1%); }
  90% { transform: translate(-2%, 1%); }
}
```

### Scanlines
```css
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
```

### CRT Vignette
```css
.vignette {
  position: absolute;
  inset: 0;
  background: radial-gradient(
    circle, 
    rgba(0,0,0,0) 40%, 
    rgba(0,0,0,0.9) 95%
  );
  pointer-events: none;
}
```

### Signal Tuning Effect (Jitter/Glitch)
```css
.signal-jitter {
  animation: signalJitter 0.15s steps(2) infinite;
}

@keyframes signalJitter {
  0%, 100% { transform: translateX(0); filter: blur(0); }
  25% { transform: translateX(-1px); filter: blur(0.5px); }
  75% { transform: translateX(1px); filter: blur(0.3px); }
}

/* Chromatic aberration on text */
.chromatic-text {
  text-shadow: 
    -1px 0 rgba(255, 0, 0, 0.3),
    1px 0 rgba(0, 255, 255, 0.3);
}
```

---

## Glow Effects

### Teal Outline Glow (Pulsing)
```css
.glow-ring {
  border: 2px solid rgba(78, 205, 196, 0.6);
  border-radius: 50%;
  box-shadow: 
    0 0 8px rgba(78, 205, 196, 0.5), 
    0 0 16px rgba(78, 205, 196, 0.3),
    inset 0 0 8px rgba(78, 205, 196, 0.2);
  animation: pulseGlow 2.5s ease-in-out infinite;
}

@keyframes pulseGlow {
  0%, 100% { 
    opacity: 0.4; 
    transform: scale(0.95);
    box-shadow: 0 0 6px rgba(78, 205, 196, 0.4), 0 0 12px rgba(78, 205, 196, 0.2);
  }
  50% { 
    opacity: 0.9; 
    transform: scale(1.05);
    box-shadow: 0 0 12px rgba(78, 205, 196, 0.7), 0 0 24px rgba(78, 205, 196, 0.4);
  }
}
```

### Moon Glow (Logo/Icon)
```css
.moon-glow {
  animation: moonGlow 3s ease-in-out infinite;
  filter: drop-shadow(0 0 15px rgba(78, 205, 196, 0.6));
}

@keyframes moonGlow {
  0%, 100% {
    opacity: 0.8;
    filter: drop-shadow(0 0 12px rgba(78, 205, 196, 0.5));
    transform: scale(1);
  }
  50% {
    opacity: 1;
    filter: drop-shadow(0 0 25px rgba(78, 205, 196, 0.8));
    transform: scale(1.05);
  }
}
```

---

## Animation Patterns

### Hero Entrance (Slide Up with Skew)
```js
// Framer Motion
const heroVariants = {
  hidden: { y: 80, opacity: 0, skewY: 2 },
  visible: { 
    y: 0, 
    opacity: 1, 
    skewY: 0,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] }
  }
};
```

### Staggered Section Reveals
```js
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" }
  }
};
```

### Dolly Zoom (Camera Push-In)
```css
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

.dolly-zoom {
  animation: dollyZoomIn 3.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
```

---

## Layout Principles

### Spacing
```css
--section-padding-desktop: 128px;  /* py-32 */
--section-padding-mobile: 40px;    /* py-10 */
--max-content-width: 1000px;
--container-padding: 24px;
```

### Scroll Behavior
```css
html {
  scroll-snap-type: y proximity;
  scroll-behavior: smooth;
}

section {
  scroll-snap-align: start;
}
```

### Edge Fades
```css
/* Top fade */
.top-fade::before {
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

/* Bottom fade */
.bottom-fade {
  height: 24vh;
  background: linear-gradient(to top, #000 0%, #000 25%, rgba(0,0,0,0.8) 50%, transparent 100%);
}
```

---

## Custom Cursor

### Pixel Arrow Cursor
```css
body {
  cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='18' viewBox='0 0 12 18'%3E%3Crect x='0' y='0' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='3' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='3' y='3' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='6' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='3' y='6' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='6' y='6' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='9' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='6' y='9' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='12' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='9' y='9' width='3' height='3' fill='%23E8846B'/%3E%3Crect x='0' y='15' width='3' height='3' fill='%23E8846B'/%3E%3C/svg%3E") 0 0, auto;
}

/* Ensure children inherit */
body * {
  cursor: inherit !important;
}
```

---

## Interactive States

### Links & Buttons
```css
/* Default link */
a {
  color: rgba(232, 224, 213, 0.7);
  transition: color 0.2s ease;
}

a:hover {
  color: #4ECDC4;
}

/* Ghost button */
.btn-ghost {
  background: transparent;
  border: 1px solid rgba(232, 224, 213, 0.3);
  color: #e8e0d5;
  padding: 12px 24px;
  transition: all 0.3s ease;
}

.btn-ghost:hover {
  border-color: #4ECDC4;
  color: #4ECDC4;
  box-shadow: 0 0 20px rgba(78, 205, 196, 0.3);
}
```

### Cards & Containers
```css
.card {
  background: rgba(232, 224, 213, 0.03);
  border: 1px solid rgba(232, 224, 213, 0.1);
  transition: all 0.3s ease;
}

.card:hover {
  background: rgba(232, 224, 213, 0.06);
  border-color: rgba(78, 205, 196, 0.3);
}
```

---

## Component Patterns

### Section Headers
```jsx
<div className="mb-8 md:mb-12">
  <span className="font-mono text-xs tracking-widest text-teal-400 uppercase">
    01
  </span>
  <h2 className="font-serif text-3xl md:text-4xl text-cream mt-2">
    Section Title
  </h2>
</div>
```

### Navigation (Hamburger Menu)
- Menu toggle: upper left, ghost style
- Logo: upper right, with moon glow
- Full-screen overlay with blur backdrop
- Large serif menu items, staggered fade-in

### Blog/Card Grid
```css
.grid-layout {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}
```

---

## Tailwind Config Additions

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        'warm-black': '#0a0908',
        'cream': '#e8e0d5',
        'teal': '#4ECDC4',
        'coral': '#E8846B',
      },
      fontFamily: {
        'serif': ['STIX Two Text', 'Georgia', 'serif'],
        'sans': ['Lexend Deca', 'sans-serif'],
        'mono': ['Courier New', 'monospace'],
      },
      animation: {
        'grain': 'grainShift 0.5s steps(10) infinite',
        'glow-pulse': 'pulseGlow 2.5s ease-in-out infinite',
        'gradient-shift': 'gradientShift 8s linear infinite',
      }
    }
  }
}
```

---

## Sound Design (Optional)

### Ghost Audio Protocol
- 30% chance of subliminal ambient sounds on interactions
- Channel tune static: 200-700ms variable duration
- Transition sounds: muted by default, user opt-in

---

## Mood Keywords
**Theatrical** | **Analog Warmth** | **Signal Noise** | **Editorial Boldness** | **Retro-Future** | **Cinematic Tension**
