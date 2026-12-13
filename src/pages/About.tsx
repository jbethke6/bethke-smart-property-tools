import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";
import aboutAssetSrc from "@/assets/interior-about.jpg";
const aboutAsset = { url: aboutAssetSrc };

const copy = {
  de: {
    label: "Über uns",
    title: "Wir gestalten den digitalen ersten Eindruck besonderer Orte.",
    intro: "Wir sind ein kleines, mobiles Team und verbinden gestalterischen Anspruch mit technischer Präzision. Wir kommen für Aufnahmen und persönliche Termine zu Ihnen und arbeiten für Hotels, Ferienunterkünfte, Immobilienunternehmen, Restaurants und alle, deren Räumlichkeiten mehr verdienen als eine austauschbare Online-Präsentation.",
    imageAlt: "Hochwertig gestalteter Innenraum",
    region: "Unser anfänglicher Fokus liegt auf Deutschland und Österreich. Unsere Marke, Arbeitsweise und digitalen Lösungen sind dabei bewusst international angelegt.",
    principlesLabel: "Woran wir uns messen lassen",
    principles: [
      { title: "Qualität vor Masse", text: "Wir setzen nicht auf standardisierte Stückzahl, sondern auf sorgfältig geplante Projekte und eine Umsetzung, die dem tatsächlichen Anspruch des Ortes gerecht wird." },
      { title: "Gestaltung mit Zweck", text: "Jede Interaktion, jede Information und jedes visuelle Element soll Orientierung geben, Atmosphäre vermitteln oder den nächsten Schritt erleichtern." },
      { title: "Partnerschaft auf Augenhöhe", text: "Wir hören zu, kommunizieren klar und bleiben persönlich ansprechbar – von der ersten Idee bis nach der Veröffentlichung." },
    ],
    cta: "Lassen Sie uns über Ihr Projekt sprechen.",
    button: "Projekt anfragen",
  },
  en: {
    label: "About us",
    title: "We shape the digital first impression of remarkable places.",
    intro: "We are a small, mobile team combining design ambition with technical precision. We come to you for recordings and personal appointments, working with hotels, holiday accommodation, property companies, restaurants and everyone whose spaces deserve more than a generic online presence.",
    imageAlt: "Beautifully designed interior",
    region: "Our initial focus is on Germany and Austria. Our brand, working methods and digital solutions are deliberately designed to work internationally.",
    principlesLabel: "What we hold ourselves to",
    principles: [
      { title: "Quality over quantity", text: "We focus on carefully planned projects rather than standardised volume, with delivery that lives up to the actual quality of each place." },
      { title: "Design with purpose", text: "Every interaction, piece of information and visual element should guide, convey atmosphere or make the next step easier." },
      { title: "A partnership of equals", text: "We listen, communicate clearly and remain personally available – from the first idea through to launch and beyond." },
    ],
    cta: "Let's talk about your project.",
    button: "Discuss your project",
  },
};

const About = () => {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <Layout>
      <SEO title={{ de: "Über uns", en: "About us" }} description={{ de: "SmartImmo Solutions gestaltet hochwertige digitale Erlebnisse für außergewöhnliche Orte in Deutschland, Österreich und international.", en: "SmartImmo Solutions creates premium digital experiences for exceptional places in Germany, Austria and beyond." }} />
      <section className="grid lg:min-h-[700px] lg:grid-cols-2">
        <Reveal className="flex items-center px-6 py-20 lg:px-[max(3rem,calc((100vw-1360px)/2+1.5rem))] lg:py-28">
          <div>
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-primary">{t.label}</p>
            <h1 className="font-display text-4xl font-light leading-[1.15] md:text-6xl">{t.title}</h1>
            <p className="mt-8 max-w-xl text-lg font-light leading-relaxed text-muted-foreground">{t.intro}</p>
          </div>
        </Reveal>
        <div className="min-h-[420px] lg:min-h-full">
          <img src={aboutAsset.url} alt={t.imageAlt} className="h-full w-full object-cover" />
        </div>
      </section>
      <section className="border-y bg-secondary/35 py-16">
        <Reveal className="container"><p className="max-w-4xl font-display text-2xl font-light leading-relaxed md:text-3xl">{t.region}</p></Reveal>
      </section>
      <section className="py-20 lg:py-28">
        <div className="container">
          <Reveal><p className="mb-12 text-xs font-medium uppercase tracking-[0.28em] text-primary">{t.principlesLabel}</p></Reveal>
          <div className="grid gap-10 md:grid-cols-3">
            {t.principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.08} className="border-t border-foreground/25 pt-6">
                <span className="text-xs text-primary">0{index + 1}</span>
                <h2 className="mb-4 mt-8 font-display text-2xl font-light">{principle.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{principle.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-hero py-24 text-center">
        <Reveal className="container">
          <h2 className="font-display text-3xl font-light text-hero-foreground md:text-5xl">{t.cta}</h2>
          <Button asChild size="lg" className="mt-8 rounded-full px-8"><Link to="/kontakt">{t.button}<ArrowRight /></Link></Button>
        </Reveal>
      </section>
    </Layout>
  );
};

export default About;
