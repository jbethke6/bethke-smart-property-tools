import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Globe2, MapPin, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Reveal } from "@/components/Reveal";
import { TourGlobe } from "@/components/TourGlobe";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";
import { virtualTours, type VirtualTour } from "@/lib/tours";
import previewAsset from "@/assets/interior-tour.jpg.asset.json";

const copy = {
  de: {
    label: "Globale 3D-Tour-Bibliothek",
    title: "Wir bringen besondere Orte zu Ihnen nach Hause.",
    intro: "Entdecken Sie besondere Räumlichkeiten rund um den Globus – auch wenn Sie selbst nicht dort sein können. Drehen Sie die Welt, zoomen Sie an einen Ort heran und treten Sie direkt ein.",
    growing: "Diese Bibliothek wächst mit jeder neuen Aufnahme. Die aktuell verfügbare Beispieltour ist als Demo gekennzeichnet; weitere eigene Aufnahmen werden laufend ergänzt.",
    list: "Tour-Standorte",
    loadMap: "Interaktiven Globus laden",
    mapPrivacy: "Dabei werden Kartendaten von OpenFreeMap geladen und technisch notwendige Verbindungsdaten übertragen.",
    demo: "Interaktive Demo",
    select: "Auswählen",
    selected: "Ausgewählt",
    load: "Tour jetzt erleben",
    loading: "Tour wird geladen …",
    external: "In neuem Tab öffnen",
    privacy: "Beim Starten werden Inhalte von Panoee geladen und Daten an den Anbieter übertragen.",
    ctaTitle: "Ihr Ort gehört auch auf diese Karte.",
    ctaText: "Wir kommen zu Ihnen, nehmen Ihre Räumlichkeiten auf und machen sie für Menschen überall erlebbar.",
    cta: "Aufnahme anfragen",
  },
  en: {
    label: "Global 3D tour library",
    title: "We bring remarkable places to your home.",
    intro: "Discover remarkable spaces around the globe – even when you cannot be there yourself. Rotate the world, zoom into a location and step straight inside.",
    growing: "This library grows with every new recording. The currently available sample tour is marked as a demo; more of our own recordings will be added regularly.",
    list: "Tour locations",
    loadMap: "Load interactive globe",
    mapPrivacy: "This loads map data from OpenFreeMap and transfers technically necessary connection data.",
    demo: "Interactive demo",
    select: "Select",
    selected: "Selected",
    load: "Experience this tour",
    loading: "Loading tour …",
    external: "Open in new tab",
    privacy: "Starting the tour loads content from Panoee and transfers data to the provider.",
    ctaTitle: "Your place belongs on this map too.",
    ctaText: "We come to you, capture your spaces and make them accessible to people everywhere.",
    cta: "Request a recording",
  },
};

const TourLibrary = () => {
  const { language } = useLanguage();
  const t = copy[language];
  const [selected, setSelected] = useState<VirtualTour>(virtualTours[0]);
  const [mapEnabled, setMapEnabled] = useState(false);
  const [loadTour, setLoadTour] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setLoadTour(false);
    setReady(false);
  }, [selected.id]);

  return (
    <Layout>
      <SEO title={{ de: "Globale 3D-Tour-Bibliothek", en: "Global 3D tour library" }} description={{ de: "Entdecken Sie virtuelle 360°-Touren auf einem interaktiven Globus und treten Sie direkt in besondere Orte rund um die Welt ein.", en: "Discover virtual 360° tours on an interactive globe and step inside remarkable places around the world." }} />
      <section className="bg-hero py-20 text-hero-foreground lg:py-28">
        <Reveal className="container">
          <div className="flex items-center gap-4">
            <Globe2 className="h-5 w-5 text-primary" />
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-primary">{t.label}</p>
          </div>
          <h1 className="mt-7 max-w-4xl font-display text-4xl font-light leading-tight text-hero-foreground md:text-6xl">{t.title}</h1>
          <p className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-hero-muted">{t.intro}</p>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-hero-muted/75">{t.growing}</p>
        </Reveal>
      </section>

      <section className="border-b">
        <div className="grid lg:grid-cols-[1fr_390px]">
          {mapEnabled ? (
            <TourGlobe selectedId={selected.id} onSelect={setSelected} />
          ) : (
            <div className="relative grid h-[520px] place-items-center overflow-hidden bg-hero p-8 text-center lg:h-[680px]">
              <div className="absolute inset-8 rounded-full border border-hero-foreground/10" />
              <div className="absolute inset-x-0 top-1/2 h-px bg-hero-foreground/10" />
              <div className="absolute inset-y-0 left-1/2 w-px bg-hero-foreground/10" />
              <div className="relative z-10 max-w-md">
                <Globe2 className="mx-auto mb-8 h-20 w-20 stroke-[0.6] text-primary" />
                <Button size="lg" className="rounded-full px-8" onClick={() => setMapEnabled(true)}>{t.loadMap}</Button>
                <p className="mt-6 text-xs leading-relaxed text-hero-muted">{t.mapPrivacy}</p>
              </div>
            </div>
          )}
          <aside className="bg-background p-6 lg:max-h-[680px] lg:overflow-y-auto lg:p-8">
            <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.22em]">{t.list}</h2>
            <div className="space-y-3">
              {virtualTours.map((tour) => (
                <button
                  key={tour.id}
                  onClick={() => setSelected(tour)}
                  className={`w-full border p-5 text-left transition-colors ${selected.id === tour.id ? "border-primary bg-accent/45" : "hover:border-primary"}`}
                  aria-pressed={selected.id === tour.id}
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-primary">{tour.demo ? t.demo : "360° Tour"}</span>
                    <MapPin className="h-4 w-4 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-medium">{tour.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{tour.location[language]}</p>
                  <p className="mt-4 text-xs font-medium text-primary">{selected.id === tour.id ? t.selected : t.select}</p>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container">
          <Reveal className="mb-10 grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.22em] text-primary">{selected.location[language]}</p>
              <h2 className="font-display text-3xl font-light md:text-5xl">{selected.title}</h2>
            </div>
            <p className="max-w-xl leading-relaxed text-muted-foreground lg:justify-self-end">{selected.description[language]}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="relative overflow-hidden bg-hero">
              <div className="flex min-h-12 flex-wrap items-center justify-between gap-2 border-b border-hero-foreground/10 px-4 py-2 text-xs text-hero-muted">
                <span>{selected.demo ? t.demo : "360° Tour"}</span>
                <a href={selected.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-hero-foreground">{t.external}<ArrowUpRight className="h-3.5 w-3.5" /></a>
              </div>
              <div className="relative aspect-[4/5] sm:aspect-video lg:aspect-[16/8]">
                {loadTour ? (
                  <>
                    {!ready && <div className="absolute inset-0 grid place-items-center text-sm text-hero-muted">{t.loading}</div>}
                    <iframe key={selected.url} src={selected.url} title={selected.title} className="absolute inset-0 h-full w-full border-0" allow="fullscreen; accelerometer; gyroscope; xr-spatial-tracking" allowFullScreen loading="lazy" onLoad={() => setReady(true)} />
                  </>
                ) : (
                  <>
                    <img src={previewAsset.url} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
                    <div className="absolute inset-0 bg-hero/45" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                      <Button size="lg" className="h-14 rounded-full px-8" onClick={() => setLoadTour(true)}><Play className="fill-current" />{t.load}</Button>
                      <p className="mt-5 max-w-md text-xs leading-relaxed text-hero-foreground/80">{t.privacy}</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary/45 py-20 lg:py-24">
        <Reveal className="container grid gap-8 lg:grid-cols-2 lg:items-center">
          <div><h2 className="font-display text-3xl font-light md:text-5xl">{t.ctaTitle}</h2><p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">{t.ctaText}</p></div>
          <div className="lg:text-right"><Button asChild size="lg" className="rounded-full px-8"><Link to="/kontakt">{t.cta}<ArrowRight /></Link></Button></div>
        </Reveal>
      </section>
    </Layout>
  );
};

export default TourLibrary;
