import { useRef } from "react";
import { motion, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useMousePosition } from "@/hooks/useMousePosition";

/* ── Hero ─────────────────────────────────────────────────── */
export function Hero() {
  const { x, y } = useMousePosition();
  const smoothX = useSpring(0, { stiffness: 60, damping: 20 });
  const smoothY = useSpring(0, { stiffness: 60, damping: 20 });
  const visualSmoothX = useSpring(0, { stiffness: 60, damping: 20 });
  const visualSmoothY = useSpring(0, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (window.innerWidth >= 768) {
      smoothX.set(x * 8);
      smoothY.set(y * 5);
      visualSmoothX.set(x * -12);
      visualSmoothY.set(y * -8);
    }
  }, [x, y, smoothX, smoothY, visualSmoothX, visualSmoothY]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0 cinematic-bg" />
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 marble-texture mix-blend-overlay" />
      </div>

      {/* Gold glow behind visual */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="container mx-auto px-4 z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* ── Text side ── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ x: smoothX, y: smoothY }}
          className="text-center lg:text-left order-2 lg:order-1"
        >
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.3em" }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="text-xs font-sans text-primary uppercase mb-6 glow-gold tracking-[0.3em]"
          >
            The Marble Atelier
          </motion.p>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-foreground leading-tight mb-6">
            Luxury <span className="text-gradient-gold">Marble</span>
            <br />
            Creations
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto lg:mx-0 font-light">
            Master marble artisan's atelier. Centuries-old stone-cutting traditions meet modern luxury.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <motion.a
              href="#mandirs"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="shine-btn px-8 py-4 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300 font-medium tracking-widest uppercase text-sm text-center"
            >
              Explore Collections
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-transparent border border-primary/50 text-primary hover:border-primary transition-colors duration-300 font-medium tracking-widest uppercase text-sm text-center"
            >
              Get in Touch
            </motion.a>
          </div>
        </motion.div>

        {/* ── Visual side — elegant marble showcase ── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 60 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.3, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          style={{ x: visualSmoothX, y: visualSmoothY }}
          className="relative order-1 lg:order-2 flex items-center justify-center"
        >
          {/* Gold corner brackets */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-primary z-20 pointer-events-none" />
          <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-primary z-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-primary z-20 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-primary z-20 pointer-events-none" />

          {/* Marble visual card */}
          <div
            className="glassmorphism w-full max-w-md overflow-hidden relative"
            style={{ aspectRatio: "4/5" }}
          >
            {/* Animated marble SVG background */}
            <div className="absolute inset-0 overflow-hidden">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <filter id="heroMarble">
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.012 0.008"
                      numOctaves="6"
                      seed="3"
                      stitchTiles="stitch"
                    />
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0.08
                              0 0 0 0 0.06
                              0 0 0 0 0.04
                              0 0 0 18 -8"
                    />
                  </filter>
                  <linearGradient id="heroGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.15" />
                    <stop offset="50%" stopColor="#f3d88a" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#c9a84c" stopOpacity="0.2" />
                  </linearGradient>
                  <radialGradient id="heroCenterGlow" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stopColor="#c9a84c" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#080808" stopOpacity="0" />
                  </radialGradient>
                </defs>
                {/* Marble texture */}
                <rect width="100%" height="100%" filter="url(#heroMarble)" fill="#c9a84c" opacity="0.55" />
                {/* Dark overlay */}
                <rect width="100%" height="100%" fill="#080808" opacity="0.72" />
                {/* Gold overlay */}
                <rect width="100%" height="100%" fill="url(#heroGold)" />
                {/* Center glow */}
                <rect width="100%" height="100%" fill="url(#heroCenterGlow)" />
              </svg>
            </div>

            {/* Decorative gold lines */}
            <div className="absolute inset-6 border border-primary/20 z-10 pointer-events-none" />
            <div className="absolute inset-8 border border-primary/10 z-10 pointer-events-none" />

            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 p-8 text-center">
              {/* Om symbol or lotus */}
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                className="mb-6"
              >
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Stylised lotus / mandir silhouette */}
                  <circle cx="40" cy="40" r="38" stroke="#c9a84c" strokeWidth="0.5" opacity="0.4" />
                  <circle cx="40" cy="40" r="30" stroke="#c9a84c" strokeWidth="0.5" opacity="0.3" />
                  {/* Dome */}
                  <path d="M40 12 C28 12 18 22 18 34 L62 34 C62 22 52 12 40 12Z" fill="#c9a84c" opacity="0.7" />
                  {/* Spire */}
                  <line x1="40" y1="4" x2="40" y2="14" stroke="#c9a84c" strokeWidth="1.5" opacity="0.8" />
                  <circle cx="40" cy="4" r="2" fill="#c9a84c" opacity="0.9" />
                  {/* Pillars */}
                  <rect x="22" y="34" width="5" height="22" fill="#c9a84c" opacity="0.6" rx="1" />
                  <rect x="37" y="34" width="6" height="22" fill="#c9a84c" opacity="0.6" rx="1" />
                  <rect x="53" y="34" width="5" height="22" fill="#c9a84c" opacity="0.6" rx="1" />
                  {/* Base */}
                  <rect x="18" y="56" width="44" height="5" fill="#c9a84c" opacity="0.7" rx="1" />
                  <rect x="14" y="61" width="52" height="4" fill="#c9a84c" opacity="0.5" rx="1" />
                  {/* Steps */}
                  <rect x="10" y="65" width="60" height="3" fill="#c9a84c" opacity="0.4" rx="0.5" />
                </svg>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
                className="text-primary font-serif text-2xl mb-2 glow-gold"
              >
                Marble Mandirs
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="text-muted-foreground text-xs uppercase tracking-widest"
              >
                Handcrafted in Kishangarh
              </motion.p>

              {/* Gold divider */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "80px" }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="h-[1px] bg-primary mt-4 mx-auto"
              />

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.8 }}
                className="flex gap-8 mt-6"
              >
                {[["25+", "Years"], ["500+", "Mandirs"], ["Pure", "Marble"]].map(([num, label]) => (
                  <div key={label} className="text-center">
                    <p className="text-primary font-serif text-lg">{num}</p>
                    <p className="text-muted-foreground text-[10px] uppercase tracking-widest">{label}</p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Shimmer effect */}
            <motion.div
              animate={{ x: ["-100%", "200%"] }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear", repeatDelay: 3 }}
              className="absolute inset-0 z-30 pointer-events-none"
              style={{
                background: "linear-gradient(105deg, transparent 40%, rgba(201,168,76,0.08) 50%, transparent 60%)",
              }}
            />
          </div>

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="absolute -bottom-4 -left-4 glassmorphism px-5 py-3 z-30"
          >
            <p className="text-[10px] uppercase tracking-widest text-primary mb-0.5">Handcrafted</p>
            <p className="text-xs text-foreground font-serif">Pure Marble</p>
          </motion.div>

          {/* Location badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute -bottom-4 right-0 glassmorphism px-4 py-2 z-30"
          >
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">📍 Kishangarh, Rajasthan</p>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-50"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}
