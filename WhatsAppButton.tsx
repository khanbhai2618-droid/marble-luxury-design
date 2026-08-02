import { Phone } from "lucide-react";
import { motion } from "framer-motion";

export function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/918076599772"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:bg-[#20bd5a] transition-colors group cursor-pointer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.05 }}
      data-testid="button-whatsapp"
    >
      <div className="relative">
        <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-20"></div>
        <Phone size={20} className="fill-white" />
      </div>
      <span className="font-medium text-sm hidden md:block">Chat with Us</span>
    </motion.a>
  );
}