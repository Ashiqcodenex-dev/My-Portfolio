import { useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiGithub, SiReact, SiTailwindcss, SiNodedotjs, SiMongodb, SiWordpress, SiShopify, SiHtml5, SiCss, SiJavascript } from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

import projectEbarber from "@/assets/project-ebarber.png";
import projectWeather from "@/assets/project-weather.png";
import projectShaalah from "@/assets/project-shaalah.png";
import projectSecretscrush from "@/assets/project-secretscrush.png";
import projectSangriti from "@/assets/project-sangriti.png";
import projectTaxi from "@/assets/project-taxi.png";
import projectMcp from "@/assets/project-mcp.png";
import projectSpick from "@/assets/project-spick.png";

const projects = [
  {
    id: 0,
    title: "Shopify MCP + DeepSeek AI Agent",
    date: "Mar 2026",
    description: "AI-powered embedded Shopify app enabling store management via natural language. Integrates a local LLM (DeepSeek via Ollama) with a custom Model Context Protocol (MCP) server to execute intelligent commands against the Shopify Admin API.",
    image: projectMcp,
    tech: [SiShopify, SiReact, SiNodedotjs, SiTailwindcss],
    techNames: ["Shopify MCP", "DeepSeek-R1", "Remix", "Node.js"]
  },
  {
    id: 1,
    title: "Tornado Store",
    date: "Dec 2025 – Jan 2026",
    description: "Shopify E-commerce Website built from scratch. Created custom Shopify sections, templates, and dynamic components using Liquid, JavaScript, and Tailwind CSS. Implemented smooth scrolling using Lenis.js.",
    image: projectShaalah,
    tech: [SiShopify, SiHtml5, SiCss, SiJavascript, SiTailwindcss],
    techNames: ["Shopify", "Liquid", "Tailwind CSS", "Lenis.js"]
  },
  {
    id: 2,
    title: "Weather App",
    date: "Apr–May 2025",
    description: "Built a weather app integrating OpenWeatherMap API for real-time weather updates. Used MongoDB to store and fetch historical weather data with reliable performance and input validation.",
    image: projectWeather,
    tech: [SiReact, SiNodedotjs, SiMongodb, SiTailwindcss],
    techNames: ["React", "Node.js", "Express", "MongoDB", "Tailwind"]
  },
  {
    id: 3,
    title: "Spick & Span",
    date: "Jan–Feb 2026",
    description: "Custom WordPress Theme developed from scratch using PHP, Tailwind CSS, and JavaScript. Built dynamic templates and CMS-driven sections with an NPM-based build workflow for deployment.",
    image: projectSpick,
    tech: [SiWordpress, SiHtml5, SiTailwindcss, SiJavascript],
    techNames: ["WordPress", "PHP", "Tailwind CSS", "NPM"]
  }
];

function ProjectCard({ project, index }: { project: any, index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // 3D Tilt Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div 
      ref={cardRef}
      className={`project-card flex flex-col lg:flex-row gap-8 lg:gap-12 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-interactive="true"
    >
      <motion.div 
        className="w-full lg:w-3/5 relative group"
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <div className="absolute -inset-4 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ transform: "translateZ(-50px)" }} />
        <div className="relative overflow-hidden rounded-xl border border-border/50 bg-card shadow-2xl">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full aspect-[16/9] object-cover transform transition-transform duration-700 group-hover:scale-105"
          />
          {/* Glassmorphism overlay responding to mouse (parallax) */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none backdrop-blur-[2px]"
            style={{ 
              x: useTransform(x, [-0.5, 0.5], [20, -20]),
              y: useTransform(y, [-0.5, 0.5], [20, -20])
            }}
          />
        </div>
      </motion.div>

      <div className="w-full lg:w-2/5 flex flex-col justify-center z-10">
        <p className="font-mono text-primary mb-2 text-sm">{project.date}</p>
        <h3 className="text-2xl md:text-3xl font-bold mb-6 text-foreground">{project.title}</h3>
        
        <div className="bg-card border border-border/50 p-6 rounded-lg mb-6 shadow-xl relative lg:-ml-12 lg:mr-0 group-hover:border-primary/30 transition-colors duration-300 z-20">
          <p className="text-muted-foreground leading-relaxed">
            {project.description}
          </p>
        </div>
        
        <div className={`flex flex-wrap gap-x-4 gap-y-2 mb-8 font-mono text-xs text-muted-foreground ${index % 2 !== 0 ? 'lg:justify-end' : ''}`}>
          {project.techNames.map((name: string, i: number) => (
            <span key={i} className="px-2 py-1 bg-muted rounded text-foreground">{name}</span>
          ))}
        </div>
        
        <div className={`flex items-center gap-4 text-muted-foreground ${index % 2 !== 0 ? 'lg:justify-end' : ''}`}>
          {project.tech.map((Icon: any, i: number) => (
            <Icon key={i} className="text-xl hover:text-primary transition-colors" />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    
    // GSAP staggered reveal
    const cards = gsap.utils.toArray('.project-card');
    cards.forEach((card: any) => {
      gsap.fromTo(card, 
        { opacity: 0, y: 100 },
        {
          opacity: 1, 
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
          }
        }
      );
    });
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-32 relative bg-background z-10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-24 flex items-center gap-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
            <span className="font-mono text-primary text-xl md:text-2xl font-normal mt-1">04.</span> 
            Some Things I've Built
          </h2>
          <div className="h-px bg-border flex-1 max-w-md" />
        </motion.div>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
