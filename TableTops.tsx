import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { useTilt } from "@/hooks/useTilt";
import { LightboxModal, ClickableImage } from "@/components/LightboxModal";
import colorfulStool from "@assets/2_1782656154452.jpg";
import redWhiteTable from "@assets/3_1782656154453.jpg";
import stonePedestal from "@assets/5_1782656154453.jpg";

const tables = [
  {
    id: 1,
    title: "Chromatic Arch Stool",
    description: "Multi-tone marble stool featuring alternating bands of terracotta, sage, and cream stone, hand-assembled in an arched silhouette.",
    src: colorfulStool,
    alt: "Colorful striped marble arch stool",
  },
  {
    id: 2,
    title: "Rosso Royal Table",
    description: "Deep Rosso Levanto marble top set on four sculpted Bianco Carrara pillars — a statement centerpiece for grand living spaces.",
    src: redWhiteTable,
    alt: "Red Rosso marble top with white Carrara marble legs",
  },
  {
    id: 3,
    title: "Raw Stone Pedestal",
    description: "Each layer of rough-hewn natural stone is individually balanced and set — raw geology transformed into refined sculpture.",
    src: stonePedestal,
    alt: "Twisted raw stone stacked pedestal side table",
  },
];

function TableCard({ item, index, onOpen }: { item: typeof tables[0]; index: number; onOpen: (src: string, alt: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.15, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      className="group glassmorphism overflow-hidden"
      data-testid={`card-tabletop-${item.id}`}
    >
      <div className="overflow-hidden relative">
        <ClickableImage
          src={item.src}
          alt={item.alt}
          className="aspect-[4/5] w-full"
          onOpen={onOpen}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent pointer-events-none z-10"></div>
      </div>
      <div className="p-6">
        <h4 className="text-xl font-serif text-primary mb-2">{item.title}</h4>
        <p className="text-muted-foreground text-sm font-light leading-relaxed">{item.description}</p>
        <button
          className="mt-4 text-xs uppercase tracking-widest text-primary border-b border-primary/40 pb-0.5 hover:border-primary transition-colors"
          data-testid={`button-table-inquire-${item.id}`}
        >
          Inquire
        </button>
      </div>
    </motion.div>
  );
}

export function TableTops() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="tabletops" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute left-0 top-1/2 w-full h-[1px] bg-primary/20 -translate-y-1/2 pointer-events-none"></div>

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
            Modern Elegance
          </motion.h2>
          <h3 className="text-4xl md:text-5xl font-serif text-foreground">Designer Tables</h3>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {tables.map((item, index) => (
            <TableCard
              key={item.id}
              item={item}
              index={index}
              onOpen={(src, alt) => setLightbox({ src, alt })}
            />
          ))}
        </div>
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
