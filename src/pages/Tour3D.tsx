import { ServicePage } from "@/components/ServicePage";
import { TourEmbed } from "@/components/TourEmbed";
import { useLanguage } from "@/lib/i18n";
import tourAssetSrc from "@/assets/interior-tour.jpg";
const tourAsset = { url: tourAssetSrc };

const content = {
  de: {
    eyebrow: "Virtuelle 3D- & 360°-Rundgänge",
    title: "Räume nicht nur zeigen. Erlebbar machen.",
    intro: "Wir verwandeln Immobilien, Hotels und besondere Orte in hochwertige virtuelle Erlebnisse. Ihre Interessenten bewegen sich frei durch die Räumlichkeiten, entdecken Details und gewinnen ein echtes Gefühl für Zusammenhänge – jederzeit und von überall.",
    imageAlt: "Hochwertiger Wohnbereich für einen virtuellen Rundgang",
    featuresTitle: "Mehr als eine Kamerafahrt. Ein Rundgang nach Ihren Vorstellungen.",
    features: ["Hochauflösende 360°-Aufnahmen", "Interaktive virtuelle Rundgänge", "Individuelles Tourdesign", "Interaktive Informationspunkte", "Intuitive Navigation zwischen Räumen", "Integration in bestehende Websites", "Optimierte mobile Darstellung", "Hosting und persönliche Betreuung", "Google Street View, sofern technisch möglich"],
    processTitle: "Von der Aufnahme bis zum fertigen Erlebnis.",
    process: [
      { title: "Kennenlernen & Planung", text: "Wir besprechen Ihre Räumlichkeiten, Zielgruppe und gewünschten Funktionen und planen den Aufnahmetermin präzise." },
      { title: "Aufnahme & Gestaltung", text: "Wir erstellen die 360°-Aufnahmen und gestalten Navigation, Informationspunkte und Erscheinungsbild passend zu Ihrer Marke." },
      { title: "Integration & Betreuung", text: "Nach der Abstimmung stellen wir die Tour bereit, integrieren sie in Ihre Kanäle und bleiben auch danach ansprechbar." },
    ],
  },
  en: {
    eyebrow: "Virtual 3D & 360° tours",
    title: "Don't just show spaces. Make them tangible.",
    intro: "We transform properties, hotels and remarkable venues into premium virtual experiences. Prospects move freely, discover details and gain a real sense of the space – anytime, from anywhere.",
    imageAlt: "Premium living space for a virtual tour",
    featuresTitle: "More than a camera move. A tour designed around you.",
    features: ["High-resolution 360° photography", "Interactive virtual tours", "Bespoke tour design", "Interactive information points", "Intuitive navigation between spaces", "Integration into existing websites", "Optimised mobile experience", "Hosting and personal support", "Google Street View where technically possible"],
    processTitle: "From capture to a complete experience.",
    process: [
      { title: "Discovery & planning", text: "We discuss your spaces, audience and desired features, then plan the shoot in detail." },
      { title: "Capture & design", text: "We create the 360° imagery and tailor navigation, information points and visual design to your brand." },
      { title: "Integration & support", text: "After your review, we publish the tour, integrate it into your channels and remain available for support." },
    ],
  },
};

const Tour3D = () => {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <ServicePage
      seoTitle={{ de: "Virtuelle 3D- & 360°-Rundgänge", en: "Virtual 3D & 360° tours" }}
      seoDescription={{ de: "Individuelle 3D- und 360°-Rundgänge für Hotels, Immobilien und außergewöhnliche Orte – inklusive Design, Hosting und Integration.", en: "Bespoke 3D and 360° tours for hotels, properties and exceptional places – including design, hosting and integration." }}
      {...t}
      image={tourAsset.url}
    >
      <section className="bg-hero py-20 lg:py-28">
        <div className="container"><TourEmbed /></div>
      </section>
    </ServicePage>
  );
};

export default Tour3D;
