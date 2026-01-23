import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Send } from "lucide-react";
import { BackToTop } from "@/components/BackToTop";

function updateSeoTags() {
  document.title = "Contact - Let's Talk | Wild Signal";
  
  const metaUpdates: Record<string, string> = {
    'description': 'Get in touch with Wild Signal. Whether you\'re a brand exploring GEO and AI search, or talent looking for something that matters—let\'s find out if we\'re a fit.',
    'og:title': 'Contact - Let\'s Talk | Wild Signal',
    'og:description': 'We\'re selective, but we\'re listening. Start a conversation.',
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

type ContactType = "brand" | "talent";

export default function ContactPage() {
  const [contactType, setContactType] = useState<ContactType>("brand");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    updateSeoTags();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <div className="film-grain" />
      <div className="scanlines" />

      <header className="relative px-4 md:px-8 lg:px-16 pt-8 pb-4 z-10">
        <Link href="/" className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors group" data-testid="link-back-home">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to Home</span>
        </Link>
      </header>

      <section className="relative min-h-[50vh] flex items-center justify-center px-4 md:px-8 lg:px-16 pt-16 md:pt-24 pb-8">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-bold mb-6 animated-gradient-text" data-testid="text-page-title">
            Let's talk.
          </h1>
          <p className="text-lg md:text-xl text-foreground/50 font-light" data-testid="text-page-subtitle">
            In search of mutualism.
          </p>
        </motion.div>
      </section>

      <section className="relative px-4 md:px-8 lg:px-16 pt-4 pb-12 md:pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-20">
            <motion.div
              className={`group cursor-pointer p-8 md:p-10 rounded-lg border transition-all duration-300 ${
                contactType === "brand" 
                  ? "border-primary/50 bg-primary/5" 
                  : "border-foreground/10 hover:border-foreground/20"
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              onClick={() => setContactType("brand")}
              data-testid="card-brands"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                  contactType === "brand" ? "border-primary" : "border-foreground/30"
                }`}>
                  {contactType === "brand" && (
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  )}
                </div>
                <span className="text-sm font-medium text-foreground/60 uppercase tracking-wider">Brands</span>
              </div>
              
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-2">
                You've got a brand.
              </h2>
              <p className="font-serif text-2xl md:text-3xl font-bold text-primary mb-6">
                We've got the signal.
              </p>
              
              <p className="text-foreground/70 leading-relaxed mb-6">
                If you're thinking about GEO, data backed creative, or communications that compound, swipe right.
              </p>
              
              <button
                onClick={() => setContactType("brand")}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-md font-medium transition-all ${
                  contactType === "brand"
                    ? "bg-primary text-background"
                    : "border border-primary/50 text-primary hover:bg-primary/10"
                }`}
                data-testid="button-start-conversation"
              >
                Start a Conversation
              </button>
            </motion.div>

            <motion.div
              className={`group cursor-pointer p-8 md:p-10 rounded-lg border transition-all duration-300 ${
                contactType === "talent" 
                  ? "border-accent/50 bg-accent/5" 
                  : "border-foreground/10 hover:border-foreground/20"
              }`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              onClick={() => setContactType("talent")}
              data-testid="card-talent"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                  contactType === "talent" ? "border-accent" : "border-foreground/30"
                }`}>
                  {contactType === "talent" && (
                    <div className="w-2 h-2 rounded-full bg-accent" />
                  )}
                </div>
                <span className="text-sm font-medium text-foreground/60 uppercase tracking-wider">Talent</span>
              </div>
              
              <h2 className="font-serif text-2xl md:text-3xl font-bold mb-6">
                This won't be 'normal'
              </h2>
              
              <p className="text-foreground/70 leading-relaxed mb-4">
                We're building something brand new with intention and energy. We need help. But not the help of folks rooted in the past or obsessed with polish or internal perfection.
              </p>
              
              <p className="text-foreground/70 leading-relaxed mb-6">
                Also, we're having a blast and will do all we can to be sure you do too.
              </p>
              
              <button
                onClick={() => setContactType("talent")}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-md font-medium transition-all ${
                  contactType === "talent"
                    ? "bg-accent text-background"
                    : "border border-accent/50 text-accent hover:bg-accent/10"
                }`}
                data-testid="button-say-hi"
              >
                Say Hi
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative px-4 md:px-8 lg:px-16 py-12 md:py-20">
        <motion.div 
          className="max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {isSubmitted ? (
            <motion.div
              className="text-center py-16"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                <Send className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-serif text-3xl font-bold mb-4">Message sent.</h3>
              <p className="text-foreground/60 text-lg">
                We'll be in touch soon.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="form-contact">
              <div className="flex items-center justify-center gap-6 mb-8">
                <button
                  type="button"
                  onClick={() => setContactType("brand")}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    contactType === "brand"
                      ? "bg-primary text-background"
                      : "bg-foreground/10 text-foreground/60 hover:bg-foreground/15"
                  }`}
                  data-testid="toggle-brand"
                >
                  Brand
                </button>
                <button
                  type="button"
                  onClick={() => setContactType("talent")}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                    contactType === "talent"
                      ? "bg-accent text-background"
                      : "bg-foreground/10 text-foreground/60 hover:bg-foreground/15"
                  }`}
                  data-testid="toggle-talent"
                >
                  Talent
                </button>
              </div>

              <div>
                <input
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-foreground/5 border border-foreground/10 rounded-lg px-5 py-4 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary/50 transition-colors"
                  data-testid="input-name"
                />
              </div>

              <div>
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-foreground/5 border border-foreground/10 rounded-lg px-5 py-4 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary/50 transition-colors"
                  data-testid="input-email"
                />
              </div>

              <div>
                <textarea
                  placeholder="What's on your mind?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  className="w-full bg-foreground/5 border border-foreground/10 rounded-lg px-5 py-4 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                  data-testid="input-message"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-300 ${
                  contactType === "brand"
                    ? "bg-gradient-to-r from-primary to-primary/80 text-background hover:shadow-[0_0_30px_rgba(78,205,196,0.4)]"
                    : "bg-gradient-to-r from-accent to-accent/80 text-background hover:shadow-[0_0_30px_rgba(232,132,107,0.4)]"
                } disabled:opacity-50 disabled:cursor-not-allowed`}
                data-testid="button-submit"
              >
                {isSubmitting ? "Sending..." : "Send it"}
              </button>
            </form>
          )}
        </motion.div>
      </section>

      <section className="relative px-4 md:px-8 lg:px-16 py-16 md:py-24">
        <motion.div 
          className="max-w-2xl mx-auto text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-foreground/40 text-lg leading-relaxed">
            We respond to everyone.<br />
            Usually within 48 hours.<br />
            <span className="text-foreground/60">Sometimes faster if you make us laugh.</span>
          </p>
        </motion.div>
      </section>

      <footer className="px-4 md:px-8 lg:px-16 py-12 border-t border-foreground/10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-foreground/50" data-testid="text-copyright">
            © 2025 Wild Signal. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/" className="text-sm text-foreground/50 hover:text-primary transition-colors" data-testid="link-footer-home">Home</Link>
            <Link href="/dispatches" className="text-sm text-foreground/50 hover:text-primary transition-colors" data-testid="link-footer-dispatches">Dispatches</Link>
            <Link href="/jobs" className="text-sm text-foreground/50 hover:text-primary transition-colors" data-testid="link-footer-jobs">Jobs</Link>
          </div>
        </div>
      </footer>

      <BackToTop />
    </div>
  );
}
