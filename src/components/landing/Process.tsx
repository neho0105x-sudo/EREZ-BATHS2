import { motion, useScroll, useTransform } from "framer-motion";
import { Ruler, Hammer, Wrench, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import { SplitReveal } from "./SplitReveal";
import { easeLuxe } from "@/lib/motion";

const steps = [
  {
    icon: Ruler,
    title: "ייעוץ ומדידה מדויקת",
    desc: "מגיעים אליכם הביתה, מבינים את החזון, ומודדים כל פינה לדיוק של מילימטרים.",
  },
  {
    icon: Hammer,
    title: "ייצור מותאם אישית",
    desc: "ייצור מדויק מזכוכית מחוסמת אקסטרה-קליר וחומרה מהשורה הראשונה באירופה.",
  },
  {
    icon: Wrench,
    title: "התקנה מקצועית",
    desc: "צוות מוסמך מגיע להתקנה נקייה ומהירה — מסיים ומשאיר את הבית מסודר.",
  },
  {
    icon: ShieldCheck,
    title: "אחריות ושירות VIP",
    desc: "אחריות מלאה של 10 שנים ושירות אישי לכל שאלה או תחזוקה עתידית.",
  },
];

export function Process() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 55%"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative overflow-hidden bg-ink py-24 text-white md:py-40"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,oklch(0.3_0.01_250),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-20 max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeLuxe }}
            className="text-xs font-semibold tracking-[0.3em] text-chrome"
          >
            איכות והתקנה ללא פשרות
          </motion.span>
          <SplitReveal
            as="h2"
            text="תהליך שקוף."
            className="mt-4 font-display text-4xl font-black leading-tight md:text-6xl"
          />
          <SplitReveal
            as="h2"
            text="תוצאה מושלמת."
            delay={0.15}
            className="font-display text-4xl font-black leading-tight text-chrome md:text-6xl"
          />
        </div>

        {/* The line and numbering are earned here: this is a real, ordered
            installation sequence — not decoration. */}
        <div className="relative grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="absolute right-0 left-0 top-8 hidden h-px overflow-hidden bg-white/10 lg:block">
            <motion.div
              style={{ scaleX: lineScale }}
              className="h-full origin-right bg-gradient-to-l from-chrome via-white/70 to-transparent"
            />
          </div>

          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: easeLuxe }}
              className="relative"
            >
              <div className="relative mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-white/15 bg-white/5 backdrop-blur-sm transition-colors duration-500 hover:border-chrome/60">
                <step.icon className="h-6 w-6 text-chrome" strokeWidth={1.5} />
                <span className="absolute -top-2 -start-2 flex h-7 w-7 items-center justify-center rounded-full bg-chrome text-xs font-black text-ink">
                  0{i + 1}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold leading-tight">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
