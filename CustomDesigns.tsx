import { motion } from "framer-motion";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { useRef } from "react";
import { useTilt } from "@/hooks/useTilt";

const designs = [
  {
    id: 1,
    title: "Bespoke Flooring",
    description: "Full-room marble flooring with custom geometric inlay patterns tailored to your space.",
    filename: "custom-1.jpg",
    label: "Custom flooring project photo",
  },
  {
    id: 2,
    title: "Feature Walls",
    description: "Statement marble wall panels with bookmatched veining for living rooms and lobbies.",
    filename: "custom-2.jpg",
    label: "Feature wall project photo",
  },
  {
    id: 3,
    title: "Bathroom Suites",
    description: "Complete marble bathroom transformations — vanities, surrounds, and bespoke accessories.",
    filename: "custom-3.jpg",
    label: "Bathroom suite project photo",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }
};

function DesignCard({ item }: { item: typeof designs[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref);

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      className="group"
      data-testid={`card-custom-${item.id}`}
    >
      <div className="glassmorphism p-1 mb-5 overflow-hidden">
        <ImagePlaceholder
          filename={item.filename}
          label={item.label}
          aspectClass="aspect-[4/5]"
          className="transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <h4 className="text-xl font-serif text-primary mb-2">{item.title}</h4>
      <p className="text-muted-foreground text-sm font-light leading-relaxed">{item.description}</p>
    </motion.div>
  );
}

export function CustomDesigns() {
  return (
    <section id="custom" className="py-24 bg-card border-y border-primary/20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <motion.h2 
            className="text-sm font-sans text-primary uppercase mb-4 glow-gold"
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            Made to Measure
          </motion.h2>
          <h3 className="text-4xl md:text-5xl font-serif text-foreground mb-6">Custom Designs</h3>
          <div className="w-24 h-[1px] bg-primary mx-auto mb-6"></div>
          <p className="text-muted-foreground font-light max-w-xl mx-auto">
            Every space is unique. We collaborate with you from concept to completion — translating your vision into a one-of-a-kind marble creation.
          </p>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {designs.map((item) => (
            <DesignCard key={item.id} item={item} />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mt-16"
        >
          <a
            href="#contact"
            className="shine-btn inline-block px-10 py-4 border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors duration-300 uppercase tracking-widest text-sm font-medium"
            data-testid="button-custom-enquire"
          >
            Discuss Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
