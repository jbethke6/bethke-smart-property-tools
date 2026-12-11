import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";
import logo from "@/assets/7c8eae15-1470-48a0-8ceb-1ddf732aef62.png";

const copy = {
  de: {
    claim: "Digitale Erlebnisse für außergewöhnliche Orte – hochwertig geplant, präzise umgesetzt.",
    services: "Leistungen",
    company: "Unternehmen",
    contact: "Kontakt",
    tours: "Virtuelle Rundgänge",
    websites: "Premium-Websites",
    google: "Google-Unternehmensprofile",
    about: "Über uns",
    references: "Referenzen & Demo",
    legal: "Rechtliches",
    cookies: "Cookie-Einstellungen",
    rights: "Alle Rechte vorbehalten.",
  },
  en: {
    claim: "Digital experiences for exceptional places – thoughtfully designed and precisely delivered.",
    services: "Services",
    company: "Company",
    contact: "Contact",
    tours: "Virtual tours",
    websites: "Premium websites",
    google: "Google Business Profiles",
    about: "About us",
    references: "Showcase & demo",
    legal: "Legal",
    cookies: "Cookie settings",
    rights: "All rights reserved.",
  },
};

export function Footer() {
  const { language } = useLanguage();
  const t = copy[language];
  const linkClass = "block text-sm leading-relaxed text-muted-foreground transition-colors hover:text-primary";

  return (
    <footer className="border-t bg-secondary/30">
      <div className="container py-16 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_1fr]">
          <div>
            <img src={logo} alt="smartimmo.solutions" className="-ml-3 -mt-5 h-28 w-auto max-w-[240px] object-contain" />
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{t.claim}</p>
          </div>
          <div>
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em]">{t.services}</h2>
            <div className="space-y-3">
              <Link to="/virtuelle-rundgaenge" className={linkClass}>{t.tours}</Link>
              <Link to="/premium-websites" className={linkClass}>{t.websites}</Link>
              <Link to="/google-unternehmensprofile" className={linkClass}>{t.google}</Link>
            </div>
          </div>
          <div>
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em]">{t.company}</h2>
            <div className="space-y-3">
              <Link to="/ueber-uns" className={linkClass}>{t.about}</Link>
              <Link to="/referenzen" className={linkClass}>{t.references}</Link>
              <Link to="/kontakt" className={linkClass}>{t.contact}</Link>
            </div>
          </div>
          <div>
            <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em]">{t.contact}</h2>
            <a href="mailto:info@smartimmo.solutions" className="group inline-flex items-center gap-2 text-sm text-foreground hover:text-primary">
              info@smartimmo.solutions <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Ortenberger Str. 22<br />63674 Altenstadt<br />{language === "de" ? "Deutschland" : "Germany"}</p>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-5 border-t pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} SmartImmo Solutions. {t.rights}</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/impressum" className="hover:text-primary">{language === "de" ? "Impressum" : "Legal notice"}</Link>
            <Link to="/datenschutz" className="hover:text-primary">{language === "de" ? "Datenschutz" : "Privacy"}</Link>
            <button className="hover:text-primary" onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}>{t.cookies}</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
