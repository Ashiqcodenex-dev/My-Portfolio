import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border/50 py-3" : "bg-transparent py-5"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#home" data-testid="link-home" className="text-2xl font-bold font-mono tracking-tighter text-foreground group">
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
        <div className="md:hidden flex items-center">
          <button className="text-foreground p-2 group" data-testid="button-mobile-menu">
            <div className="w-6 h-0.5 bg-current mb-1.5 group-hover:bg-primary transition-colors" />
            <div className="w-4 h-0.5 bg-current mb-1.5 group-hover:bg-primary transition-colors" />
            <div className="w-6 h-0.5 bg-current group-hover:bg-primary transition-colors" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}
