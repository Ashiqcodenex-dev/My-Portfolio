import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

const navLinks = [
  { name: "01. Home", href: "#home" },
  { name: "02. About", href: "#about" },
  { name: "03. Projects", href: "#projects" },
  { name: "04. Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border/50" : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <a href="#home" className="text-xl font-bold tracking-tighter text-foreground hover:text-primary transition-colors">
          E.T.
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-mono text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider"
            >
              {link.name}
            </a>
          ))}
          <a
            href="/resume.pdf"
            className="text-sm font-mono border border-primary/50 text-primary px-4 py-2 rounded hover:bg-primary/10 transition-colors uppercase tracking-wider"
          >
            Resume
          </a>
        </nav>

        {/* Mobile menu could be added here, keeping simple for now */}
        <div className="md:hidden flex items-center">
          <button className="text-foreground p-2">
            <div className="w-6 h-0.5 bg-current mb-1.5" />
            <div className="w-4 h-0.5 bg-current mb-1.5" />
            <div className="w-6 h-0.5 bg-current" />
          </button>
        </div>
      </div>
    </motion.header>
  );
}