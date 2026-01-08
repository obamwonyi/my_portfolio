const About = () => {
  return (
    <section id="about" className="py-32 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-minimal text-muted-foreground mb-4">ABOUT ME</h2>
              <h3 className="text-4xl md:text-6xl font-light text-architectural mb-12">
                Background
              </h3>
              
              <div className="space-y-8">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm a Software Engineer with a Bachelor's in Computer Engineering from the 
                  University of Benin, Nigeria. I specialize in building scalable backend systems 
                  and full-stack applications.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  My experience spans from developing ride-hailing platforms to enterprise 
                  software solutions. I'm passionate about clean architecture, test-driven 
                  development, and creating systems that scale efficiently.
                </p>
              </div>
            </div>
            
            <div className="space-y-12">
              <div>
                <h4 className="text-minimal text-muted-foreground mb-6">APPROACH</h4>
                <div className="space-y-6">
                  <div className="border-l-2 border-foreground pl-6">
                    <h5 className="text-lg font-medium mb-2">Backend First</h5>
                    <p className="text-muted-foreground">Building robust APIs and infrastructure that scales</p>
                  </div>
                  <div className="border-l-2 border-foreground pl-6">
                    <h5 className="text-lg font-medium mb-2">Test-Driven</h5>
                    <p className="text-muted-foreground">Writing reliable, maintainable code through comprehensive testing</p>
                  </div>
                  <div className="border-l-2 border-foreground pl-6">
                    <h5 className="text-lg font-medium mb-2">Cloud Native</h5>
                    <p className="text-muted-foreground">Leveraging modern cloud platforms and containerization</p>
                  </div>
                </div>
              </div>
              
              <div className="pt-8 border-t border-border">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-minimal text-muted-foreground mb-2">EDUCATION</h4>
                    <p className="text-lg">B.Eng Computer Engineering</p>
                    <p className="text-sm text-muted-foreground">University of Benin</p>
                  </div>
                  <div>
                    <h4 className="text-minimal text-muted-foreground mb-2">OPEN SOURCE</h4>
                    <a 
                      href="https://github.com/obamwonyi/open_source_contribution_challenge" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-lg hover:text-muted-foreground transition-colors duration-300"
                    >
                      Contributor →
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;