import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const jobs = [
  {
    id: "upstatement",
    company: "Upstatement",
    role: "Senior Design Engineer",
    date: "May 2020 - Present",
    url: "#",
    duties: [
      "Lead the engineering and design execution of complex web applications for high-profile clients.",
      "Work closely with designers and management team to develop, document, and manage the company's design system.",
      "Interfaced with clients on a weekly basis, providing technological expertise.",
      "Mentored junior developers and instituted rigorous code review practices."
    ]
  },
  {
    id: "scout",
    company: "Scout Studio",
    role: "Frontend Engineer",
    date: "Jan 2018 - April 2020",
    url: "#",
    duties: [
      "Engineered and maintained major features of Scout's customer-facing web app using React and Node.",
      "Proposed and implemented scalable solutions to issues identified with cloud services and applications responsible for communicating with the Scout platform.",
      "Collaborated with designers to create pixel-perfect implementations of new features."
    ]
  },
  {
    id: "apple",
    company: "Apple",
    role: "UI Engineer Intern",
    date: "July - Dec 2017",
    url: "#",
    duties: [
      "Developed and shipped highly interactive web applications for Apple Music using Ember.js.",
      "Built and shipped the Apple Music Extension within Facebook Messenger leveraging third-party APIs.",
      "Architected and implemented the front-end of Apple Music's embeddable web player widget."
    ]
  }
];

export default function Experience() {
  const [activeJob, setActiveJob] = useState(jobs[0].id);

  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex items-center gap-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold">03. Where I've Worked</h2>
          <div className="h-px bg-border flex-1 max-w-sm" />
        </motion.div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-12 min-h-[300px]">
          {/* Tabs */}
          <motion.div 
            className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-border min-w-[150px]"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            {jobs.map((job) => (
              <button
                key={job.id}
                onClick={() => setActiveJob(job.id)}
                className={`text-left px-6 py-4 font-mono text-sm transition-all duration-300 relative whitespace-nowrap ${
                  activeJob === job.id 
                    ? "text-primary bg-primary/5" 
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                }`}
              >
                {activeJob === job.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 md:bottom-auto md:left-0 md:-ml-[1px] w-full md:w-[2px] h-[2px] md:h-full bg-primary"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                {job.company}
              </button>
            ))}
          </motion.div>

          {/* Content */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              {jobs.map((job) => 
                job.id === activeJob ? (
                  <motion.div
                    key={job.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-4"
                  >
                    <h3 className="text-xl md:text-2xl font-semibold">
                      {job.role} <span className="text-primary">@ <a href={job.url} className="hover:underline">{job.company}</a></span>
                    </h3>
                    <p className="text-sm font-mono text-muted-foreground mb-6">
                      {job.date}
                    </p>
                    <ul className="space-y-4 text-muted-foreground">
                      {job.duties.map((duty, i) => (
                        <li key={i} className="flex gap-4 items-start">
                          <span className="text-primary mt-1.5">▹</span>
                          <span className="leading-relaxed">{duty}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ) : null
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}