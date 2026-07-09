import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { SplitReveal } from "./SplitReveal";
import { easeLuxe } from "@/lib/motion";

// Temporary stock photos (Unsplash License — free for commercial use, no attribution
// required) standing in until real installation photography is uploaded.
// TODO: replace with real Amslam project photos — drop files into /public/projects/
// (e.g. "/projects/front-corner.jpg") and swap the URLs below.
const SHOWCASE_IMAGE_1 =
  "https://images.unsplash.com/photo-1723257891127-0d1ea314a720?fm=jpg&q=85&w=1600&auto=format&fit=crop";
const SHOWCASE_IMAGE_2 =
  "https://images.unsplash.com/photo-1722348671167-4fb2bbdc444a?fm=jpg&q=85&w=1600&auto=format&fit=crop";
const SHOWCASE_IMAGE_3 =
  "https://images.unsplash.com/photo-1668910224571-8ee63c306d89?fm=jpg&q=85&w=1600&auto=format&fit=crop";

const items = [
  {
    id: "front",
    label: "חזית ופינה",
    title: "מקלחוני חזית ופינה בעיצוב נקי",
    desc: "קווים מדויקים, פרופיל דק ומקסימום זכוכית. פתרון מושלם לחדרי אמבטיה מודרניים.",
    img: SHOWCASE_IMAGE_1,
  },
  {
    id: "custom",
    label: "בהתאמה אישית",
    title: "מקלחונים בהתאמה אישית ואמבטיונים",
    desc: "כל מקלחון נמדד, מיוצר ומותקן לפי מידות ודרישות מדויקות של הלקוח.",
    img: SHOWCASE_IMAGE_2,
  },
  {
    id: "hardware",
    label: "פרטי חומרה",
    title: "צירים נסתרים וזכוכית אקסטרה-קליר מחוסמת",
    desc: "חומרה איטלקית איכותית, זכוכית 8-10 מ״מ מחוסמת בטיחות עם ציפוי אנטי-אבנית.",
    img: SHOWCASE_IMAGE_3,
  },
];

export function Showcase() {
  const [active, setActive] = useState(items[0].id);
  const current = items.find((i) => i.id === active)!;

  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section ref={sectionRef} id="showcase" className="relative bg-background py-24 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: easeLuxe }}
              className="text-xs font-semibold tracking-[0.3em] text-muted-foreground"
            >
              סוגי מקלחונים ועבודות
            </motion.span>
            <SplitReveal
              as="h2"
              text="מלאכה שנראית"
              className="mt-4 font-display text-4xl font-black leading-tight text-foreground md:text-6xl"
            />
            <SplitReveal
              as="h2"
              text="בכל פרט קטן."
              delay={0.15}
              className="font-display text-4xl font-black leading-tight text-chrome md:text-6xl"
            />
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: easeLuxe }}
            className="max-w-md text-base leading-relaxed text-muted-foreground"
          >
            שילוב של עיצוב איטלקי, חומרי גלם פרימיום וזכוכית מחוסמת אקסטרה-קליר יוצרים חלל אמבטיה
            יוצא דופן.
          </motion.p>
        </div>

        <div className="mb-10 flex flex-wrap gap-2">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`rounded-full border px-5 py-2.5 text-sm font-medium backdrop-blur-sm transition-all duration-500 ${
                active === item.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background/60 text-foreground/70 hover:border-foreground/40"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: easeLuxe }}
          className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end"
        >
          <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted shadow-luxe">
            <motion.div style={{ y: imageY }} className="absolute -top-[6%] inset-x-0 h-[112%]">
              <img
                src={current.img}
                alt={current.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>

          <div className="lg:pb-8">
            <div className="mb-4 h-px w-16 bg-chrome" />
            <h3 className="font-display text-2xl font-bold leading-snug text-foreground md:text-3xl">
              {current.title}
            </h3>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{current.desc}</p>
            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-border pt-6">
              <div>
                <div className="font-display text-3xl font-black text-chrome">10mm</div>
                <div className="mt-1 text-xs text-muted-foreground">זכוכית מחוסמת</div>
              </div>
              <div>
                <div className="font-display text-3xl font-black text-chrome">10Y</div>
                <div className="mt-1 text-xs text-muted-foreground">שנות אחריות</div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {items.map((item, i) => (
            <motion.button
              key={item.id}
              onClick={() => setActive(item.id)}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
              className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-muted text-end"
            >
              <img
                src={item.img}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[800ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <div className="text-xs tracking-widest text-white/70">0{i + 1}</div>
                <div className="mt-2 font-display text-lg font-bold leading-tight text-white">
                  {item.label}
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
