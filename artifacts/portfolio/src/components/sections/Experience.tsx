import { useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const jobs = [
  {
    id: "codenex",
    company: "Codenex Solutions Pvt LLP",
    role: "Software Engineer",
    date: "Sep 2025 – Present",
    location: "Calicut, Kerala",
    duties: [
      "Developed Shopify and WordPress websites from scratch, including custom theme development and advanced UI implementation.",
      "Built and customized Shopify themes using Liquid, HTML, CSS, and JavaScript to create responsive e-commerce experiences.",
      "Implemented WordPress theme and plugin customization using PHP, delivering scalable and maintainable solutions.",
      "Developed full-stack web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js) and integrated third-party APIs and payment gateways.",
      "Managed source code using Git, collaborated with teams, and optimized website performance and Core Web Vitals."
    ]
  },
  {
    id: "addax",
    company: "Addax Digital",
    role: "Web Developer",
    date: "Jun 2025 – Sep 2025",
    location: "Kochi, Kerala",
    duties: [
      "Designed and built custom websites using WordPress and Shopify",
      "Created and customized themes using HTML, CSS, JavaScript, and Liquid",
      "Developed eCommerce sites for small businesses and dropshipping stores",
      "Integrated third-party tools, plugins, and payment gateways",
      "Optimized websites for SEO, loading speed, and accessibility"
    ]
  },
  {
    id: "techolas",
    company: "Techolas Technologies Pvt Ltd",
    role: "MERN Stack Developer Intern",
    date: "Aug 2024 – Jan 2025",
    location: "Calicut, Kerala",
    duties: [
      "Built full-stack web applications using the MERN stack",
      "Developed rich front-end interfaces with React and Redux",
      "Created a custom UI component library — reduced dev time by 15%",
      "Optimized back-end performance through MongoDB query optimization and caching"
    ]
  }
];


export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="py-32 relative bg-background z-10">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl" ref={containerRef}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 flex items-center gap-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-3">
            <span className="font-mono text-primary text-xl md:text-2xl font-normal mt-1">03.</span> 
            Where I've Worked
          </h2>
          <div className="h-px bg-border flex-1 max-w-sm" />
        </motion.div>

        <div className="relative pl-8 md:pl-0">
          {/* Animated Timeline Line */}
          <div className="absolute left-[11px] md:left-1/2 md:-ml-[1px] top-0 bottom-0 w-[2px] bg-border origin-top h-full">
            <motion.div 
              className="absolute top-0 left-0 w-full bg-primary origin-top"
              style={{ scaleY, height: "100%" }}
            />
          </div>

          <div className="space-y-24">
            {jobs.map((job, index) => (
              <div key={job.id} className={`relative flex flex-col md:flex-row gap-8 md:gap-16 items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Dot */}
                <motion.div 
                  className="absolute left-[-21px] md:left-1/2 md:-ml-[10px] top-1 w-5 h-5 rounded-full border-4 border-background bg-primary z-10"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.4, delay: 0.2 }}
                />

                <div className="hidden md:block w-1/2" />
                
                <motion.div 
                  className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right'}`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, type: "spring" }}
                >
                  <h3 className="text-2xl font-bold text-foreground mb-1">{job.role}</h3>
                  <h4 className="text-xl font-medium text-primary mb-2">@ {job.company}</h4>
                  <div className="font-mono text-sm text-muted-foreground mb-6 flex flex-col md:flex-row gap-2 md:gap-4 justify-start md:justify-end">
                    <span>{job.date}</span>
                    <span className="hidden md:inline text-border">|</span>
                    <span>{job.location}</span>
                  </div>
                  
                  <ul className={`space-y-4 text-muted-foreground ${index % 2 === 0 ? '' : 'md:flex md:flex-col md:items-end'}`}>
                    {job.duties.map((duty, i) => (
                      <li key={i} className={`flex gap-4 items-start ${index % 2 === 0 ? '' : 'md:flex-row-reverse md:text-right'}`}>
                        <span className="text-primary mt-1.5 font-mono">▹</span>
                        <span className="leading-relaxed">{duty}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
