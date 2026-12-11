import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

const COOKIE_KEY = "cookie_consent";

const copy = {
  de: {
    text: "Wir speichern Ihre Sprach- und Datenschutzauswahl lokal. Externe Tourinhalte werden erst geladen, wenn Sie sie aktiv starten. Optional erlauben Sie externe Medien und Komfortfunktionen.",
    privacy: "Datenschutzerklärung",
    necessary: "Nur notwendige",
    all: "Alle akzeptieren",
  },
  en: {
    text: "We store your language and privacy preferences locally. External tour content only loads when you actively start it. Optionally, you can allow external media and convenience features.",
    privacy: "privacy policy",
    necessary: "Necessary only",
    all: "Accept all",
  },
};

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const { language } = useLanguage();
  const t = copy[language];

  useEffect(() => {
    if (!localStorage.getItem(COOKIE_KEY)) setVisible(true);
    const open = () => setVisible(true);
    window.addEventListener("open-cookie-settings", open);
    return () => window.removeEventListener("open-cookie-settings", open);
  }, []);

  const accept = (value: "necessary" | "all") => {
    localStorage.setItem(COOKIE_KEY, value);
    window.dispatchEvent(new CustomEvent("cookie-consent-change", { detail: value }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside className="fixed bottom-0 left-0 right-0 z-[60] border-t bg-background/98 p-4 shadow-2xl backdrop-blur" aria-label="Cookie-Einstellungen">
      <div className="container flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">
          {t.text}{" "}<Link to="/datenschutz" className="text-primary underline underline-offset-4">{t.privacy}</Link>
        </p>
        <div className="flex shrink-0 flex-wrap gap-3">
          <Button variant="outline" size="sm" onClick={() => accept("necessary")}>{t.necessary}</Button>
          <Button size="sm" onClick={() => accept("all")}>{t.all}</Button>
        </div>
      </div>
    </aside>
  );
}
