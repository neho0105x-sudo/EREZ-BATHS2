import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Phone } from "lucide-react";
import { useState } from "react";

const PHONE = "054-207-3336";
const PHONE_DIGITS = "0542073336";

const links = [
  { href: "#showcase", label: "מקלחונים" },
  { href: "#process", label: "התהליך" },
  { href: "#booking", label: "תיאום התקנה" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/70 backdrop-blur-xl border-b border-border/60" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-3 min-w-0">
          <img
            src="/amslam-logo.png"
            alt="אמסלם - מקלחונים וארונות אמבטיה"
            className="h-14 w-auto md:h-16 object-contain shrink-0 drop-shadow-sm"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={`tel:${PHONE_DIGITS}`}
          className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-luxe transition-all hover:scale-[1.03] hover:shadow-xl shrink-0"
        >
          <Phone className="h-4 w-4 transition-transform group-hover:-rotate-12" />
          <span className="hidden sm:inline">חייגו עכשיו</span>
          <span className="sm:hidden">חייגו</span>
        </a>
      </div>
    </motion.header>
  );
}
