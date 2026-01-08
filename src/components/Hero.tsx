import { motion } from "framer-motion";
import { Download } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-muted/50" />
      
      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-minimal text-muted-foreground mb-6"
        >
          SOFTWARE ENGINEER
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-light text-foreground text-architectural mb-8"
        >
          DESTINY
          <br />
          OBAMWONYI
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl md:text-2xl text-muted-foreground font-light tracking-wide max-w-2xl mx-auto mb-12"
        >
          Building robust backend systems and full-stack applications with Python, Django, React & modern cloud infrastructure
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-wrap justify-center gap-4"
        >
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
          <a 
            href="/Destiny_Obamwonyi_Resume.pdf"
            download
            className="px-8 py-3 border border-foreground text-foreground text-minimal hover:bg-foreground hover:text-background transition-colors duration-300 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            RESUME
          </a>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-16 bg-foreground/40" 
        />
        <div className="text-minimal text-muted-foreground mt-4 rotate-90 origin-center">
          SCROLL
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;