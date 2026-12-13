import { useRef, useState } from "react";
import { ArrowUpRight, Expand, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";
import previewAssetSrc from "@/assets/interior-tour.jpg";
const previewAsset = { url: previewAssetSrc };

const TOUR_URL = "https://tour.panoee.net/bgcpremiumcondo/outsideelevator";

const copy = {
  de: {
    demo: "Interaktive Demonstration",
    title: "Treten Sie ein. Erleben Sie den Raum.",
    text: "Bewegen Sie sich frei durch die 360°-Tour und erleben Sie, wie aus einzelnen Räumen ein zusammenhängendes digitales Erlebnis wird.",
    load: "Interaktive Tour starten",
    loading: "Tour wird geladen …",
    fullscreen: "Vollbild",
    external: "In neuem Tab öffnen",
    privacy: "Beim Starten werden Inhalte von Panoee geladen und Daten an den Anbieter übertragen.",
    note: "Externe Beispieltour zur Demonstration der technischen Möglichkeiten – kein eigenes Kundenprojekt. Öffentliche Verwendung vorbehaltlich der Nutzungsrechte.",
  },
  en: {
    demo: "Interactive demonstration",
    title: "Step inside. Experience the space.",
    text: "Move freely through the 360° tour and discover how individual rooms become one connected digital experience.",
    load: "Start interactive tour",
    loading: "Loading tour …",
    fullscreen: "Fullscreen",
    external: "Open in new tab",
    privacy: "Starting the tour loads content from Panoee and transfers data to the provider.",
    note: "External sample tour demonstrating the technical possibilities – not one of our client projects. Public use subject to usage rights.",
  },
};

export function TourEmbed() {
  const { language } = useLanguage();
  const t = copy[language];
  const [loadTour, setLoadTour] = useState(false);
  const [ready, setReady] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  return (
    <div>
      <div className="mb-8 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <div>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-primary">{t.demo}</p>
          <h2 className="max-w-xl font-display text-3xl font-light leading-tight text-hero-foreground md:text-5xl">{t.title}</h2>
        </div>
        <p className="max-w-xl text-base leading-relaxed text-hero-muted lg:justify-self-end">{t.text}</p>
      </div>

      <div ref={frameRef} className="relative overflow-hidden border border-hero-foreground/15 bg-hero shadow-2xl">
        <div className="flex min-h-12 flex-wrap items-center justify-between gap-2 border-b border-hero-foreground/10 px-4 py-2 text-xs text-hero-muted">
          <span className="uppercase tracking-[0.18em]">{t.demo}</span>
          <div className="flex items-center gap-2">
            {loadTour && (
              <Button
                variant="ghost"
                size="sm"
                className="text-hero-muted hover:bg-hero-foreground/10 hover:text-hero-foreground"
                onClick={() => frameRef.current?.requestFullscreen?.()}
              >
                <Expand /> {t.fullscreen}
              </Button>
            )}
            <Button asChild variant="ghost" size="sm" className="text-hero-muted hover:bg-hero-foreground/10 hover:text-hero-foreground">
              <a href={TOUR_URL} target="_blank" rel="noopener noreferrer">
                {t.external} <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>

        <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[16/8]">
          {loadTour ? (
            <>
              {!ready && <div className="absolute inset-0 grid place-items-center text-sm text-hero-muted">{t.loading}</div>}
              <iframe
                src={TOUR_URL}
                title={t.demo}
                className="absolute inset-0 h-full w-full border-0"
                allow="fullscreen; accelerometer; gyroscope; xr-spatial-tracking"
                allowFullScreen
                loading="lazy"
                onLoad={() => setReady(true)}
              />
            </>
          ) : (
            <div className="absolute inset-0">
              <img src={previewAsset.url} alt="" className="h-full w-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-hero/45" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                <Button
                  size="lg"
                  onClick={() => setLoadTour(true)}
                  className="h-14 rounded-full px-8 text-base shadow-xl"
                >
                  <Play className="fill-current" /> {t.load}
                </Button>
                <p className="mt-5 max-w-md text-xs leading-relaxed text-hero-foreground/80">{t.privacy}</p>
              </div>
            </div>
          )}
        </div>
      </div>
      <p className="mt-4 max-w-4xl text-xs leading-relaxed text-hero-muted">{t.note}</p>
    </div>
  );
}
