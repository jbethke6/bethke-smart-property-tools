import { ArrowUpRight, Mail, Users } from "lucide-react";
import { Layout } from "@/components/Layout";
import { ContactForm } from "@/components/ContactForm";
import { SEO } from "@/components/SEO";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/lib/i18n";

const copy = {
  de: {
    label: "Kontakt & Projektanfrage",
    title: "Erzählen Sie uns, was Ihren Ort besonders macht.",
    intro: "Je mehr wir über Ihr Objekt, Ihre Zielgruppe und Ihre Vorstellungen wissen, desto gezielter können wir Ihr Projekt einordnen. Wir melden uns persönlich mit den nächsten Schritten und einer individuellen Einschätzung.",
    formLabel: "Ihre Projektanfrage",
    direct: "Direkter Kontakt",
    location: "Deutschland & Österreich",
    expectation: "Was Sie erwarten können",
    points: ["Persönliche Rückmeldung statt automatisierter Angebotsstrecke", "Individuelle Empfehlung passend zu Ort und Zielsetzung", "Transparente Projektumfänge ohne öffentliche Standardpakete"],
  },
  en: {
    label: "Contact & project enquiry",
    title: "Tell us what makes your place special.",
    intro: "The more we know about your property, audience and ambitions, the better we can assess your project. We will reply personally with next steps and an individual assessment.",
    formLabel: "Your project enquiry",
    direct: "Direct contact",
    location: "Germany & Austria",
    expectation: "What to expect",
    points: ["A personal reply, not an automated quote", "A tailored recommendation for your place and goals", "Transparent project scopes without generic public packages"],
  },
};

const Kontakt = () => {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <Layout>
      <SEO title={{ de: "Projektanfrage & Kontakt", en: "Project enquiry & contact" }} description={{ de: "Fragen Sie Ihr individuelles Projekt für einen virtuellen Rundgang, eine Premium-Website oder Ihr Google-Unternehmensprofil an.", en: "Enquire about your bespoke virtual tour, premium website or Google Business Profile project." }} />
      <section className="border-b py-20 lg:py-28">
        <Reveal className="container">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-primary">{t.label}</p>
          <h1 className="max-w-4xl font-display text-4xl font-light leading-tight md:text-6xl">{t.title}</h1>
          <p className="mt-7 max-w-2xl text-lg font-light leading-relaxed text-muted-foreground">{t.intro}</p>
        </Reveal>
      </section>
      <section className="py-20 lg:py-28">
        <div className="container grid gap-16 lg:grid-cols-[1.5fr_0.7fr]">
          <Reveal>
            <h2 className="mb-8 font-display text-2xl font-light">{t.formLabel}</h2>
            <ContactForm />
          </Reveal>
          <Reveal delay={0.12}>
            <aside className="space-y-10 lg:sticky lg:top-36">
              <div className="border-t border-foreground/25 pt-6">
                <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em]">{t.direct}</h2>
                <a href="mailto:info@smartimmo.solutions" className="group flex items-start gap-3 text-sm leading-relaxed hover:text-primary">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>info@smartimmo.solutions<ArrowUpRight className="ml-1 inline h-3 w-3" /></span>
                </a>
                <div className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"><Users className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>{language === "de" ? "Kleines, mobiles Team – wir kommen zu Ihnen." : "A small, mobile team – we come to you."}<br />{t.location}</span></div>
              </div>
              <div className="border-t border-foreground/25 pt-6">
                <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em]">{t.expectation}</h2>
                <ol className="space-y-5">
                  {t.points.map((point, index) => <li key={point} className="flex gap-4 text-sm leading-relaxed text-muted-foreground"><span className="text-primary">0{index + 1}</span>{point}</li>)}
                </ol>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>
    </Layout>
  );
};

export default Kontakt;
