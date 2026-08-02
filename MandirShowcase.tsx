import { motion } from "framer-motion";
import { ImagePlaceholder } from "@/components/ImagePlaceholder";
import { useRef } from "react";
import { useTilt } from "@/hooks/useTilt";

const mandirs = [
  {
    id: 1,
    title: "The Rajputana Shrine",
    description: "Pristine Makrana white marble with 24k gold leaf detailing and intricate jali work.",
    price: "From \u20b92.5 Lakhs",
    filename: "mandir-1.jpg",
    label: "Rajputana Shrine product photo",
  },
  {
    id: 2,
    title: "Vaikuntha Grand",
    description: "Monumental temple piece featuring hand-carved pillars and a multi-tiered dome.",
    price: "From \u20b95.8 Lakhs",
    filename: "mandir-2.jpg",
    label: "Vaikuntha Grand product photo",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

function MandirCard({ item }: { item: typeof mandirs[0] }) {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref);

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      className="group relative overflow-hidden rounded-sm glassmorphism cursor-pointer"
      data-testid={`card-mandir-${item.id}`}
    >
      <ImagePlaceholder
        filename={item.filename}
        label={item.label}
        aspectClass="aspect-[4/5]"
        className="transition-transform duration-700 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-80"></div>

      <div className="absolute bottom-0 left-0 w-full p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <h4 className="text-2xl font-serif text-primary mb-2">{item.title}</h4>
        <p className="text-muted-foreground text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          {item.description}
        </p>
        <div className="flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
          <span className="text-foreground font-mono text-sm tracking-wider">{item.price}</span>
          <button className="shine-btn text-primary text-xs uppercase tracking-widest border-b border-primary pb-1" data-testid={`button-mandir-inquire-${item.id}`}>Inquire</button>
        </div>
      </div>
    </motion.div>
  );
}

export function MandirShowcase() {
  return (
    <section id="mandirs" className="py-24 bg-card relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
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
            Divine Sanctuaries
          </motion.h2>
          <h3 className="text-4xl md:text-5xl font-serif text-foreground">Marble Mandirs</h3>
        </motion.div>

        <motion.div 
          className="grid md:grid-cols-2 gap-8 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {mandirs.map((item) => (
            <MandirCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
