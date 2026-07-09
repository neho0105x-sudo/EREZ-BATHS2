import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useMagnetic, easeLuxe } from "@/lib/motion";

const WHATSAPP_NUMBER = "972542073336";
const MESSAGE = encodeURIComponent("שלום, אשמח לקבל פרטים על מקלחון בהתאמה אישית");

export function FloatingWhatsApp() {
  const { ref, x, y } = useMagnetic<HTMLAnchorElement>(0.25);

  return (
    <motion.a
      ref={ref}
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${MESSAGE}`}
      target="_blank"
      rel="noopener noreferrer"
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.6, duration: 0.6, ease: easeLuxe }}
      className="group fixed bottom-6 end-6 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-ink shadow-luxe"
      aria-label="פתיחת שיחה בוואטסאפ"
    >
      <span className="pointer-events-none absolute inset-0 rounded-full bg-chrome/25 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100" />
      <span className="pointer-events-none absolute inset-0 -z-10 animate-ping rounded-full bg-chrome/10 [animation-duration:2.4s]" />
      <MessageCircle className="relative h-6 w-6 text-chrome" strokeWidth={1.75} />
      <span className="pointer-events-none absolute end-full me-3 whitespace-nowrap rounded-lg bg-ink px-3 py-2 text-xs font-medium text-white opacity-0 shadow-luxe transition-opacity duration-300 group-hover:opacity-100">
        דברו איתנו בוואטסאפ
      </span>
    </motion.a>
  );
}
