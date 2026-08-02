import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [hasLoaded, setHasLoaded] = useState(() => {
    return sessionStorage.getItem("hasLoaded") === "true";
  });
  const [show, setShow] = useState(!hasLoaded);

  useEffect(() => {
    if (!hasLoaded) {
      const timer = setTimeout(() => {
        setShow(false);
        setHasLoaded(true);
        sessionStorage.setItem("hasLoaded", "true");
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [hasLoaded]);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080808] overflow-hidden"
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="absolute inset-0 opacity-20">
            <svg width="100%" height="100%">
              <filter id="marbleNoise">
                <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" stitchTiles="stitch">
                  <animate attributeName="baseFrequency" values="0.015;0.02;0.015" dur="10s" repeatCount="indefinite" />
                </feTurbulence>
                <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 3 -1" />
              </filter>
              <rect width="100%" height="100%" filter="url(#marbleNoise)" fill="#c9a84c" />
            </svg>
          </div>

          <motion.div
            className="relative z-10 flex flex-col items-center"
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <div className="flex font-serif text-3xl md:text-5xl text-primary tracking-[0.3em] font-bold">
              {Array.from("THE MARBLE ATELIER").map((char, index) => (
                <motion.span key={index} variants={itemVariants}>
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </div>
            
            <motion.div
              className="mt-6 h-[1px] bg-primary"
              initial={{ width: 0 }}
              animate={{ width: "200px" }}
              transition={{ duration: 1, delay: 0.5, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
