import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Reveal } from "@/components/Reveal";
import { TourEmbed } from "@/components/TourEmbed";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";
import heroAssetSrc from "@/assets/hero-resort.jpg";
const heroAsset = { url: heroAssetSrc };
import tourAssetSrc from "@/assets/interior-tour.jpg";
const tourAsset = { url: tourAssetSrc };
import webAssetSrc from "@/assets/architecture-web.jpg";
const webAsset = { url: webAssetSrc };
import googleAssetSrc from "@/assets/hotel-google.jpg";
const googleAsset = { url: googleAssetSrc };

const content = {
  de: {
    seoTitle: "3D-Touren & Premium-Websites",
    seoDescription: "Hochwertige 3D- und 360°-Rundgänge, Premium-Websites und Google-Unternehmensprofile für Hotels, Immobilien und außergewöhnliche Orte.",
    eyebrow: "Digitale Inszenierung außergewöhnlicher Orte",
    heroTitle: "Außergewöhnliche Orte verdienen eine außergewöhnliche digitale Präsenz.",
    heroText: "Wir verbinden virtuelle Rundgänge, individuelle Websites und lokale Sichtbarkeit zu einem digitalen Auftritt, der die Qualität Ihres Ortes erlebbar macht.",
    enquiry: "Projekt anfragen",
    demo: "Demo erleben",
    region: "Deutschland · Österreich · international denkbar",
    manifestoLabel: "Unsere Haltung",
    manifesto: "Bilder kann jeder. Wir schaffen Tiefe im Raum.",
    manifestoText: "Wir inszenieren nicht nur Oberflächen. Wir übersetzen Architektur, Atmosphäre und Gastfreundschaft in digitale Erlebnisse, die Interessenten orientieren, Emotionen wecken und Vertrauen schaffen – bevor sie vor Ort ankommen.",
    servicesLabel: "Drei Disziplinen. Ein Auftritt.",
    servicesTitle: "Alles, was Ihr Ort digital verdient.",
    servicesText: "Einzeln buchbar oder als abgestimmte Gesamtlösung – immer individuell geplant und ohne Standardpakete.",
    discover: "Mehr erfahren",
    audiencesLabel: "Für Orte mit Anspruch",
    audiencesTitle: "Für alle, die mehr als nur Adresse und Ausstattung zeigen möchten.",
    processLabel: "Persönlich. Präzise. Passend.",
    processTitle: "Kein Paket von der Stange.",
    processText: "Wir hören zu, betrachten Ihren Ort und Ihre Ziele und entwickeln daraus eine Lösung, die zu Ihrer Marke passt. Jedes Projekt wird individuell kalkuliert – transparent und ohne günstige Einstiegspakete mit versteckten Grenzen.",
    cta: "Erzählen Sie uns von Ihrem Ort.",
    services: [
      { title: "Virtuelle 3D- & 360°-Rundgänge", text: "Hochwertige Rundgänge, durch die sich Gäste und Interessenten frei bewegen können. Individuell gestaltet, mobil optimiert und nahtlos in Ihren Auftritt integriert." },
      { title: "Premium-Websites", text: "Individuelle digitale Auftritte für Hotels, Ferienunterkünfte, Immobilien und besondere Gewerbeorte – gestaltet, um Atmosphäre und Qualität zu vermitteln." },
      { title: "Google-Unternehmensprofile", text: "Professionelle Profile für einen konsistenten Auftritt auf Google und Google Maps – von der Einrichtung über Bildinhalte bis zur laufenden Betreuung." },
    ],
    audiences: ["Hotels & Resorts", "Ferienunterkünfte", "Immobilienunternehmen", "Restaurants & Gewerbe", "Architektur & Design"],
  },
  en: {
    seoTitle: "3D tours & premium websites",
    seoDescription: "High-quality 3D and 360° tours, premium websites and Google Business Profiles for hotels, properties and exceptional places.",
    eyebrow: "Digital experiences for exceptional places",
    heroTitle: "Exceptional places deserve an exceptional digital presence.",
    heroText: "We combine virtual tours, bespoke websites and local visibility into a digital presence that makes the quality of your place tangible.",
    enquiry: "Discuss your project",
    demo: "Experience the demo",
    region: "Germany · Austria · internationally minded",
    manifestoLabel: "Our philosophy",
    manifesto: "Anyone can take pictures. We create depth in space.",
    manifestoText: "We do more than present surfaces. We translate architecture, atmosphere and hospitality into digital experiences that guide, engage and build trust – before guests ever arrive.",
    servicesLabel: "Three disciplines. One presence.",
    servicesTitle: "Everything your place deserves online.",
    servicesText: "Available individually or as one coordinated solution – always tailored, never off the shelf.",
    discover: "Discover more",
    audiencesLabel: "For places with character",
    audiencesTitle: "For everyone who wants to show more than an address and a list of features.",
    processLabel: "Personal. Precise. Tailored.",
    processTitle: "No off-the-shelf packages.",
    processText: "We listen, look at your place and your goals, then create a solution that fits your brand. Every project is quoted individually – transparently and without low-cost packages with hidden limitations.",
    cta: "Tell us about your place.",
    services: [
      { title: "Virtual 3D & 360° tours", text: "High-quality tours that let guests and prospects move freely. Individually designed, mobile-optimised and seamlessly integrated into your digital presence." },
      { title: "Premium websites", text: "Bespoke digital experiences for hotels, holiday accommodation, properties and remarkable venues – designed to convey atmosphere and quality." },
      { title: "Google Business Profiles", text: "Professional profiles for a consistent presence on Google and Google Maps – from setup and visual content to ongoing management." },
    ],
    audiences: ["Hotels & resorts", "Holiday accommodation", "Property companies", "Restaurants & venues", "Architecture & design"],
  },
};

const serviceImages = [tourAsset.url, webAsset.url, googleAsset.url];
const servicePaths = ["/virtuelle-rundgaenge", "/premium-websites", "/google-unternehmensprofile"];

const Index = () => {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <Layout>
      <SEO title={{ de: content.de.seoTitle, en: content.en.seoTitle }} description={{ de: content.de.seoDescription, en: content.en.seoDescription }} />

      <section className="relative isolate min-h-[760px] overflow-hidden bg-hero">
        <img src={heroAsset.url} alt={language === "de" ? "Hochwertiges Resort mit Pool und Architektur" : "Premium resort with pool and architecture"} className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="hero-image-overlay absolute inset-0 -z-10" />
        <div className="container flex min-h-[760px] flex-col justify-between py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="my-auto max-w-4xl py-12"
          >
            <p className="mb-7 text-xs font-medium uppercase tracking-[0.3em] text-primary-foreground/80">{t.eyebrow}</p>
            <h1 className="text-balance font-display text-4xl font-light leading-[1.12] text-hero-foreground sm:text-5xl lg:text-7xl">{t.heroTitle}</h1>
            <p className="mt-8 max-w-2xl text-base font-light leading-relaxed text-hero-muted md:text-lg">{t.heroText}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="rounded-full px-7">
                <Link to="/kontakt">{t.enquiry}<ArrowRight /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-hero-foreground/35 bg-transparent px-7 text-hero-foreground hover:bg-hero-foreground hover:text-hero">
                <a href="#demo">{t.demo}<ArrowDown /></a>
              </Button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }} className="flex flex-col gap-4 border-t border-hero-foreground/20 pt-6 text-xs uppercase tracking-[0.16em] text-hero-muted md:flex-row md:items-center md:justify-between">
            <span>3D & 360° · Webdesign · Google</span>
            <span>{t.region}</span>
          </motion.div>
        </div>
      </section>

      <section className="py-24 lg:py-36">
        <div className="container grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal><p className="text-xs font-medium uppercase tracking-[0.28em] text-primary">{t.manifestoLabel}</p></Reveal>
          <Reveal delay={0.08}>
            <h2 className="max-w-4xl font-display text-4xl font-light leading-[1.18] md:text-6xl">{t.manifesto}</h2>
            <p className="mt-8 max-w-2xl text-lg font-light leading-relaxed text-muted-foreground">{t.manifestoText}</p>
          </Reveal>
        </div>
      </section>

      <section className="border-t py-20 lg:py-28">
        <div className="container">
          <Reveal className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-primary">{t.servicesLabel}</p>
              <h2 className="font-display text-3xl font-light md:text-5xl">{t.servicesTitle}</h2>
            </div>
            <p className="max-w-lg leading-relaxed text-muted-foreground lg:justify-self-end">{t.servicesText}</p>
          </Reveal>
          <div className="grid gap-12 md:grid-cols-3 md:gap-6">
            {t.services.map((service, index) => (
              <Reveal key={service.title} delay={index * 0.08} className="group">
                <Link to={servicePaths[index]} className="block">
                  <div className="mb-6 overflow-hidden bg-muted">
                    <img src={serviceImages[index]} alt="" className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" loading="lazy" />
                  </div>
                  <div className="border-t border-foreground/25 pt-5">
                    <span className="text-xs text-primary">0{index + 1}</span>
                    <h3 className="mb-4 mt-4 font-display text-2xl font-light leading-snug">{service.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{service.text}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary">{t.discover}<ArrowUpRight className="h-4 w-4" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="demo" className="scroll-mt-24 bg-hero py-20 lg:py-28">
        <div className="container"><TourEmbed /></div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-primary">{t.audiencesLabel}</p>
            <h2 className="font-display text-3xl font-light leading-tight md:text-4xl">{t.audiencesTitle}</h2>
          </Reveal>
          <Reveal delay={0.08}>
            {t.audiences.map((audience, index) => (
              <div key={audience} className="flex items-center gap-6 border-t border-border py-4 last:border-b">
                <span className="text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                <span className="font-display text-lg font-light">{audience}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-secondary/45 py-20 lg:py-28">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.28em] text-primary">{t.processLabel}</p>
            <h2 className="font-display text-4xl font-light md:text-5xl">{t.processTitle}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xl text-lg font-light leading-relaxed text-muted-foreground">{t.processText}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-hero py-24 text-center lg:py-32">
        <Reveal className="container">
          <h2 className="mx-auto max-w-4xl font-display text-4xl font-light leading-tight text-hero-foreground md:text-6xl">{t.cta}</h2>
          <Button asChild size="lg" className="mt-9 rounded-full px-8">
            <Link to="/kontakt">{t.enquiry}<ArrowRight /></Link>
          </Button>
        </Reveal>
      </section>
    </Layout>
  );
};

export default Index;
