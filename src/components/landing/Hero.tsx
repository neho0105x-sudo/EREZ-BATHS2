import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useRef } from "react";
import { SplitReveal } from "./SplitReveal";
import { MagneticButton } from "./MagneticButton";
import { easeLuxe } from "@/lib/motion";

// Temporary stock photo (Unsplash License — free for commercial use, no attribution
// required) standing in until real installation photography is uploaded to /public.
// TODO: replace with a real Amslam project photo — drop the file into /public and
// update this path (e.g. "/projects/hero.jpg").
const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1723257891127-0d1ea314a720?fm=jpg&q=85&w=2400&auto=format&fit=crop";

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Background drifts down slower than the scroll (classic parallax depth).
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.55, 0.92]);
  // Foreground content drifts up and fades slightly faster — sells the depth.
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative h-screen min-h-[720px] w-full overflow-hidden bg-ink"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0 h-[130%] w-full">
        <img
          src={HERO_IMAGE_URL}
          alt="מקלחון זכוכית פרימיום"
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-black/60" />

      <motion.div
        style={{ opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/90"
      />
      <div className="absolute inset-0 bg-gradient-to-l from-black/50 via-transparent to-black/30" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 md:px-10"
      >
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: easeLuxe }}
          className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-widest text-white/80 backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-chrome" />
          פרימיום · מאז 2005
        </motion.span>

        <SplitReveal
          as="h1"
          text="אמנות הזכוכית והמים."
          delay={0.2}
          className="max-w-4xl font-display text-4xl font-black leading-[1.05] text-white sm:text-6xl md:text-7xl lg:text-8xl"
        />
        <SplitReveal
          as="h1"
          text="ללא פשרות."
          delay={0.55}
          className="max-w-4xl font-display text-4xl font-black leading-[1.05] text-chrome sm:text-6xl md:text-7xl lg:text-8xl"
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: easeLuxe }}
          className="mt-8 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl"
        >
          מקלחוני פרימיום בעיצוב אישי, חומרי גלם מהשורה הראשונה והתקנה מקצועית בבית הלקוח.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1, ease: easeLuxe }}
          className="mt-12 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            href="#booking"
            strength={0.25}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-white px-8 py-4 text-sm font-semibold text-ink shadow-2xl"
          >
            <span className="relative z-10">לקביעת פגישת ייעוץ והתקנה</span>
            <ArrowLeft className="relative z-10 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            <span className="absolute inset-0 bg-chrome opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </MagneticButton>
          <a
            href="#showcase"
            className="text-sm font-medium text-white/80 underline-offset-8 transition-all hover:text-white hover:underline"
          >
            צפו בפרויקטים ←
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-xs tracking-[0.3em] text-white/50"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          גלול לגלות
        </motion.div>
      </motion.div>
    </section>
  );
}
