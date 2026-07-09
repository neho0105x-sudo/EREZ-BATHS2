import { motion } from "framer-motion";
import { Check, MessageCircle, PhoneCall } from "lucide-react";
import { MagneticButton } from "./MagneticButton";
import { easeLuxe } from "@/lib/motion";

// Real product photo supplied by the client.
const PRODUCT_IMAGE = "/projects/bath-screen-crystal.png";

const ORIGINAL_PRICE = 1020;
const SALE_PRICE = 829;
const WHATSAPP_NUMBER = "972542073336";
const WHATSAPP_MESSAGE = encodeURIComponent(
  `שלום, אשמח לקבל פרטים על "מגן־אמבט קריסטל בלאק" במחיר מבצע ${SALE_PRICE} ₪`
);

const highlights = [
  "מחיצת זכוכית שקופה ומחוסמת עם כנף מתקפלת (ציר), לגישה נוחה לאמבטיה",
  "מסגרת אלומיניום בגימור שחור מט - עיצוב מודרני ובולט",
  "מוט מגבת מובנה בגימור שחור תואם, נוח לתלייה מיידית",
  "כולל הובלה עד הבית והתקנה מקצועית על גבי האמבטיה הקיימת",
];

export function FeaturedProduct() {
  return (
    <section id="featured-product" className="relative bg-background py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeLuxe }}
          className="mb-12 flex flex-col items-start gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-primary">
            מבצע חד פעמי
          </span>
          <h2 className="font-display text-3xl font-black leading-tight text-foreground md:text-5xl">
            המוצר המוביל שלנו
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: easeLuxe }}
          className="grid gap-10 overflow-hidden rounded-3xl border border-border bg-card shadow-luxe lg:grid-cols-2"
        >
          <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto">
            <img
              src={PRODUCT_IMAGE}
              alt="מגן־אמבט קריסטל בלאק - מחיצת זכוכית לאמבטיה עם מסגרת שחורה ומוט מגבת"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent lg:bg-gradient-to-l" />
            <div className="absolute right-5 top-5 rounded-full bg-destructive px-4 py-1.5 text-xs font-bold text-destructive-foreground shadow-lg">
              חיסכון של {ORIGINAL_PRICE - SALE_PRICE} ₪
            </div>
          </div>

          <div className="flex flex-col justify-center p-8 md:p-12">
            <span className="text-xs font-semibold tracking-[0.3em] text-muted-foreground">
              מחיצת זכוכית לאמבטיה עם מוט מגבת
            </span>
            <h3 className="mt-3 font-display text-3xl font-black leading-tight text-foreground md:text-4xl">
              מגן־אמבט קריסטל בלאק
            </h3>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              מחיצת זכוכית שקופה ומחוסמת עם מסגרת שחורה מינימליסטית וכנף מתקפלת על ציר, שהופכת כל
              אמבטיה למקלחון פונקציונלי בלי לוותר על האמבטיה עצמה. פותרת בקלות את בעיית התזות המים
              מחוץ לאמבטיה, כוללת מוט מגבת מובנה בגימור תואם, ומעניקה לחדר האמבטיה מראה נקי ומודרני
              - הכל בהתקנה מהירה על גבי האמבטיה הקיימת בבית, ללא צורך בשיפוץ.
            </p>

            <ul className="mt-7 space-y-3">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-foreground/85">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-chrome" strokeWidth={2.5} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-end gap-4 border-t border-border pt-6">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-4xl font-black text-foreground">
                  ₪{SALE_PRICE}
                </span>
                <span className="text-lg font-medium text-muted-foreground line-through">
                  ₪{ORIGINAL_PRICE}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">כולל הובלה והתקנה עד הבית</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton
                href="#booking"
                strength={0.2}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-primary px-7 py-4 text-sm font-semibold text-primary-foreground shadow-lg"
              >
                <PhoneCall className="relative z-10 h-4 w-4" />
                <span className="relative z-10">אני מעוניין/ת - השאירו פרטים</span>
              </MagneticButton>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-4 text-sm font-medium text-foreground/80 transition-colors hover:border-foreground/40 hover:text-foreground"
              >
                <MessageCircle className="h-4 w-4" />
                <span>פנייה בוואטסאפ</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
