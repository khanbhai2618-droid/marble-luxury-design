import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 marble-texture opacity-5 mix-blend-overlay"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h2 
              className="text-sm font-sans text-primary uppercase mb-4 glow-gold" 
              data-testid="text-about-eyebrow"
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              Our Legacy
            </motion.h2>
            <h3 className="text-4xl md:text-5xl font-serif text-foreground mb-10" data-testid="text-about-title">Generations of Stone Mastery</h3>
            
            <motion.div 
              className="h-[1px] bg-primary mx-auto mb-10"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{ width: "96px", originX: 0.5 }}
            ></motion.div>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 font-light" data-testid="text-about-p1">
              For over three centuries, our artisans have shaped the very soul of India's architectural heritage. From the grand corridors of royal palaces to the modern sanctuaries of today's visionaries, we breathe life into cold stone.
            </p>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light" data-testid="text-about-p2">
              Every chisel mark is a testament to patience. Every finished piece is an heirloom. We do not just carve marble; we orchestrate a symphony of natural veining, pure gold, and unyielding dedication.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}