import { ServicePage } from "@/components/ServicePage";
import { useLanguage } from "@/lib/i18n";
import googleAssetSrc from "@/assets/hotel-google.jpg";
const googleAsset = { url: googleAssetSrc };

const content = {
  de: {
    eyebrow: "Google-Unternehmensprofile",
    title: "Ihr erster Eindruck beginnt oft bei Google.",
    intro: "Wir machen Ihr Unternehmensprofil zu einem hochwertigen und verlässlichen ersten Kontaktpunkt. Von der korrekten Einrichtung über aussagekräftige Bildinhalte bis zur Verknüpfung mit Ihrer Website und Ihrem virtuellen Rundgang sorgen wir für einen konsistenten Auftritt auf Google und Google Maps.",
    imageAlt: "Hochwertiges Hotel mit klarer Außendarstellung",
    featuresTitle: "Sichtbarkeit mit Substanz statt oberflächlicher Optimierung.",
    features: ["Erstellung und professionelle Einrichtung", "Optimierung bestehender Unternehmensprofile", "Kuratierte, professionelle Bildinhalte", "Vollständige und konsistente Unternehmensinformationen", "Verbesserte lokale Auffindbarkeit", "Integration geeigneter 360°-Aufnahmen", "Verknüpfung mit Website und Buchungswegen", "Laufende Betreuung auf Wunsch"],
    processTitle: "Ein starker Auftritt, der zu Ihren anderen Kanälen passt.",
    process: [
      { title: "Bestandsaufnahme", text: "Wir prüfen Ihr bestehendes Profil oder die Voraussetzungen für eine Neueinrichtung und klären Zugänge, Inhalte und Ziele." },
      { title: "Optimierung & Inhalte", text: "Wir strukturieren Informationen, Kategorien und Bildinhalte und stimmen das Profil auf Ihre Marke und weiteren digitalen Kanäle ab." },
      { title: "Veröffentlichung & Pflege", text: "Wir bringen die Inhalte online, prüfen die Darstellung und übernehmen auf Wunsch die kontinuierliche Aktualisierung." },
    ],
  },
  en: {
    eyebrow: "Google Business Profiles",
    title: "Your first impression often starts on Google.",
    intro: "We turn your Business Profile into a polished and reliable first point of contact. From correct setup and compelling imagery to connecting your website and virtual tour, we create a consistent presence across Google and Google Maps.",
    imageAlt: "Premium hotel with a distinctive exterior",
    featuresTitle: "Visibility with substance, not superficial optimisation.",
    features: ["Professional creation and setup", "Optimisation of existing Business Profiles", "Curated professional visual content", "Complete and consistent business information", "Improved local discoverability", "Integration of suitable 360° imagery", "Connection to your website and booking journey", "Ongoing management if required"],
    processTitle: "A strong presence aligned with every other channel.",
    process: [
      { title: "Audit", text: "We review your existing profile or the requirements for a new one, then clarify access, content and goals." },
      { title: "Optimisation & content", text: "We structure information, categories and imagery and align the profile with your brand and other digital channels." },
      { title: "Publishing & maintenance", text: "We put the content live, review the result and, if requested, keep everything continuously up to date." },
    ],
  },
};

const GoogleProfile = () => {
  const { language } = useLanguage();
  const t = content[language];
  return (
    <ServicePage
      seoTitle={{ de: "Google-Unternehmensprofile", en: "Google Business Profiles" }}
      seoDescription={{ de: "Professionelle Erstellung und Optimierung von Google-Unternehmensprofilen – inklusive Bildinhalten, 360°-Aufnahmen und Betreuung.", en: "Professional Google Business Profile creation and optimisation – including visual content, 360° imagery and ongoing management." }}
      {...t}
      image={googleAsset.url}
    />
  );
};

export default GoogleProfile;
