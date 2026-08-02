import { Suspense, useRef, Component, ReactNode } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment, ContactShadows, Html } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";

// Error boundary to catch WebGL failures gracefully
class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function isWebGLSupported(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function Model() {
  const { scene } = useGLTF("/mandir-3d.glb");
  const groupRef = useRef<THREE.Group>(null);

  // Gentle auto-rotation
  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  // Center the model
  const box = new THREE.Box3().setFromObject(scene);
  const center = new THREE.Vector3();
  box.getCenter(center);
  scene.position.sub(center);

  // Scale to fit nicely
  const size = new THREE.Vector3();
  box.getSize(size);
  const maxDim = Math.max(size.x, size.y, size.z);
  const scale = maxDim > 0 ? 3 / maxDim : 1;

  return (
    <group ref={groupRef} scale={scale}>
      <primitive object={scene} />
    </group>
  );
}

function LoadingIndicator() {
  return (
    <Html center>
      <div className="flex flex-col items-center gap-3">
        <div className="w-10 h-10 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
        <p className="text-primary text-xs uppercase tracking-widest font-sans">Loading 3D Model…</p>
      </div>
    </Html>
  );
}

export function ModelViewer3D() {
  return (
    <section id="3d-showcase" className="py-24 bg-background relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center mb-12"
        >
          <p className="text-xs font-sans text-primary uppercase tracking-[0.3em] glow-gold mb-4">
            Interactive 3D
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-4">
            View in <span className="text-gradient-gold">Three Dimensions</span>
          </h2>
          <motion.div
            className="h-[1px] bg-primary mx-auto mb-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            style={{ width: "96px", originX: 0.5 }}
          />
          <p className="text-muted-foreground max-w-xl mx-auto font-light">
            Rotate, zoom, and explore every detail of our marble creations — crafted with centuries-old mastery.
          </p>
        </motion.div>

        {/* 3D Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative glassmorphism mx-auto"
          style={{ maxWidth: 700, height: 520, borderRadius: 2 }}
        >
          {/* Gold corner brackets */}
          <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-primary z-20 pointer-events-none" />
          <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-primary z-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-primary z-20 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-primary z-20 pointer-events-none" />

          <WebGLErrorBoundary
            fallback={
              <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-center px-8">
                <div className="text-4xl">🏛️</div>
                <p className="text-primary font-serif text-xl">3D Viewer</p>
                <p className="text-muted-foreground text-sm max-w-xs">
                  Open this website in a modern browser (Chrome, Firefox, Edge) to experience the interactive 3D model.
                </p>
                <a href="#contact" className="shine-btn px-6 py-3 bg-primary text-primary-foreground text-xs uppercase tracking-widest mt-2">
                  Enquire About This Piece
                </a>
              </div>
            }
          >
            {isWebGLSupported() ? (
              <Canvas
                camera={{ position: [0, 0, 6], fov: 45 }}
                style={{ width: "100%", height: "100%", borderRadius: 2 }}
                gl={{ antialias: true, alpha: true }}
                onCreated={({ gl }) => {
                  gl.setClearColor(0x000000, 0);
                }}
              >
                <ambientLight intensity={0.4} />
                <directionalLight position={[5, 10, 5]} intensity={1.5} color="#f3d88a" />
                <directionalLight position={[-5, -5, -5]} intensity={0.3} color="#c9a84c" />
                <pointLight position={[0, 5, 0]} intensity={0.8} color="#ffffff" />

                <Suspense fallback={<LoadingIndicator />}>
                  <Model />
                  <ContactShadows
                    position={[0, -2.2, 0]}
                    opacity={0.4}
                    scale={8}
                    blur={2}
                    color="#000000"
                  />
                  <Environment preset="studio" />
                </Suspense>

                <OrbitControls
                  enablePan={false}
                  enableZoom={true}
                  minDistance={2}
                  maxDistance={10}
                  autoRotate={false}
                  minPolarAngle={Math.PI / 6}
                  maxPolarAngle={Math.PI / 1.8}
                />
              </Canvas>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-4 text-center px-8">
                <div className="text-4xl">🏛️</div>
                <p className="text-primary font-serif text-xl">3D Viewer</p>
                <p className="text-muted-foreground text-sm max-w-xs">
                  Open this website in a modern browser (Chrome, Firefox, Edge) to experience the interactive 3D model.
                </p>
                <a href="#contact" className="shine-btn px-6 py-3 bg-primary text-primary-foreground text-xs uppercase tracking-widest mt-2">
                  Enquire About This Piece
                </a>
              </div>
            )}
          </WebGLErrorBoundary>
        </motion.div>

        {/* Controls hint */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex justify-center gap-8 mt-6"
        >
          {[
            { icon: "⟳", label: "Drag to Rotate" },
            { icon: "⊕", label: "Scroll to Zoom" },
          ].map(({ icon, label }) => (
            <div key={label} className="flex items-center gap-2 text-muted-foreground">
              <span className="text-primary text-lg">{icon}</span>
              <span className="text-xs uppercase tracking-widest">{label}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-center mt-10"
        >
          <a
            href="#contact"
            className="shine-btn inline-block px-8 py-4 bg-primary text-primary-foreground font-medium tracking-widest uppercase text-sm"
          >
            Request This Piece
          </a>
        </motion.div>
      </div>
    </section>
  );
}
