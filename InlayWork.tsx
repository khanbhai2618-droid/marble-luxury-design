import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { useTilt } from "@/hooks/useTilt";
import { LightboxModal, ClickableImage } from "@/components/LightboxModal";
import marbleLamp from "@assets/1_1782656154452.jpg";
import sculpturedTable from "@assets/4_1782656154453.jpg";
import marbleSideTable from "@assets/8_1782656138036.jpg";

const interiors = [
  {
    id: 1,
    title: "Marble Disc Lamp",
    description: "Hand-turned Carrara marble shade glowing from within — where stone becomes light.",
    src: marbleLamp,
    alt: "Luxury marble disc lamp with gold fittings",
    tall: true,
  },
  {
    id: 2,
    title: "Sculptured Side Table",
    description: "Stacked pebble stone forms connected by polished brass rods — organic geometry in balance.",
    src: sculpturedTable,
    alt: "Sculptured stacked stone and brass side table",
    tall: false,
  },
  {
    id: 3,
    title: "Travertine Glass Table",
    description: "A C-form travertine base cradles a smoked-glass surface — understated architecture for the modern interior.",
    src: marbleSideTable,
    alt: "Travertine marble C-frame table with smoked glass top",
    tall: false,
  },
];

function InteriorCard({ item, onOpen }: { item: typeof interiors[0]; onOpen: (src: string, alt: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: item.id * 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="group glassmorphism overflow-hidden"
      data-testid={`card-interior-${item.id}`}
    >
      <div className="overflow-hidden relative">
        <ClickableImage
          src={item.src}
          alt={item.alt}
          className={item.tall ? "aspect-[3/4] w-full" : "aspect-square w-full"}
          onOpen={onOpen}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent pointer-events-none z-10"></div>
        <div className="absolute bottom-0 left-0 right-0 p-5 z-20">
          <h4 className="text-lg font-serif text-primary mb-1">{item.title}</h4>
          <p className="text-muted-foreground text-xs font-light leading-relaxed opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export function InlayWork() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="inlay" className="py-24 bg-card border-y border-primary/20">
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
            Curated Spaces
          </motion.h2>
          <h3 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Luxury Interiors</h3>
          <p className="text-muted-foreground font-light max-w-xl mx-auto text-sm">
            Every piece is crafted to anchor a space — transforming rooms into experiences through the timeless weight and beauty of natural stone.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {interiors.map((item) => (
            <InteriorCard
              key={item.id}
              item={item}
              onOpen={(src, alt) => setLightbox({ src, alt })}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-block text-primary border-b border-primary pb-1 uppercase tracking-widest text-sm hover:text-foreground hover:border-foreground transition-colors"
            data-testid="button-inlay-portfolio"
          >
            Commission a Custom Piece
          </a>
        </motion.div>
      </div>

      <LightboxModal
        src={lightbox?.src ?? ""}
        alt={lightbox?.alt ?? ""}
        isOpen={!!lightbox}
        onClose={() => setLightbox(null)}
      />
    </section>
  );
}
