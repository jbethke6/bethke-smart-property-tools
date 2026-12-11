import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Reveal } from "@/components/Reveal";
import { TourEmbed } from "@/components/TourEmbed";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

const copy = {
  de: {
    label: "Referenzen & interaktive Demonstrationen",
    title: "Nicht beschreiben. Selbst erleben.",
    intro: "Die Qualität eines virtuellen Rundgangs lässt sich am besten beurteilen, wenn man ihn selbst erkundet. Unsere interaktive Demo zeigt, wie intuitiv sich Räume digital erschließen lassen und wie viel Atmosphäre dabei sichtbar werden kann.",
    detailTitle: "Technologie ist der Anfang. Gestaltung macht den Unterschied.",
    detailText: "Für jedes Projekt entwickeln wir Navigation, Informationspunkte und visuelle Integration passend zum Ort und zur Marke. Die Beispieltour demonstriert die technische Interaktion; die konkrete Ausgestaltung Ihres Rundgangs entsteht individuell.",
    cta: "Eigene Tour anfragen",
  },
  en: {
    label: "Showcase & interactive demonstrations",
    title: "Don't take our word for it. Experience it.",
    intro: "The best way to judge a virtual tour is to explore it yourself. Our interactive demo shows how intuitively spaces can be discovered online and how much atmosphere a digital experience can convey.",
    detailTitle: "Technology is the start. Design makes the difference.",
    detailText: "For every project, we tailor navigation, information points and visual integration to the place and brand. This sample demonstrates the technical interaction; your own tour will be designed individually.",
    cta: "Enquire about your tour",
  },
};

const References = () => {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <Layout>
      <SEO title={{ de: "Referenzen & interaktive Demo", en: "Showcase & interactive demo" }} description={{ de: "Erleben Sie eine interaktive 360°-Beispieltour von smartimmo.solutions und entdecken Sie die Möglichkeiten virtueller Rundgänge.", en: "Explore an interactive 360° sample tour from smartimmo.solutions and discover the possibilities of virtual tours." }} />
      <section className="border-b py-20 lg:py-28">
        <Reveal className="container">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-primary">{t.label}</p>
          <h1 className="max-w-4xl font-display text-4xl font-light leading-tight md:text-6xl">{t.title}</h1>
          <p className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-muted-foreground">{t.intro}</p>
        </Reveal>
      </section>
      <section className="bg-hero py-20 lg:py-28">
        <div className="container"><TourEmbed /></div>
      </section>
      <section className="py-20 lg:py-28">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal><h2 className="font-display text-3xl font-light leading-tight md:text-5xl">{t.detailTitle}</h2></Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg font-light leading-relaxed text-muted-foreground">{t.detailText}</p>
            <Button asChild className="mt-8 rounded-full px-7"><Link to="/kontakt">{t.cta}<ArrowRight /></Link></Button>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

export default References;
