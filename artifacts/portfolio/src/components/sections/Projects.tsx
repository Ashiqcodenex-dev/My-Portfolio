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

const projects = [
  {
    id: 1,
    title: "E-Barber Website",
    date: "Dec 2024",
    description: "Web-based appointment booking system designed specifically for foreign tourists seeking premium barbershop services.",
    image: projectEbarber,
    tech: [SiHtml5, SiCss, SiJavascript],
    techNames: ["HTML", "CSS", "JavaScript"]
  },
  {
    id: 2,
    title: "Weather App",
    date: "Apr–May 2025",
    description: "Full-stack application featuring real-time updates via OpenWeatherMap API, 30-day historical data stored in MongoDB with location/date filters, and a responsive UI.",
    image: projectWeather,
    tech: [SiReact, SiNodedotjs, SiMongodb, SiTailwindcss],
    techNames: ["React", "Node.js", "Express", "MongoDB", "Tailwind"]
  },
  {
    id: 3,
    title: "Shaalah.com",
    date: "Jun 2025",
    description: "Designed responsive Shopify E-Commerce store, managed product catalog, and integrated secure payment gateways.",
    image: projectShaalah,
    tech: [SiShopify],
    techNames: ["Shopify E-Commerce"]
  },
  {
    id: 4,
    title: "Secretscrush.com",
    date: "Jun–Jul 2025",
    description: "Custom Shopify Online Store theme with advanced product filters, product variants, and extensive SEO optimization.",
    image: projectSecretscrush,
    tech: [SiShopify],
    techNames: ["Shopify", "Liquid", "SEO"]
  },
  {
    id: 5,
    title: "Sangriti.com",
    date: "Jun–Jul 2025",
    description: "Fully functional Shopify store for apparel and lifestyle. Configured complex shipping rules, tax settings, and marketing tools.",
    image: projectSangriti,
    tech: [SiShopify],
    techNames: ["Shopify Fashion & Lifestyle"]
  },
  {
    id: 6,
    title: "Taxiskerala.com",
    date: "Jul–Aug 2025",
    description: "Responsive WordPress taxi booking site with integrated booking plugins, contact forms, and local SEO optimization.",
    image: projectTaxi,
    tech: [SiWordpress],
    techNames: ["WordPress", "Booking Plugins", "SEO"]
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
