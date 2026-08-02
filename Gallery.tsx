import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { useTilt } from "@/hooks/useTilt";
import { LightboxModal, ClickableImage } from "@/components/LightboxModal";
import img1 from "@assets/1_1782656154452.jpg";
import img2 from "@assets/2_1782656154452.jpg";
import img3 from "@assets/3_1782656154453.jpg";
import img4 from "@assets/4_1782656154453.jpg";
import img5 from "@assets/5_1782656154453.jpg";
import img8 from "@assets/8_1782656138036.jpg";

const galleryImages = [
  { src: img2, alt: "Chromatic Arch Marble Stool", aspect: "aspect-[4/5]" },
  { src: img1, alt: "Luxury Marble Disc Lamp", aspect: "aspect-square" },
  { src: img3, alt: "Rosso Royal Marble Table", aspect: "aspect-[3/4]" },
  { src: img8, alt: "Travertine Glass Side Table", aspect: "aspect-[4/3]" },
  { src: img4, alt: "Sculptured Stone Side Table", aspect: "aspect-[4/5]" },
  { src: img5, alt: "Raw Stone Pedestal Table", aspect: "aspect-[3/4]" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

function GalleryItem({
  item,
  index,
  onOpen,
}: {
  item: (typeof galleryImages)[0];
  index: number;
  onOpen: (src: string, alt: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useTilt(ref);

  return (
    <motion.div
      ref={ref}
      variants={itemVariants}
      className="break-inside-avoid mb-4 glassmorphism p-1 overflow-hidden group"
      data-testid={`card-gallery-${index + 1}`}
    >
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500 z-10 mix-blend-overlay pointer-events-none"></div>
        <ClickableImage
          src={item.src}
          alt={item.alt}
          className={`${item.aspect} w-full`}
          onOpen={onOpen}
        />
      </div>
    </motion.div>
  );
}

export function Gallery() {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="gallery" className="py-24 bg-background">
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
            Masterpieces
          </motion.h2>
          <h3 className="text-4xl md:text-5xl font-serif text-foreground mb-4">Gallery</h3>
          <p className="text-muted-foreground font-light text-sm">
            Click any image to view full screen
          </p>
        </motion.div>

        <motion.div
          className="columns-1 sm:columns-2 lg:columns-3 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          {galleryImages.map((item, index) => (
            <GalleryItem
              key={index}
              item={item}
              index={index}
              onOpen={(src, alt) => setLightbox({ src, alt })}
            />
          ))}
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
