import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

interface LightboxModalProps {
  src: string;
  alt: string;
  isOpen: boolean;
  onClose: () => void;
}

export function LightboxModal({ src, alt, isOpen, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          data-testid="lightbox-overlay"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" />

          {/* Close button */}
          <motion.button
            className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full border border-primary/40 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            onClick={onClose}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.1 }}
            data-testid="button-lightbox-close"
          >
            <X size={20} />
          </motion.button>

          {/* Image */}
          <motion.div
            className="relative z-10 max-w-5xl max-h-[90vh] w-full"
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="glassmorphism p-1 md:p-2">
              <img
                src={src}
                alt={alt}
                className="w-full max-h-[85vh] object-contain"
                data-testid="lightbox-image"
              />
            </div>
            <p className="text-center text-muted-foreground text-xs uppercase tracking-widest mt-4">
              {alt}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ClickableImageProps {
  src: string;
  alt: string;
  className?: string;
  onOpen: (src: string, alt: string) => void;
}

export function ClickableImage({ src, alt, className = "", onOpen }: ClickableImageProps) {
  return (
    <div
      className={`relative group cursor-zoom-in overflow-hidden ${className}`}
      onClick={() => onOpen(src, alt)}
      data-testid={`img-clickable-${alt.replace(/\s+/g, "-").toLowerCase()}`}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-12 h-12 rounded-full border border-white/60 flex items-center justify-center text-white backdrop-blur-sm bg-black/20">
          <ZoomIn size={18} />
        </div>
      </div>
    </div>
  );
}
