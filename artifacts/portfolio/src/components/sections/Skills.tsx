import { motion } from "framer-motion";
import { SiReact, SiTypescript, SiTailwindcss, SiNodedotjs, SiFramer, SiNextdotjs, SiGraphql, SiPostgresql, SiFigma } from "react-icons/si";

const skills = [
  { name: "React", icon: SiReact, category: "Frontend" },
  { name: "TypeScript", icon: SiTypescript, category: "Language" },
  { name: "Next.js", icon: SiNextdotjs, category: "Framework" },
  { name: "Tailwind CSS", icon: SiTailwindcss, category: "Styling" },
  { name: "Framer Motion", icon: SiFramer, category: "Animation" },
  { name: "Node.js", icon: SiNodedotjs, category: "Backend" },
  { name: "GraphQL", icon: SiGraphql, category: "API" },
  { name: "PostgreSQL", icon: SiPostgresql, category: "Database" },
  { name: "Figma", icon: SiFigma, category: "Design" },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold mb-8">Technical Arsenal</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group flex flex-col items-center justify-center p-6 bg-card border border-border/50 rounded-lg hover:border-primary/50 transition-colors duration-300"
              >
                <skill.icon className="text-4xl text-muted-foreground group-hover:text-primary transition-colors duration-300 mb-4" />
                <span className="font-mono text-sm font-medium">{skill.name}</span>
                <span className="text-xs text-muted-foreground mt-1">{skill.category}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}