import { motion, useInView, Variants } from "framer-motion";
import { useRef } from "react";

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      number: "01",
      title: "LANGUAGES",
      skills: ["Python", "JavaScript", "TypeScript", "PHP", "C", "C++", "Bash", "HTML", "CSS"]
    },
    {
      number: "02", 
      title: "FRAMEWORKS",
      skills: ["Django", "Django REST Framework", "React", "React Native", "Vue.js"]
    },
    {
      number: "03",
      title: "DATABASES & TOOLS",
      skills: ["PostgreSQL", "MySQL", "Redis", "Celery", "Docker", "Git", "GitHub Actions"]
    },
    {
      number: "04",
      title: "PLATFORMS",
      skills: ["Google Cloud Platform", "Supabase", "Paystack", "Jira", "Figma"]
    }
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-32 bg-background" ref={ref}>
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-minimal text-muted-foreground mb-4">TECHNICAL SKILLS</h2>
            <h3 className="text-4xl md:text-6xl font-light text-architectural">
              What I Work With
            </h3>
          </motion.div>
          
          <motion.div 
            className="grid md:grid-cols-2 gap-x-20 gap-y-16"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {skillCategories.map((category, index) => (
              <motion.div 
                key={index} 
                className="group" 
                variants={itemVariants}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-start space-x-6">
                  <span className="text-minimal text-muted-foreground font-medium">
                    {category.number}
                  </span>
                  <div>
                    <h4 className="text-2xl font-light mb-4 text-architectural group-hover:text-muted-foreground transition-colors duration-500">
                      {category.title}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <span 
                          key={skillIndex}
                          className="px-3 py-1 text-sm border border-border text-muted-foreground hover:border-foreground hover:text-foreground transition-colors duration-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;