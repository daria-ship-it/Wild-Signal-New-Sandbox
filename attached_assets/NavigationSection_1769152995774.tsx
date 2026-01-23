import React, { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { AIModePanel } from "@/components/AIModePanel";

const navigationItems = [
  { label: "What We Do", path: "/what-we-do" },
  { label: "Open Data", path: "/sample-signals" },
  { label: "Dispatches", path: "/dispatches" },
  { label: "About Us", path: "/about" },
  { label: "Jobs", path: "/jobs" },
  { label: "Connect", path: "/contact" },
];

interface NavigationSectionProps {
  variant?: 'dark' | 'light';
}

export const NavigationSection = ({ variant = 'dark' }: NavigationSectionProps): JSX.Element => {
  const [location] = useLocation();
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAIModePanelOpen, setIsAIModePanelOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY < 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <>
      {/* Blur overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 backdrop-blur-[2px] bg-black/20 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
          data-testid="mobile-menu-overlay"
        />
      )}
      
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 flex flex-col w-full items-start pt-0 pb-px px-3 md:px-9 lg:px-18 ${
          variant === 'light'
            ? (isMobileMenuOpen ? 'bg-white/90 md:bg-white/30' : 'bg-white/30')
            : (isMobileMenuOpen ? 'bg-[#010616]/90 md:bg-[#010616]/30' : 'bg-[#010616]/30')
        } backdrop-blur-[6px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(6px)_brightness(100%)] transition-transform duration-300 ease-in-out ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
        data-testid="navigation-section"
      >
      <div className="flex h-16 items-center justify-between w-full">
        <Link href="/">
          <img
            className={`w-12 h-8 md:w-[63px] md:h-10 object-cover cursor-pointer hover:opacity-80 transition-opacity ${
              variant === 'light' ? 'invert' : ''
            }`}
            alt="Stacked wordmark"
            src="/figmaAssets/stacked-wordmark-light.png"
            width="63"
            height="40"
          />
        </Link>

        {/* Mobile menu button */}
        <button
          className={`md:hidden p-2 ${variant === 'light' ? 'text-black' : 'text-white'}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isMobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Desktop menu */}
        <NavigationMenu className="hidden md:block">
          <NavigationMenuList className="flex items-center gap-4 lg:gap-8">
            {navigationItems.map((item, index) => (
              <NavigationMenuItem key={index}>
                <NavigationMenuLink asChild>
                  <Link href={item.path} className="inline-flex flex-col items-start px-0 py-0.5 cursor-pointer">
                    <span className={`text-sm lg:text-base font-body-text-l font-[number:var(--body-text-l-font-weight)] ${
                      variant === 'light' ? 'text-[#4a4a4a] hover:text-[#fd6a4c]' : 'text-[#c6c9d1] hover:text-[#80DEE5]'
                    } tracking-[var(--body-text-l-letter-spacing)] leading-[var(--body-text-l-line-height)] whitespace-nowrap [font-style:var(--body-text-l-font-style)] transition-colors duration-200`}>
                      {item.label}
                    </span>
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
            
            {/* AI Mode Button */}
            <NavigationMenuItem>
              <button
                onClick={() => setIsAIModePanelOpen(true)}
                className={`inline-flex items-center justify-center px-4 md:px-6 lg:px-8 py-2 md:py-3 rounded-full border-2 border-[#fd6a4c] bg-transparent ${
                  variant === 'light' ? 'hover:bg-black/10' : 'hover:bg-white/10'
                } text-sm md:text-base transition-colors`}
              >
                <span className="font-bold text-[#fd6a4c] leading-5">
                  View As AI
                </span>
              </button>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden w-full pb-4">
          <div className="flex flex-col gap-2 pt-[15px] pb-[15px]">
            {navigationItems.map((item, index) => (
              <Link
                key={index}
                href={item.path}
                className={`px-4 py-3 ${
                  variant === 'light'
                    ? 'text-black hover:text-[#fd6a4c] hover:bg-black/5'
                    : 'text-white hover:text-[#80DEE5] hover:bg-white/5'
                } rounded transition-colors`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            
            {/* AI Mode Button Mobile */}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                setIsAIModePanelOpen(true);
              }}
              className={`px-4 py-3 text-left ${
                variant === 'light'
                  ? 'text-black hover:text-[#fd6a4c] hover:bg-black/5'
                  : 'text-white hover:text-[#80DEE5] hover:bg-white/5'
              } rounded transition-colors`}
            >
              View As AI
            </button>
          </div>
        </div>
      )}
      
      {/* AI Mode Panel */}
      <AIModePanel 
        isOpen={isAIModePanelOpen} 
        onClose={() => setIsAIModePanelOpen(false)}
        currentPath={location}
      />
    </nav>
    </>
  );
};
