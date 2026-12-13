import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

type ServicePageProps = {
  seoTitle: { de: string; en: string };
  seoDescription: { de: string; en: string };
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  featuresTitle: string;
  features: string[];
  processTitle: string;
  process: { title: string; text: string }[];
  children?: ReactNode;
};

const ui = {
  de: { cta: "Projekt anfragen", individual: "Jedes Projekt wird individuell kalkuliert." },
  en: { cta: "Discuss your project", individual: "Every project is quoted individually." },
};

export function ServicePage(props: ServicePageProps) {
  const { language } = useLanguage();
  const t = ui[language];

  return (
    <Layout>
      <SEO title={props.seoTitle} description={props.seoDescription} />
      <section className="bg-hero text-hero-foreground">
        <div className="container grid min-h-[650px] gap-12 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
          <Reveal>
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.28em] text-primary">{props.eyebrow}</p>
            <h1 className="max-w-xl font-display text-4xl font-light leading-[1.12] md:text-6xl">{props.title}</h1>
            <p className="mt-8 max-w-xl text-lg font-light leading-relaxed text-hero-muted">{props.intro}</p>
            <Button asChild size="lg" className="mt-10 rounded-full px-7">
              <Link to="/kontakt">{t.cta} <ArrowRight /></Link>
            </Button>
          </Reveal>
          <Reveal delay={0.12} className="relative">
            <div className="overflow-hidden">
              <img src={props.image} alt={props.imageAlt} className="aspect-[4/5] h-full max-h-[620px] w-full object-cover lg:aspect-[5/6]" />
            </div>
            <div className="absolute bottom-0 left-0 h-1 w-32 bg-primary" />
          </Reveal>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="container grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <Reveal>
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">01 — {language === "de" ? "Leistungen" : "Services"}</p>
            <h2 className="font-display text-3xl font-light leading-tight md:text-5xl">{props.featuresTitle}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-x-10 sm:grid-cols-2">
              {props.features.map((feature, index) => (
                <div key={feature} className="border-t border-border py-5">
                  <span className="mb-3 block text-xs text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <p className="leading-relaxed text-foreground">{feature}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {props.children}

      <section className="border-y bg-secondary/45 py-20 lg:py-28">
        <div className="container">
          <Reveal className="mb-12 max-w-2xl">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">02 — {language === "de" ? "Zusammenarbeit" : "Collaboration"}</p>
            <h2 className="font-display text-3xl font-light md:text-5xl">{props.processTitle}</h2>
          </Reveal>
          <div className="grid gap-10 md:grid-cols-3">
            {props.process.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.08} className="border-t border-foreground/20 pt-6">
                <span className="text-sm text-primary">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mb-3 mt-6 font-display text-xl font-medium">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 text-center lg:py-28">
        <Reveal className="container">
          <p className="mb-5 text-sm text-muted-foreground">{t.individual}</p>
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-light leading-tight md:text-5xl">
            {language === "de" ? "Lassen Sie uns Ihren Ort digital außergewöhnlich machen." : "Let's make your place exceptional online."}
          </h2>
          <Button asChild size="lg" className="mt-8 rounded-full px-8">
            <Link to="/kontakt">{t.cta} <ArrowRight /></Link>
          </Button>
        </Reveal>
      </section>
    </Layout>
  );
}
