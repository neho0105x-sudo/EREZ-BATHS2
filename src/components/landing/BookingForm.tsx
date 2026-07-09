import { motion, AnimatePresence } from "framer-motion";
import { Check, Send, Loader2 } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { MagneticButton } from "./MagneticButton";
import { easeLuxe } from "@/lib/motion";

const schema = z.object({
  name: z.string().trim().min(2, "יש להזין שם מלא").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9\-+\s()]{8,20}$/, "מספר טלפון לא תקין"),
  service: z.string().min(1, "יש לבחור סוג שירות"),
  notes: z.string().max(500).optional(),
});

type FormData = z.infer<typeof schema>;
type FieldName = keyof FormData;

const services = ["ייעוץ ומדידה", "התקנת מקלחון", "ארונות אמבטיה", "שירות ותחזוקה"];

const initialData: FormData = { name: "", phone: "", service: "", notes: "" };

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mojooylv";

export function BookingForm() {
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function validateField(field: FieldName, value: string) {
    const partial = schema.shape[field].safeParse(value);
    setErrors((prev) => ({
      ...prev,
      [field]: partial.success ? undefined : partial.error.issues[0]?.message,
    }));
  }

  function handleChange(field: FieldName, value: string) {
    setData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) validateField(field, value);
  }

  function handleBlur(field: FieldName) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, data[field] ?? "");
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const result = schema.safeParse(data);
    if (!result.success) {
      const errs: Partial<Record<FieldName, string>> = {};
      for (const issue of result.error.issues) {
        errs[issue.path[0] as FieldName] = issue.message;
      }
      setErrors(errs);
      setTouched({ name: true, phone: true, service: true, notes: true });
      return;
    }
    setErrors({});
    setSubmitError(null);
    setLoading(true);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: result.data.name,
          phone: result.data.phone,
          service: result.data.service,
          notes: result.data.notes || "—",
          _subject: `בקשה חדשה לתיאום התקנה מ${result.data.name}`,
        }),
      });

      if (!response.ok) throw new Error("Submission failed");
      setSent(true);
    } catch {
      setSubmitError(
        "לא הצלחנו לשלוח את הטופס כרגע. אפשר ליצור קשר ישירות בטלפון 054-207-3336 או בוואטסאפ."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="booking" className="relative bg-background py-24 md:py-40">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeLuxe }}
          >
            <span className="text-xs font-semibold tracking-[0.3em] text-muted-foreground">
              טופס תיאום התקנות וייעוץ
            </span>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight text-foreground md:text-5xl">
              נשמח לתאם
              <br />
              <span className="text-chrome">פגישת ייעוץ.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              השאירו פרטים ונציג בכיר יחזור אליכם תוך שעות ספורות לתיאום ייעוץ ומדידה ללא עלות.
            </p>
            <div className="mt-10 space-y-4 border-t border-border pt-8 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">זמן תגובה</span>
                <span className="font-semibold text-foreground">עד 3 שעות</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">ייעוץ ומדידה</span>
                <span className="font-semibold text-foreground">ללא עלות</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">אחריות</span>
                <span className="font-semibold text-foreground">10 שנים</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: easeLuxe }}
            className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-luxe backdrop-blur-sm md:p-12"
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="flex h-20 w-20 items-center justify-center rounded-full bg-chrome"
                  >
                    <Check className="h-10 w-10 text-ink" strokeWidth={3} />
                  </motion.div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-foreground">
                    הבקשה נשלחה בהצלחה!
                  </h3>
                  <p className="mt-3 max-w-sm text-sm text-muted-foreground">
                    תודה. נציג בכיר יחזור אליכם בקרוב לתיאום פגישת ייעוץ.
                  </p>
                  <button
                    onClick={() => {
                      setData(initialData);
                      setTouched({});
                      setSent(false);
                    }}
                    className="mt-8 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    שליחת בקשה נוספת
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                  noValidate
                >
                  <Field label="שם מלא" error={touched.name ? errors.name : undefined}>
                    <input
                      name="name"
                      type="text"
                      value={data.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      onBlur={() => handleBlur("name")}
                      placeholder="ישראל ישראלי"
                      aria-invalid={Boolean(touched.name && errors.name)}
                      className="w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none"
                    />
                  </Field>
                  <Field label="מספר טלפון" error={touched.phone ? errors.phone : undefined}>
                    <input
                      name="phone"
                      type="tel"
                      value={data.phone}
                      onChange={(e) => handleChange("phone", e.target.value)}
                      onBlur={() => handleBlur("phone")}
                      placeholder="050-1234567"
                      aria-invalid={Boolean(touched.phone && errors.phone)}
                      className="w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none"
                    />
                  </Field>
                  <Field
                    label="סוג השירות המבוקש"
                    error={touched.service ? errors.service : undefined}
                  >
                    <select
                      name="service"
                      value={data.service}
                      onChange={(e) => handleChange("service", e.target.value)}
                      onBlur={() => handleBlur("service")}
                      aria-invalid={Boolean(touched.service && errors.service)}
                      className="w-full rounded-xl border border-input bg-background px-4 py-3.5 text-sm text-foreground transition-colors focus:border-primary focus:outline-none"
                    >
                      <option value="" disabled>
                        בחרו שירות
                      </option>
                      {services.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field label="הערות מיוחדות" error={touched.notes ? errors.notes : undefined}>
                    <textarea
                      name="notes"
                      rows={4}
                      value={data.notes}
                      onChange={(e) => handleChange("notes", e.target.value)}
                      onBlur={() => handleBlur("notes")}
                      placeholder="מידות, סגנון עיצוב, לוחות זמנים..."
                      className="w-full resize-none rounded-xl border border-input bg-background px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-none"
                    />
                  </Field>
                  <MagneticButton
                    type="submit"
                    disabled={loading}
                    strength={0.15}
                    className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground transition-opacity disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>שולח...</span>
                      </>
                    ) : (
                      <>
                        <span>שלח בקשה לתיאום התקנה</span>
                        <Send className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                      </>
                    )}
                  </MagneticButton>
                  {submitError && (
                    <p className="text-center text-xs text-destructive">{submitError}</p>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold tracking-wide text-foreground/80">
        {label}
      </span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 block text-xs text-destructive"
          >
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}
