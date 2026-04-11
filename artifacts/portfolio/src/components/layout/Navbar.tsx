import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border/50 py-3" : "bg-transparent py-5"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          <a href="#home" data-testid="link-home" className="text-2xl font-bold font-mono tracking-tighter text-foreground group relative z-50">
            <span className="text-primary group-hover:text-primary/80 transition-colors">A</span>
            <span className="text-foreground group-hover:text-primary transition-colors">SQK</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <a
                key={link.name}
                href={link.href}
                data-testid={`link-nav-${link.name.toLowerCase()}`}
                className="text-sm font-mono text-muted-foreground hover:text-primary transition-colors tracking-wider flex items-center gap-1 group"
              >
                <span className="text-primary/50 text-xs group-hover:text-primary transition-colors">0{i + 1}.</span>
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              data-testid="button-nav-resume"
              className="text-sm font-mono border border-primary/50 text-primary px-4 py-2 hover:bg-primary/10 transition-colors tracking-wider"
            >
              Resume
            </a>
          </nav>

          {/* Mobile menu toggle */}
          <div className="md:hidden flex items-center relative z-50">
            <button 
              className="text-foreground p-2 group" 
              data-testid="button-mobile-menu"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              <div className={`h-0.5 bg-current group-hover:bg-primary transition-all duration-300 ease-in-out ${isOpen ? "w-6 rotate-45 translate-y-[8px]" : "w-6 mb-1.5"}`} />
              <div className={`h-0.5 bg-current group-hover:bg-primary transition-all duration-300 ease-in-out ${isOpen ? "w-0 opacity-0 mb-0" : "w-4 mb-1.5"}`} />
              <div className={`h-0.5 bg-current group-hover:bg-primary transition-all duration-300 ease-in-out ${isOpen ? "w-6 -rotate-45" : "w-6"}`} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-[90] bg-background md:hidden flex flex-col items-center justify-center min-h-[100dvh]"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.2 }}
                  onClick={() => setIsOpen(false)}
                  className="group flex flex-col items-center"
                >
                  <span className="text-primary font-mono text-sm mb-2 opacity-70 group-hover:opacity-100 transition-opacity">
                    0{i + 1}.
                  </span>
                  <span className="text-3xl font-bold font-mono tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {link.name}
                  </span>
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * navLinks.length + 0.2 }}
                onClick={() => setIsOpen(false)}
                className="mt-4 text-lg font-mono border-2 border-primary text-primary px-8 py-3 hover:bg-primary/10 transition-colors tracking-wider"
              >
                Resume
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
