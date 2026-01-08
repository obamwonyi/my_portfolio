import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      company: "RUNIT",
      role: "Software Engineer",
      period: "Feb 2025 - Sep 2025",
      type: "Contract • Remote",
      description: "Managing backend infrastructure for a ride-hailing mobile app using Python and Django. Implementing real-time task processing with Celery and Redis, payment integration with Paystack, and real-time updates via Supabase. Containerizing applications with Docker and managing deployment on Google Cloud Platform."
    },
    {
      company: "PRUNEDGE TECHNOLOGIES",
      role: "Software Engineer Intern",
      period: "Jan 2024 - Apr 2024",
      type: "Hybrid • Lagos",
      description: "Collaborated with teams to design, develop, and test innovative software solutions. Practiced test-driven development using Python, Django, Django Rest Framework, Git, Jira, and GitHub Actions for coding, version control, issue tracking, and deployment."
    }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <section id="work" className="py-32 bg-muted" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-minimal text-muted-foreground mb-4">EXPERIENCE</h2>
            <h3 className="text-4xl md:text-6xl font-light text-architectural">
              Where I've Worked
            </h3>
          </motion.div>
          
          <motion.div 
            className="space-y-16"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {experiences.map((exp, index) => (
              <motion.div 
                key={index} 
                className="group border-l-2 border-border hover:border-foreground transition-colors duration-500 pl-8"
                variants={itemVariants}
                transition={{ duration: 0.6 }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                  <div>
                    <h4 className="text-2xl font-light text-architectural mb-2">
                      {exp.role}
                    </h4>
                    <p className="text-xl text-foreground">
                      {exp.company}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-minimal text-muted-foreground">
                      {exp.period}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      {exp.type}
                    </p>
                  </div>
                </div>
                
                <p className="text-muted-foreground leading-relaxed max-w-3xl">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Experience;