import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { HamburgerMenu } from "@/components/HamburgerMenu";
import { SiteLogo } from "@/components/SiteLogo";

function setCanonical(url: string) {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function updateSeoTags() {
  document.title = "Contact | Wild Signal";
  setCanonical('https://wildsignal.agency/contact');
  
  const metaUpdates: Record<string, string> = {
    'description': 'Get in touch with Wild Signal.',
    'og:title': 'Contact | Wild Signal',
    'og:description': 'Let\'s talk.',
    'og:type': 'website',
    'og:url': 'https://wildsignal.agency/contact',
    'og:image': 'https://wildsignal.agency/og-image.png',
  };
  
  Object.entries(metaUpdates).forEach(([name, content]) => {
    const isOg = name.startsWith('og:');
    const selector = isOg ? `meta[property="${name}"]` : `meta[name="${name}"]`;
    let meta = document.querySelector(selector) as HTMLMetaElement | null;
    
    if (!meta) {
      meta = document.createElement('meta');
      if (isOg) {
        meta.setAttribute('property', name);
      } else {
        meta.setAttribute('name', name);
      }
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', content);
  });
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const [signalEmail, setSignalEmail] = useState("");
  const [signalSubmitted, setSignalSubmitted] = useState(false);

  useEffect(() => {
    updateSeoTags();
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  const handleSignalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: signalEmail }),
      });
      if (response.ok) {
        setSignalSubmitted(true);
        setSignalEmail("");
      }
    } catch (error) {
      console.error('Subscription error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="film-grain" />
      <div className="scanlines" />
      <HamburgerMenu />
      {/* Site Logo - fixed top right */}
      <div className="fixed top-4 right-4 z-50">
        <SiteLogo />
      </div>
      <main className="px-4 md:px-8 max-w-lg mx-auto">
        <section className="pt-32 md:pt-32 pb-20 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold mb-4" data-testid="text-page-title">
              Let's <span className="signal-tuning animated-gradient-text">talk</span>.
            </h1>
            <p className="text-lg text-foreground font-light" data-testid="text-page-subtitle">
              In search of{" "}
              <a 
                href="https://en.wikipedia.org/wiki/Mutualism_(biology)" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-foreground border-b border-dashed border-foreground/40 hover:border-primary hover:text-primary transition-all duration-300 pb-0.5"
                data-testid="link-mutualism"
              >
                mutualism
              </a>
              .
            </p>
          </motion.div>
        </section>

        <section className="pt-[0px] pb-[160px]">
          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <p className="font-serif text-2xl">Sent.</p>
            </motion.div>
          ) : (
            <motion.form 
              onSubmit={handleSubmit} 
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              data-testid="form-contact"
              {...{ toolname: "contact_wild_signal", tooldescription: "Send a message to Wild Signal, a GEO (Generative Engine Optimization) communications agency. Use this to inquire about GEO strategy, brand positioning in AI systems, or partnership opportunities. Requires sender name, email address, and a message." } as any}
            >
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-transparent border-b border-foreground/30 py-3 text-foreground placeholder:text-foreground/80 focus:outline-none focus:border-foreground/60 transition-colors"
                  data-testid="input-name"
                />
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-transparent border-b border-foreground/30 py-3 text-foreground placeholder:text-foreground/80 focus:outline-none focus:border-foreground/60 transition-colors"
                  data-testid="input-email"
                />
              </div>

              <div>
                <textarea
                  name="message"
                  placeholder="Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={4}
                  className="w-full bg-transparent border-b border-foreground/30 py-3 text-foreground placeholder:text-foreground/80 focus:outline-none focus:border-foreground/60 transition-colors resize-none"
                  data-testid="input-message"
                />
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="text-primary hover:text-primary/80 transition-colors disabled:opacity-50"
                  data-testid="button-submit"
                >
                  {isSubmitting ? "Sending..." : "Send"}
                </button>
              </div>
            </motion.form>
          )}
        </section>

        <section className="pb-32 md:pb-40">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-secondary uppercase tracking-wider mb-4 text-[16px]">Signal Flare</p>
            
            {signalSubmitted ? (
              <p className="text-sm text-foreground/80">See you soon-ish.</p>
            ) : (
              <>
                <p className="text-sm text-foreground/90 mb-6 leading-relaxed">
                  Selective, almost reluctant pings when an industry or agency signal breaks through the noise.
                </p>
                <form
                  onSubmit={handleSignalSubmit}
                  className="flex gap-4"
                  data-testid="form-signal-flare"
                  {...{ toolname: "subscribe_signal_flare", tooldescription: "Subscribe to Signal Flare, Wild Signal's newsletter. Selective, almost reluctant pings when an industry or agency signal breaks through the noise. Covers GEO insights, AI visibility trends, and communications strategy. Requires an email address." } as any}
                >
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={signalEmail}
                    onChange={(e) => setSignalEmail(e.target.value)}
                    required
                    className="flex-1 bg-transparent border-b border-foreground/30 py-2 text-sm text-foreground placeholder:text-foreground/75 focus:outline-none focus:border-foreground/60 transition-colors"
                    data-testid="input-signal-email"
                  />
                  <button
                    type="submit"
                    className="text-sm hover:text-foreground transition-colors text-[#50cec0]"
                    data-testid="button-signal-submit"
                  >
                    Subscribe
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </section>
      </main>
      <footer className="px-4 md:px-8 lg:px-16 py-12 border-t border-foreground/10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-foreground/60" data-testid="text-copyright">
            © 2026 Wild Signal
          </p>
          <div className="flex gap-6">
            <Link href="/" className="text-xs text-foreground/60 hover:text-foreground/80 transition-colors" data-testid="link-footer-home">Home</Link>
            <Link href="/dispatches" className="text-xs text-foreground/60 hover:text-foreground/80 transition-colors" data-testid="link-footer-dispatches">Dispatches</Link>
            <Link href="/jobs" className="text-xs text-foreground/60 hover:text-foreground/80 transition-colors" data-testid="link-footer-jobs">Jobs</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
