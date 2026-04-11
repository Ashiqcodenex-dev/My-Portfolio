import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const counterRef = useRef<HTMLSpanElement>(null);
  const projectsRef = useRef<HTMLSpanElement>(null);
  const speedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!counterRef.current || !projectsRef.current || !speedRef.current) return;

    ScrollTrigger.create({
      trigger: "#about",
      start: "top 70%",
      onEnter: () => {
        gsap.to(counterRef.current, {
          innerHTML: 2,
          duration: 2,
          snap: { innerHTML: 1 },
          ease: "power2.out"
        });
        
        gsap.to(projectsRef.current, {
          innerHTML: 6,
          duration: 2,
          snap: { innerHTML: 1 },
          ease: "power2.out"
        });

        gsap.to(speedRef.current, {
          innerHTML: 15,
          duration: 2,
          snap: { innerHTML: 1 },
          ease: "power2.out"
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section id="about" className="py-32 relative z-10 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex items-center gap-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
            <span className="font-mono text-primary text-xl md:text-2xl font-normal mt-1">01.</span> 
            About Me
          </h2>
          <div className="h-px bg-border flex-1 max-w-sm" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 items-start">
          <motion.div 
            className="w-full lg:w-3/5 space-y-6 text-lg text-muted-foreground leading-relaxed"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p>
              Passionate MERN Stack & Web Developer with hands-on experience building secure, scalable, and user-focused applications. 
              Skilled in JavaScript, React, Node.js, and MongoDB with strong knowledge of RESTful APIs and cloud platforms (AWS, Azure, GCP).
            </p>
            <p>
              Also experienced in WordPress and Shopify development, enabling businesses to build modern e-commerce solutions. 
              Adept at working in Agile teams and delivering clean, efficient code.
            </p>
            <p>
              Seeking opportunities to contribute to innovative digital solutions. I am currently honing my full-stack skills at Techolas Technologies while actively working as a Software Engineer at Codenex Solutions Pvt LLP.
            </p>
          </motion.div>

          <motion.div 
            className="w-full lg:w-2/5"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-card border border-border/50 p-6 rounded-lg flex flex-col justify-center items-center text-center">
                <span className="text-4xl font-bold text-primary mb-2 flex">
                  <span ref={counterRef}>0</span>+
                </span>
                <span className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Years Exp.</span>
              </div>
              <div className="bg-card border border-border/50 p-6 rounded-lg flex flex-col justify-center items-center text-center">
                <span className="text-4xl font-bold text-primary mb-2 flex">
                  <span ref={projectsRef}>0</span>
                </span>
                <span className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Projects</span>
              </div>
              <div className="bg-card border border-border/50 p-6 rounded-lg flex flex-col justify-center items-center text-center md:col-span-2">
                <span className="text-4xl font-bold text-primary mb-2 flex">
                  <span ref={speedRef}>0</span>%
                </span>
                <span className="text-sm font-mono text-muted-foreground uppercase tracking-wider">Faster Delivery with Custom UI</span>
              </div>
            </div>
            
            <div className="mt-8 border border-border/50 bg-card p-6 rounded-lg">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="text-primary font-mono">▸</span> Education
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-foreground font-medium">MERN Stack Development</h4>
                  <p className="text-sm text-muted-foreground font-mono">Techolas Technologies Pvt Ltd | Aug 2024–Present</p>
                </div>
                <div>
                  <h4 className="text-foreground font-medium">BSc in Computer Science</h4>
                  <p className="text-sm text-muted-foreground font-mono">University of Calicut | Apr 2021–Jul 2024</p>
                </div>
              </div>
            </div>
            <div className="mt-8 border border-border/50 bg-card p-6 rounded-lg">
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="text-primary font-mono">▸</span> Languages
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-border/50 pb-2">
                  <span className="text-foreground font-medium">English</span>
                  <span className="text-sm text-primary font-mono">Highly Proficient</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-foreground font-medium">Malayalam</span>
                  <span className="text-sm text-primary font-mono">Native Speaker</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
