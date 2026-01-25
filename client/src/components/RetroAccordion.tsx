import { useState, useId } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface RetroAccordionProps {
  sectionNumber: string;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export function RetroAccordion({ 
  sectionNumber, 
  title, 
  children, 
  defaultOpen = false 
}: RetroAccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const panelId = useId();
  const headerId = useId();

  return (
    <div className="border-b border-foreground/10">
      <button
        id={headerId}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="w-full flex flex-wrap items-center justify-between gap-2 py-5 px-4 text-left transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        data-testid={`accordion-header-${sectionNumber.replace(/\s+/g, '-').toLowerCase()}`}
      >
        <div className="flex items-center gap-3">
          <span 
            className="font-mono text-xs tracking-widest text-primary uppercase"
            style={{ fontFamily: "'Courier New', monospace" }}
          >
            {sectionNumber}
          </span>
          <span 
            className="font-serif text-lg text-foreground"
          >
            {title}
          </span>
        </div>
        
        <span 
          className="font-mono text-xl text-primary"
          style={{ fontFamily: "'Courier New', monospace" }}
          aria-hidden="true"
        >
          {isOpen ? '[-]' : '[+]'}
        </span>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={headerId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-6">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
