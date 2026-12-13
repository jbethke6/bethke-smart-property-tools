import { ServicePage } from "@/components/ServicePage";
import { useLanguage } from "@/lib/i18n";
import webAssetSrc from "@/assets/architecture-web.jpg";
const webAsset = { url: webAssetSrc };

const content = {
  de: {
    eyebrow: "Individuelle Premium-Websites",
    title: "Ihr Ort ist besonders. Ihre Website sollte es auch sein.",
    intro: "Wir entwickeln individuelle digitale Auftritte, die Architektur, Atmosphäre und Persönlichkeit nicht hinter einer Standardvorlage verstecken. Klare Gestaltung, hochwertige Inhalte und durchdachte Technik verbinden sich zu einer Website, die Ihre Marke stärkt und Gästen einen direkten Weg zu Ihnen öffnet.",
    imageAlt: "Architektonisch hochwertiges Wohnhaus",
    featuresTitle: "Design, Technik und Inhalte aus einem Guss.",
    features: ["Individuelles Webdesign ohne Standardtemplate", "Responsive Entwicklung für alle Endgeräte", "Integration virtueller Rundgänge", "Mehrsprachige Inhalte", "Buchungs- und Anfrageanbindungen", "Suchmaschinenoptimierte Struktur", "Performance- und Ladezeitoptimierung", "Hosting, Wartung und persönliche Betreuung"],
    processTitle: "Persönlich konzipiert. Sorgfältig umgesetzt.",
    process: [
      { title: "Verstehen & Konzipieren", text: "Wir analysieren Ihre Marke, Zielgruppe und Inhalte und entwickeln eine klare Struktur sowie eine individuelle gestalterische Richtung." },
      { title: "Gestalten & Entwickeln", text: "Wir verbinden Design, Texte, Bilder und virtuelle Rundgänge zu einem konsistenten Erlebnis und entwickeln die Website responsiv." },
      { title: "Veröffentlichen & Weiterdenken", text: "Nach gemeinsamer Abstimmung bringen wir Ihre Website online und unterstützen Sie bei Wartung, Erweiterungen und Weiterentwicklung." },
    ],
  },
  en: {
    eyebrow: "Bespoke premium websites",
    title: "Your place is unique. Your website should be too.",
    intro: "We create bespoke digital experiences that never hide architecture, atmosphere and personality behind a generic template. Distinctive design, premium content and thoughtful technology come together in a website that strengthens your brand and gives guests a direct path to you.",
    imageAlt: "Architecturally distinctive residential property",
    featuresTitle: "Design, technology and content in perfect alignment.",
    features: ["Bespoke web design, no generic templates", "Responsive development for every device", "Virtual tour integration", "Multilingual content", "Booking and enquiry integrations", "Search-engine-optimised structure", "Performance and loading-time optimisation", "Hosting, maintenance and personal support"],
    processTitle: "Personally designed. Carefully delivered.",
    process: [
      { title: "Understand & define", text: "We analyse your brand, audience and content, then create a clear structure and an individual design direction." },
      { title: "Design & develop", text: "We combine design, copy, imagery and virtual tours into a coherent experience and build it for every screen size." },
      { title: "Launch & evolve", text: "After your review, we take your website live and support ongoing maintenance, additions and future development." },
    ],
  },
};

const ImmobilienWebsite = () => {
  const { language } = useLanguage();
  const t = content[language];
  return (
    <ServicePage
      seoTitle={{ de: "Premium-Websites", en: "Premium websites" }}
      seoDescription={{ de: "Individuelle Premium-Websites für Hotels, Ferienunterkünfte und Immobilien – mit virtuellem Rundgang, Mehrsprachigkeit und Buchungsanbindung.", en: "Bespoke premium websites for hotels, holiday accommodation and properties – with virtual tours, multilingual content and booking integrations." }}
      {...t}
      image={webAsset.url}
    />
  );
};

export default ImmobilienWebsite;
