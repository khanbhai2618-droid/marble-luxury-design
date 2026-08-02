import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, CheckCircle } from "lucide-react";
import { useCreateInquiry } from "@workspace/api-client-react";

export function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const createInquiry = useCreateInquiry({
    mutation: {
      onSuccess() {
        setSubmitted(true);
        setFormState({ name: "", email: "", message: "" });
        setTimeout(() => setSubmitted(false), 5000);
      },
      onError() {
        setError("Something went wrong. Please try WhatsApp or call us directly.");
        setTimeout(() => setError(""), 4000);
      },
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    createInquiry.mutate({ data: formState });
  };

  return (
    <section id="contact" className="py-24 bg-card border-t border-primary/20 relative">
      <div className="absolute inset-0 marble-texture opacity-10 pointer-events-none"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h2
              className="text-sm font-sans text-primary uppercase mb-4 glow-gold"
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              whileInView={{ opacity: 1, letterSpacing: "0.3em" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              Commission A Piece
            </motion.h2>
            <h3 className="text-4xl md:text-5xl font-serif text-foreground mb-8">Begin the Journey</h3>
            <p className="text-muted-foreground mb-12 font-light">
              Schedule a private consultation with our master artisans to discuss your custom requirements, material selection, and design vision.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary">
                  <Phone size={18} />
                </div>
                <span className="font-mono text-sm">+91 80765 99772</span>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary">
                  <Mail size={18} />
                </div>
                <span className="text-sm tracking-wider">atelier@marblemastery.com</span>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="w-10 h-10 rounded-full border border-primary/30 flex items-center justify-center text-primary">
                  <MapPin size={18} />
                </div>
                <span className="text-sm">Makrana Road, Kishangarh, Rajasthan, India</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="glassmorphism p-8 md:p-12 relative"
          >
            {/* Corner flourishes */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary"></div>

            <AnimatePresenceWrapper submitted={submitted}>
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-64 gap-4 text-center"
                >
                  <CheckCircle size={48} className="text-primary" />
                  <h4 className="text-2xl font-serif text-foreground">Message Received</h4>
                  <p className="text-muted-foreground text-sm max-w-xs">
                    Thank you for reaching out. Our team will contact you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Name</label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={e => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-background/50 border border-primary/20 p-4 text-foreground focus:outline-none focus:border-primary transition-colors font-light"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={e => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-background/50 border border-primary/20 p-4 text-foreground focus:outline-none focus:border-primary transition-colors font-light"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-muted-foreground mb-2">Inquiry</label>
                    <textarea
                      rows={4}
                      required
                      value={formState.message}
                      onChange={e => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-background/50 border border-primary/20 p-4 text-foreground focus:outline-none focus:border-primary transition-colors font-light resize-none"
                    ></textarea>
                  </div>
                  {error && <p className="text-red-400 text-xs">{error}</p>}
                  <button
                    type="submit"
                    disabled={createInquiry.isPending}
                    className="shine-btn w-full bg-primary text-primary-foreground py-4 uppercase tracking-widest text-sm font-medium hover:bg-[#dcb955] transition-colors disabled:opacity-60"
                  >
                    {createInquiry.isPending ? "Sending…" : "Send Inquiry"}
                  </button>
                </motion.form>
              )}
            </AnimatePresenceWrapper>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// Simple AnimatePresence wrapper
import { AnimatePresence } from "framer-motion";
function AnimatePresenceWrapper({ submitted, children }: { submitted: boolean; children: React.ReactNode }) {
  return <AnimatePresence mode="wait">{children}</AnimatePresence>;
}
