export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-16">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <img src="/amslam-logo.png" alt="אמסלם" className="h-12 w-12 object-contain" />
              <div>
                <div className="font-display text-lg font-black text-foreground">אמסלם</div>
                <div className="text-xs text-muted-foreground">מקלחונים וארונות אמבטיה</div>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              אמנות הזכוכית והמים. מקלחוני פרימיום בהתאמה אישית, התקנה מקצועית ואחריות של 10 שנים.
            </p>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold text-foreground">יצירת קשר</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="tel:0542073336" className="font-semibold text-foreground hover:text-primary">
                  054-207-3336 (ארז)
                </a>
              </li>
              <li>ראשון עד חמישי · 8:00–18:00</li>
              <li>שירות בכל רחבי הארץ</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-sm font-bold text-foreground">שירותים</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>מקלחוני חזית ופינה</li>
              <li>בהתאמה אישית</li>
              <li>ארונות אמבטיה</li>
              <li>שירות ותחזוקה</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
          <span>
            © {new Date().getFullYear()} אמסלם מקלחונים וארונות אמבטיה. כל הזכויות שמורות.
          </span>
          <span>עוצב ונבנה באהבה</span>
        </div>
      </div>
    </footer>
  );
}
