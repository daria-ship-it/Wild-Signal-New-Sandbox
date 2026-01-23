import React, { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import graphicMarkLight from "@assets/Graphic-Mark-Light_1761624144324.png";

interface FooterSectionProps {
  variant?: 'dark' | 'light';
}

export const FooterSection = ({ variant = 'dark' }: FooterSectionProps): JSX.Element => {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Thanks for subscribing!");
        setEmail("");
      } else {
        setMessage(data.message || "Failed to subscribe. Please try again.");
      }
    } catch (error) {
      setMessage("An error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className={`flex flex-col items-start gap-8 md:gap-12 pt-12 md:pt-16 pb-6 md:pb-8 px-4 md:px-12 lg:px-28 relative ${
      variant === 'light' ? 'bg-white border-t border-[#00000015]' : 'bg-[#010616] border-t border-[#ffffff1a]'
    }`}>
      <div className="flex flex-col md:flex-row items-start justify-between gap-8 md:gap-12 lg:gap-16 relative w-full">
        {/* SERVICES and COMPANY wrapper for mobile row */}
        <div className="flex flex-row md:contents gap-8 w-full md:w-auto">
          {/* SERVICES */}
          <div className="flex flex-col items-start gap-4 md:gap-6 flex-1">
            <h3 className="font-bold text-sm text-[#fd6a4c] uppercase tracking-wider">
              SERVICES
            </h3>
            <div className="flex flex-col items-start gap-3">
              <Link href="/what-we-do" className={`text-sm md:text-base ${
                variant === 'light' ? 'text-[#666666] hover:text-black' : 'text-[#c6c9d1] hover:text-white'
              } transition-colors cursor-pointer`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                What We Do
              </Link>
              <Link href="/sample-signals" className={`text-sm md:text-base ${
                variant === 'light' ? 'text-[#666666] hover:text-black' : 'text-[#c6c9d1] hover:text-white'
              } transition-colors cursor-pointer`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Open Data
              </Link>
            </div>
          </div>

          {/* COMPANY */}
          <div className="flex flex-col items-start gap-4 md:gap-6 flex-1">
            <h3 className="font-bold text-sm text-[#fd6a4c] uppercase tracking-wider">
              COMPANY
            </h3>
            <div className="flex flex-col items-start gap-3">
              <Link href="/about" className={`text-sm md:text-base ${
                variant === 'light' ? 'text-[#666666] hover:text-black' : 'text-[#c6c9d1] hover:text-white'
              } transition-colors cursor-pointer`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                About Us
              </Link>
              <Link href="/dispatches" className={`text-sm md:text-base ${
                variant === 'light' ? 'text-[#666666] hover:text-black' : 'text-[#c6c9d1] hover:text-white'
              } transition-colors cursor-pointer`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Dispatches
              </Link>
              <Link href="/jobs" className={`text-sm md:text-base ${
                variant === 'light' ? 'text-[#666666] hover:text-black' : 'text-[#c6c9d1] hover:text-white'
              } transition-colors cursor-pointer`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Jobs
              </Link>
              <Link href="/contact" className={`text-sm md:text-base ${
                variant === 'light' ? 'text-[#666666] hover:text-black' : 'text-[#c6c9d1] hover:text-white'
              } transition-colors cursor-pointer`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Connect
              </Link>
            </div>
          </div>
        </div>

        {/* STAY IN THE LOOP */}
        <div className="flex flex-col items-start gap-4 md:gap-6 flex-1 md:flex-[2] w-full">
          <h3 className="font-bold text-sm text-[#fd6a4c] uppercase tracking-wider">
            STAY IN THE LOOP
          </h3>
          <p className={`text-sm md:text-base ${
            variant === 'light' ? 'text-[#666666]' : 'text-[#c6c9d1]'
          } leading-6`}>
            All killer, no filler, with a semi-consistent cadence.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-3 w-full max-w-md">
            <div className="flex flex-col md:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`flex-1 h-[44px] ${
                  variant === 'light'
                    ? 'bg-black/5 border-black/10 text-black placeholder:text-[#666666]/60 focus:border-[#fd6a4c] focus:ring-[#fd6a4c]'
                    : 'bg-white/5 border-white/10 text-white placeholder:text-[#c6c9d1]/60 focus:border-[#80DEE5] focus:ring-[#80DEE5]'
                } placeholder:italic text-sm md:text-base`}
                required
                disabled={isSubmitting}
              />
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-[44px] bg-[#fd6a4c] hover:bg-[#fd6a4c]/90 text-white font-normal px-4 md:px-6 py-2 uppercase text-sm md:text-base disabled:opacity-50"
              >
                {isSubmitting ? "Subscribing..." : "Subscribe"}
              </Button>
            </div>
            {message && (
              <p className={`text-sm ${message.includes("Thanks") ? "text-green-400" : "text-red-400"}`}>
                {message}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Copyright */}
      <div className={`flex flex-col items-center gap-6 relative w-full pt-6 md:pt-8 ${
        variant === 'light' ? 'border-t border-[#00000015]' : 'border-t border-[#ffffff1a]'
      }`}>
        <div className="flex flex-row items-center gap-2 md:gap-4">
          <p className={`text-xs md:text-sm ${
            variant === 'light' ? 'text-[#666666]' : 'text-[#c6c9d1]'
          }`}>
            <Link href="/reddit-signal" className={`${
              variant === 'light' ? 'hover:text-[#fd6a4c]' : 'hover:text-[#80dee5]'
            } transition-colors cursor-pointer`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              ©
            </Link>{" "}
            <Link href="/blog-evaluation" className={`${
              variant === 'light' ? 'hover:text-[#fd6a4c]' : 'hover:text-[#80dee5]'
            } transition-colors cursor-pointer`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} data-testid="link-blog-evaluation-year">
              2025
            </Link> Wild Signal. All rights reserved.
          </p>
          <span className={`${
            variant === 'light' ? 'text-[#666666]' : 'text-[#c6c9d1]'
          }`}>·</span>
          <Link href="/privacy-policy" className={`text-xs md:text-sm ${
            variant === 'light' ? 'text-[#666666] hover:text-[#fd6a4c]' : 'text-[#c6c9d1] hover:text-[#80dee5]'
          } transition-colors`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Policies
          </Link>
        </div>
        
        {/* Graphic Mark Ornament */}
        <Link href="/">
          <div 
            className="group cursor-pointer"
            onClick={(e) => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <img 
              src={graphicMarkLight} 
              alt="Wild Signal" 
              className={`h-12 w-auto opacity-30 group-hover:opacity-100 transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-6 ${
                variant === 'light' ? 'invert' : ''
              }`}
              width="48"
              height="48"
            />
          </div>
        </Link>
      </div>
    </footer>
  );
};
