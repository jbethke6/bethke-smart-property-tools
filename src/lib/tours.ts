import previewAssetSrc from "@/assets/interior-tour.jpg";
const previewAsset = { url: previewAssetSrc };

export type VirtualTour = {
  id: string;
  title: string;
  location: { de: string; en: string };
  description: { de: string; en: string };
  coordinates: [number, number]; // [Längengrad, Breitengrad]
  url: string;
  previewImage: string;
  demo?: boolean;
};

export const virtualTours: VirtualTour[] = [
  {
    id: "bgc-premium-condo",
    title: "BGC Premium Condo",
    location: { de: "Bonifacio Global City, Philippinen", en: "Bonifacio Global City, Philippines" },
    description: {
      de: "Eine interaktive 360°-Beispieltour durch eine hochwertige Wohnimmobilie. Starten Sie am Außenaufzug und erkunden Sie die Räumlichkeiten frei.",
      en: "An interactive 360° sample tour of a premium residential property. Start at the outside elevator and explore the spaces freely.",
    },
    coordinates: [121.045, 14.55],
    url: "https://tour.panoee.net/bgcpremiumcondo/outsideelevator",
    previewImage: previewAsset.url,
    demo: true,
  },
];
