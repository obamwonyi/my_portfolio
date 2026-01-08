const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-muted/50" />
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <p className="text-minimal text-muted-foreground mb-6 reveal">SOFTWARE ENGINEER</p>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-light text-foreground text-architectural mb-8 reveal">
          DESTINY
          <br />
          OBAMWONYI
        </h1>
        <p className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide max-w-2xl mx-auto reveal-delayed mb-12">
          Building robust backend systems and full-stack applications with Python, Django, React & modern cloud infrastructure
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 reveal-delayed">
          <a 
            href="#contact" 
            className="px-8 py-3 bg-foreground text-background text-minimal hover:bg-foreground/90 transition-colors duration-300"
          >
            GET IN TOUCH
          </a>
          <a 
            href="#work" 
            className="px-8 py-3 border border-foreground text-foreground text-minimal hover:bg-foreground hover:text-background transition-colors duration-300"
          >
            VIEW WORK
          </a>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 reveal-delayed">
        <div className="w-px h-16 bg-foreground/40" />
        <div className="text-minimal text-muted-foreground mt-4 rotate-90 origin-center">
          SCROLL
        </div>
      </div>
    </section>
  );
};

export default Hero;