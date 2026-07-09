import { motion, type Variants } from "framer-motion";
import { usePrefersReducedMotion, easeLuxe } from "@/lib/motion";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0 } },
};

const word: Variants = {
  hidden: { y: "110%", opacity: 0 },
  show: { y: "0%", opacity: 1, transition: { duration: 0.9, ease: easeLuxe } },
};

type Tag = "h1" | "h2" | "h3" | "p" | "span";

/**
 * Splits `text` into words and reveals them with a staggered slide-up as the
 * element enters the viewport. Falls back to a static render when the user
 * prefers reduced motion.
 */
export function SplitReveal({
  text,
  as = "span",
  className = "",
  delay = 0,
}: {
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
}) {
  const reduced = usePrefersReducedMotion();
  const MotionTag = motion[as] as React.ElementType;

  if (reduced) {
    const StaticTag = as as React.ElementType;
    return <StaticTag className={className}>{text}</StaticTag>;
  }

  const words = text.split(" ");

  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <motion.span variants={word} className="inline-block">
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
