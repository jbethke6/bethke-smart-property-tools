import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import logoAssetSrc from "@/assets/smartimmo-wordmark.webp";
const logoAsset = { url: logoAssetSrc };

// Erst nach dem Eintragen der echten Profil-URLs werden die Links sichtbar.
const socialLinks = [
  { label: "Instagram", url: "" },
  { label: "Pinterest", url: "" },
];
const visibleSocialLinks = socialLinks.filter(({ url }) => url.trim());

const copy = {
  de: {
    claim: "Ein kleines, mobiles Team für besondere digitale Erlebnisse. Wir kommen zu Ihnen – in Deutschland und Österreich.",
    services: "Leistungen",
    company: "Entdecken",
    contact: "Kontakt",
    tours: "Virtuelle Rundgänge",
    websites: "Premium-Websites",
    google: "Google-Unternehmensprofile",
    about: "Über uns",
    references: "Referenzen & Demo",
    library: "Globale Tour-Bibliothek",
    cookies: "Cookie-Einstellungen",
    rights: "Alle Rechte vorbehalten.",
    initiative: "Initiativ",
  },
  en: {
    claim: "A small, mobile team creating remarkable digital experiences. We come to you – across Germany and Austria.",
    services: "Services",
    company: "Explore",
    contact: "Contact",
    tours: "Virtual tours",
    websites: "Premium websites",
    google: "Google Business Profiles",
    about: "About us",
    references: "Showcase & demo",
    library: "Global tour library",
    cookies: "Cookie settings",
    rights: "All rights reserved.",
    initiative: "Speculative applications",
  },
};

export function Footer() {
  const { language } = useLanguage();
  const t = copy[language];
  const linkClass = "block text-sm leading-relaxed text-hero-muted transition-colors hover:text-hero-foreground";

  return (
    <footer className="border-t border-hero-foreground/10 bg-hero">
      <div className="container py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_1fr]">
          <div>
            <img src={logoAsset.url} alt="smartimmo.solutions" className="-mt-7 h-32 w-full max-w-[300px] object-contain" />
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-hero-muted">{t.claim}</p>
          </div>
          <div>
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-hero-foreground">{t.services}</h2>
            <div className="space-y-3">
              <Link to="/virtuelle-rundgaenge" className={linkClass}>{t.tours}</Link>
              <Link to="/premium-websites" className={linkClass}>{t.websites}</Link>
              <Link to="/google-unternehmensprofile" className={linkClass}>{t.google}</Link>
            </div>
          </div>
          <div>
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-hero-foreground">{t.company}</h2>
            <div className="space-y-3">
              <Link to="/tour-bibliothek" className={linkClass}>{t.library}</Link>
              <Link to="/referenzen" className={linkClass}>{t.references}</Link>
              <Link to="/ueber-uns" className={linkClass}>{t.about}</Link>
              <Link to="/kontakt" className={linkClass}>{t.contact}</Link>
            </div>
          </div>
          <div>
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-hero-foreground">{t.contact}</h2>
            <a href="mailto:info@smartimmo.solutions" className="group inline-flex items-center gap-2 text-sm text-hero-foreground hover:text-primary">
              info@smartimmo.solutions <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-hero-muted">{language === "de" ? "Vor-Ort-Termine nach Vereinbarung" : "On-site appointments by arrangement"}</p>
            {visibleSocialLinks.length > 0 && (
              <div className="mt-6">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-hero-foreground">Raundhausblick</p>
                <div className="flex flex-wrap gap-4">
                  {visibleSocialLinks.map(({ label, url }) => (
                    <a key={label} href={url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-hero-muted transition-colors hover:text-primary">
                      {label}<ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-5 border-t border-hero-foreground/10 pt-6 text-xs text-hero-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} SmartImmo Solutions. {t.rights}</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href={`mailto:info@smartimmo.solutions?subject=${encodeURIComponent("Initiativbewerbung")}`} className="text-hero-muted/65 hover:text-primary">{t.initiative}</a>
            <Link to="/impressum" className="hover:text-primary">{language === "de" ? "Impressum" : "Legal notice"}</Link>
            <Link to="/datenschutz" className="hover:text-primary">{language === "de" ? "Datenschutz" : "Privacy"}</Link>
            <button className="hover:text-primary" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}>{t.cookies}</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
