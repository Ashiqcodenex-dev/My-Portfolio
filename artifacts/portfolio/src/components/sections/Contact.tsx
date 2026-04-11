import { motion } from "framer-motion";
import { SiGithub, SiX } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-background z-10">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm tracking-widest mb-4 flex justify-center items-center gap-2">
            <span>05.</span> What's Next?
          </p>
          <h2 className="text-4xl md:text-6xl font-bold mb-8 text-foreground">Get In Touch</h2>
          <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
            I'm currently looking for new opportunities to build amazing digital experiences. Whether you have a question, a project, or just want to say hi, my inbox is always open.
          </p>

          <motion.a
            href="mailto:ashiqkakkat01@gmail.com"
            data-testid="link-contact-email"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center justify-center px-8 py-4 border border-primary text-primary hover:bg-primary/10 transition-colors rounded font-mono font-medium tracking-wider mb-8"
          >
            Say Hello
          </motion.a>

          <p className="text-muted-foreground font-mono mb-8">
            <a href="tel:+918089478789" className="hover:text-primary transition-colors">+91 8089478789</a><br />
            Malappuram, India
          </p>

          <div className="flex justify-center items-center gap-8">
            <a
              href="https://github.com/ashiqkakkat"
              data-testid="link-social-github"
              className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-300 p-2"
              data-interactive="true"
            >
              <SiGithub className="text-2xl" />
            </a>
            <a
              href="https://www.linkedin.com/in/ashiq-kakkat"
              data-testid="link-social-linkedin"
              className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all duration-300 p-2"
              data-interactive="true"
            >
              <FaLinkedin className="text-2xl" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
