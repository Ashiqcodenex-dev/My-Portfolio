import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { animate, stagger } from "animejs";

const skillCategories = [
  {
    name: "Languages",
    skills: ["HTML", "CSS", "JavaScript", "PHP"]
  },
  {
    name: "Database",
    skills: ["MongoDB"]
  },
  {
    name: "Frameworks & Libraries",
    skills: ["React", "Node.js", "Express.js", "Three.js", "Bootstrap"]
  },
  {
    name: "CMS",
    skills: ["WordPress", "Shopify", "Liquid", "WooCommerce"]
  },
  {
    name: "Tools",
    skills: ["Git", "VS Code", "Postman"]
  }
];

export default function Skills() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    let animation: gsap.core.Tween;
    let marqueeNode: HTMLDivElement | null = null;
    let handleMouseEnter: () => void;
    let handleMouseLeave: () => void;

    if (marqueeRef.current) {
      marqueeNode = marqueeRef.current;
      gsap.set(marqueeNode, { force3D: true });
      animation = gsap.to(marqueeNode, {
        xPercent: -50,
        ease: "none",
        duration: 25,
        repeat: -1,
      });

      handleMouseEnter = () => {
        gsap.to(animation, { timeScale: 0.15, duration: 0.5 });
      };
      
      handleMouseLeave = () => {
        gsap.to(animation, { timeScale: 1, duration: 0.5 });
      };

      marqueeNode.addEventListener('mouseenter', handleMouseEnter);
      marqueeNode.addEventListener('mouseleave', handleMouseLeave);
    }

    // AnimeJS for category stagger
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animate('.skill-category-label', {
            translateX: [-30, 0],
            opacity: [0, 1],
            delay: stagger(150),
            duration: 800,
            easing: 'easeOutExpo'
          });
          observer.disconnect();
        }
      });
    }, { threshold: 0.1 });

    const section = document.getElementById('skills');
    if (section) observer.observe(section);

    return () => {
      observer.disconnect();
      if (marqueeNode && handleMouseEnter && handleMouseLeave) {
        marqueeNode.removeEventListener('mouseenter', handleMouseEnter);
        marqueeNode.removeEventListener('mouseleave', handleMouseLeave);
      }
      if (animation) animation.kill();
    };
  }, []);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-background z-10">
      <div className="container mx-auto px-6 md:px-12 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex items-center gap-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
            <span className="font-mono text-primary text-xl md:text-2xl font-normal mt-1">02.</span> 
            Technical Skills
          </h2>
          <div className="h-px bg-border flex-1 max-w-sm" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {skillCategories.map((category, index) => (
            <div key={category.name} className="space-y-4">
              <h3 className="skill-category-label text-xl font-mono text-foreground font-medium flex items-center gap-2 opacity-0">
                <span className="text-primary text-sm">/</span> {category.name}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 + index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.05 }}
                    className="px-4 py-2 bg-card border border-border/50 text-muted-foreground rounded font-mono text-sm shadow-sm hover:border-primary hover:text-primary hover:shadow-[0_0_15px_rgba(124,58,237,0.3)] transition-all duration-300 cursor-default"
                    data-interactive="true"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GSAP Marquee */}
      <div className="w-full overflow-hidden py-10 border-y border-border/30 bg-card/30 mt-16 flex whitespace-nowrap group">
        <div ref={marqueeRef} className="flex gap-8 items-center text-4xl md:text-6xl font-bold font-mono uppercase text-foreground md:text-muted/30 group-hover:text-foreground transition-colors duration-500 tracking-widest min-w-max will-change-transform">
          <span>HTML</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>CSS</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>JavaScript</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>React</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>Node.js</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>MongoDB</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>Shopify</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>WordPress</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          {/* Duplicate for infinite loop */}
          <span>HTML</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>CSS</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>JavaScript</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>React</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>Node.js</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>MongoDB</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>Shopify</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
          <span>WordPress</span><span className="text-primary md:text-primary/30 group-hover:text-primary transition-colors duration-500">✦</span>
        </div>
      </div>
    </section>
  );
}
