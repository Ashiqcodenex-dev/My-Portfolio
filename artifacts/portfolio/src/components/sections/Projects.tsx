import { motion } from "framer-motion";
import project1 from "@/assets/project-1.png";
import project2 from "@/assets/project-2.png";
import project3 from "@/assets/project-3.png";
import { SiGithub, SiReact, SiTailwindcss, SiTypescript, SiNodedotjs, SiFramer } from "react-icons/si";

const projects = [
  {
    id: 1,
    title: "Aura Analytics",
    description: "A high-performance financial dashboard for visualizing real-time market data. Built with React, WebSockets, and complex D3 visualizations in a refined dark mode UI.",
    image: project1,
    tech: [SiReact, SiTypescript, SiTailwindcss],
    links: { github: "#", live: "#" }
  },
  {
    id: 2,
    title: "Nova Vault",
    description: "Secure, minimal mobile banking interface designed for modern wealth management. Focuses on typographic hierarchy and butter-smooth micro-interactions.",
    image: project2,
    tech: [SiReact, SiFramer],
    links: { github: "#", live: "#" }
  },
  {
    id: 3,
    title: "Nexus CLI GUI",
    description: "A sleek, terminal-inspired desktop application for managing local developer environments and Docker containers. Heavy emphasis on keyboard navigation.",
    image: project3,
    tech: [SiReact, SiTypescript, SiNodedotjs],
    links: { github: "#", live: "#" }
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 flex items-center gap-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold">Selected Works</h2>
          <div className="h-px bg-border flex-1 max-w-md" />
        </motion.div>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="w-full lg:w-3/5 relative group">
                <div className="absolute -inset-4 bg-primary/5 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative overflow-hidden rounded-lg border border-border/50 bg-card">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105 mix-blend-luminosity hover:mix-blend-normal"
                  />
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
                </div>
              </div>

              <div className="w-full lg:w-2/5 flex flex-col justify-center">
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <div className="bg-card/50 backdrop-blur-sm border border-border/50 p-6 rounded-lg mb-6 shadow-xl relative z-10 lg:-ml-12 lg:mr-0 group-hover:border-primary/30 transition-colors duration-300">
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className={`flex items-center gap-4 mb-8 text-muted-foreground`}>
                  {project.tech.map((Icon, i) => (
                    <Icon key={i} className="text-xl hover:text-primary transition-colors" />
                  ))}
                </div>
                <div className="flex gap-4">
                  <a href={project.links.github} className="inline-flex items-center gap-2 text-sm font-mono hover:text-primary transition-colors">
                    <SiGithub /> Source Code
                  </a>
                  <a href={project.links.live} className="inline-flex items-center gap-2 text-sm font-mono hover:text-primary transition-colors">
                    Live Demo <span className="text-primary ml-1">↗</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}