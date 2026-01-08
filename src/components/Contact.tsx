const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-minimal text-muted-foreground mb-4">GET IN TOUCH</h2>
              <h3 className="text-4xl md:text-6xl font-light text-architectural mb-12">
                Let's Build
                <br />
                Something Great
              </h3>
              
              <div className="space-y-8">
                <div>
                  <h4 className="text-minimal text-muted-foreground mb-2">EMAIL</h4>
                  <a href="mailto:developer.oduwa@gmail.com" className="text-xl hover:text-muted-foreground transition-colors duration-300">
                    developer.oduwa@gmail.com
                  </a>
                </div>
                
                <div>
                  <h4 className="text-minimal text-muted-foreground mb-2">PHONE</h4>
                  <a href="tel:+2347082891637" className="text-xl hover:text-muted-foreground transition-colors duration-300">
                    +234 708 289 1637
                  </a>
                </div>
                
                <div>
                  <h4 className="text-minimal text-muted-foreground mb-2">LOCATION</h4>
                  <p className="text-xl">
                    Nigeria
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <div>
                <h4 className="text-minimal text-muted-foreground mb-6">CONNECT</h4>
                <div className="space-y-4">
                  <a 
                    href="https://github.com/obamwonyi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block text-xl hover:text-muted-foreground transition-colors duration-300"
                  >
                    GitHub
                  </a>
                  <a 
                    href="https://linkedin.com/in/destiny-obamwonyi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block text-xl hover:text-muted-foreground transition-colors duration-300"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
              
              <div className="pt-12 border-t border-border">
                <p className="text-muted-foreground">
                  I'm always interested in hearing about new projects and opportunities. 
                  Whether you need a backend system built from scratch or want to improve 
                  your existing infrastructure, let's talk.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;