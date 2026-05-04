import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

export const FloatingWhatsApp = () => {
  return (
    <motion.a
      href="https://wa.me/923009623321"
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.5, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-50 flex items-center justify-center size-14 bg-gold rounded-full shadow-[0_0_20px_rgba(212,175,55,0.4)] text-background hover:bg-gold/90 transition-colors"
      aria-label="Contact on WhatsApp"
    >
      <MessageCircle className="size-7" />
      {/* Subtle pulsing ring */}
      <span className="absolute inset-0 rounded-full bg-gold/20 animate-ping" />
    </motion.a>
  );
};
