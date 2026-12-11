import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import logo from "@/assets/7c8eae15-1470-48a0-8ceb-1ddf732aef62.png";

const navigation = {
  de: [
    { label: "Start", href: "/" },
    { label: "Virtuelle Rundgänge", href: "/virtuelle-rundgaenge" },
    { label: "Premium-Websites", href: "/premium-websites" },
    { label: "Google-Unternehmensprofile", href: "/google-unternehmensprofile" },
    { label: "Referenzen", href: "/referenzen" },
    { label: "Über uns", href: "/ueber-uns" },
  ],
  en: [
    { label: "Home", href: "/" },
    { label: "Virtual tours", href: "/virtuelle-rundgaenge" },
    { label: "Premium websites", href: "/premium-websites" },
    { label: "Google Business Profiles", href: "/google-unternehmensprofile" },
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
    <div className="flex items-center border border-border text-xs" aria-label="Sprache wählen">
      {(["de", "en"] as const).map((item) => (
        <button
          key={item}
          onClick={() => setLanguage(item)}
          className={cn("px-2.5 py-1.5 uppercase tracking-wider transition-colors", language === item ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}
          aria-pressed={language === item}
        >
          {item}
        </button>
      ))}
    </div>
  );

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur-lg">
      <div className="container flex h-24 items-center justify-between gap-4">
        <Link to="/" aria-label="smartimmo.solutions – Startseite" className="shrink-0">
          <img src={logo} alt="smartimmo.solutions" className="-my-2 h-28 w-auto max-w-[210px] object-contain" />
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Hauptnavigation">
          {items.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "whitespace-nowrap text-[13px] font-medium transition-colors hover:text-primary",
                location.pathname === item.href ? "text-primary" : "text-foreground/75",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          {languageSwitch}
          <Button asChild size="sm" className="rounded-full px-5">
            <Link to="/kontakt">{language === "de" ? "Projekt anfragen" : "Enquire now"}<ArrowUpRight /></Link>
          </Button>
        </div>

        <div className="flex items-center gap-3 xl:hidden">
          {languageSwitch}
          <button
            className="p-2 text-foreground"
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
        <nav id="mobile-navigation" className="border-t bg-background xl:hidden" aria-label="Mobile Navigation">
          <div className="container flex flex-col py-5">
            {items.map((item, index) => (
              <Link key={item.href} to={item.href} className="flex items-center justify-between border-b py-4 text-lg font-light">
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
