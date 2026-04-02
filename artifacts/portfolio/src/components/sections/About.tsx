import { motion } from "framer-motion";
import portrait from "@/assets/portrait.png";

export default function About() {
  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 flex items-center gap-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold">02. About Me</h2>
          <div className="h-px bg-border flex-1 max-w-md" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-16 items-center lg:items-start">
          <motion.div 
            className="w-full lg:w-3/5 space-y-6 text-lg text-muted-foreground leading-relaxed"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p>
              Hello! My name is Elias and I enjoy creating things that live on the internet. My interest in web development started back in 2014 when I decided to try editing custom Tumblr themes — turns out hacking together HTML & CSS taught me a lot about design and structure!
            </p>
            <p>
              Fast-forward to today, and I've had the privilege of working at an advertising agency, a start-up, a huge corporation, and a student-led design studio. My main focus these days is building accessible, inclusive products and digital experiences at Upstatement for a variety of clients.
            </p>
            <p>
              I also recently launched a course that covers everything you need to build a web app with the Spotify API using Node & React.
            </p>
          </motion.div>

          <motion.div 
            className="w-full lg:w-2/5 flex justify-center lg:justify-end"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative group max-w-[300px] w-full">
              <div className="absolute inset-0 bg-primary/20 translate-x-4 translate-y-4 rounded border-2 border-primary z-0 transition-transform duration-300 group-hover:translate-x-2 group-hover:translate-y-2" />
              <div className="relative z-10 bg-card overflow-hidden rounded filter grayscale group-hover:grayscale-0 transition-all duration-500 border border-border">
                <div className="absolute inset-0 bg-primary/20 group-hover:opacity-0 transition-opacity duration-500 mix-blend-multiply pointer-events-none" />
                <img 
                  src={portrait} 
                  alt="Elias Thorne" 
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}