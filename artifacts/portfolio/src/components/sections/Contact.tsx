import { motion } from "framer-motion";
import { SiGithub, SiX } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-primary font-mono text-sm tracking-widest uppercase mb-4">
            04. What's Next?
          </h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-8">Get In Touch</h3>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
            I'm currently open to new opportunities. Whether you have a question, a project in mind, or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <a 
            href="mailto:hello@example.com" 
            className="inline-flex items-center justify-center px-8 py-4 border border-primary text-primary hover:bg-primary/10 transition-colors rounded font-mono uppercase tracking-wider mb-16"
          >
            Say Hello
          </a>

          <div className="flex justify-center items-center gap-8">
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors p-2">
              <SiGithub className="text-2xl" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors p-2">
              <FaLinkedin className="text-2xl" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors p-2">
              <SiX className="text-2xl" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}