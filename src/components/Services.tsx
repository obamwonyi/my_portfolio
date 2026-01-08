const Skills = () => {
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

  return (
    <section id="skills" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20">
            <h2 className="text-minimal text-muted-foreground mb-4">TECHNICAL SKILLS</h2>
            <h3 className="text-4xl md:text-6xl font-light text-architectural">
              What I Work With
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-x-20 gap-y-16">
            {skillCategories.map((category, index) => (
              <div key={index} className="group">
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;