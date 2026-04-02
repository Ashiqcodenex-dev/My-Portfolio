import { motion, useScroll, useTransform } from "framer-motion";
import heroArt from "@/assets/hero-art.png";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden">
      {/* Background artwork with parallax */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0 flex items-center justify-center opacity-30 pointer-events-none"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/80 to-background z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background z-10" />
        <img 
          src={heroArt} 
          alt="Abstract background" 
          className="w-full h-full object-cover object-center max-w-[1200px] max-h-[800px] mix-blend-screen opacity-50"
        />
      </motion.div>

      <div className="container px-6 md:px-12 mx-auto relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-primary font-mono text-sm md:text-base tracking-widest uppercase mb-6">
              System Online // 01
            </h2>
          </motion.div>

          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground leading-[1.1] mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Engineering <br className="hidden md:block" />
            <span className="text-muted-foreground">Digital</span> Experiences.
          </motion.h1>

          <motion.p 
            className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            I am Elias Thorne, a senior design engineer specializing in dark-mode interfaces, complex web applications, and interaction design. Building at the intersection of aesthetic precision and technical rigor.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-6 items-center"
          >
            <a 
              href="#projects" 
              className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md bg-primary px-8 font-medium text-primary-foreground transition-all duration-300 hover:bg-primary/90 hover:scale-105 active:scale-95"
            >
              <span>View Work</span>
            </a>
            <a 
              href="#contact" 
              className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-md border border-border bg-transparent px-8 font-medium text-foreground transition-all hover:bg-muted hover:text-foreground active:scale-95"
            >
              <span>Initiate Contact</span>
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div 
        className="absolute bottom-12 left-6 md:left-12 flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
        <div className="w-[1px] h-12 bg-border relative overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/2 bg-primary"
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}