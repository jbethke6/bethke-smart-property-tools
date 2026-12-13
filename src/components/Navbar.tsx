import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import logoAssetSrc from "@/assets/smartimmo-wordmark.webp";
const logoAsset = { url: logoAssetSrc };

const navigation = {
  de: [
    { label: "Start", href: "/" },
    { label: "Tour-Bibliothek", href: "/tour-bibliothek" },
    { label: "Referenzen", href: "/referenzen" },
    { label: "Über uns", href: "/ueber-uns" },
  ],
  en: [
    { label: "Home", href: "/" },
    { label: "Tour library", href: "/tour-bibliothek" },
    { label: "Showcase", href: "/referenzen" },
    { label: "About us", href: "/ueber-uns" },
  ],
};

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { language, setLanguage } = useLanguage();
  const items = navigation[language];

  useEffect(() => setMobileOpen(false), [location.pathname]);

  const languageSwitch = (
    <div className="flex items-center border border-hero-foreground/20 text-xs" aria-label="Sprache wählen">
      {(["de", "en"] as const).map((item) => (
        <button
          key={item}
          onClick={() => setLanguage(item)}
          className={cn("px-2.5 py-1.5 uppercase tracking-wider transition-colors", language === item ? "bg-hero-foreground text-hero" : "text-hero-muted hover:text-hero-foreground")}
          aria-pressed={language === item}
        >
          {item}
        </button>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-hero-foreground/10 bg-hero/95 backdrop-blur-lg">
      <div className="container flex h-24 items-center justify-between gap-4">
        <Link to="/" aria-label="smartimmo.solutions – Startseite" className="shrink-0">
          <img src={logoAsset.url} alt="smartimmo.solutions" className="h-28 w-[190px] object-contain sm:w-[280px]" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Hauptnavigation">
          {items.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "whitespace-nowrap text-sm font-medium transition-colors hover:text-primary",
                location.pathname === item.href ? "text-hero-foreground" : "text-hero-muted",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          {languageSwitch}
          <Button asChild size="sm" className="rounded-full px-5">
            <Link to="/kontakt">{language === "de" ? "Projekt anfragen" : "Enquire now"}<ArrowUpRight /></Link>
          </Button>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          {languageSwitch}
          <button
            className="p-2 text-hero-foreground"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav id="mobile-navigation" className="border-t border-hero-foreground/10 bg-hero lg:hidden" aria-label="Mobile Navigation">
          <div className="container flex flex-col py-5">
            {items.map((item, index) => (
              <Link key={item.href} to={item.href} className="flex items-center justify-between border-b border-hero-foreground/10 py-4 text-lg font-light text-hero-foreground">
                <span>{item.label}</span><span className="text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
              </Link>
            ))}
            <Button asChild className="mt-6 rounded-full">
              <Link to="/kontakt">{language === "de" ? "Projekt anfragen" : "Enquire now"}<ArrowUpRight /></Link>
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
