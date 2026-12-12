import { Layout } from "@/components/Layout";
import { SEO } from "@/components/SEO";

const Impressum = () => (
  <Layout>
    <SEO title={{ de: "Impressum", en: "Legal notice" }} description={{ de: "Impressum und rechtliche Informationen von SmartImmo Solutions.", en: "Legal notice and information for SmartImmo Solutions." }} />
    <article className="container max-w-3xl py-20 lg:py-24">
      <h1 className="font-display text-4xl font-light">Impressum</h1>
      <div className="mt-10 space-y-8 text-muted-foreground">
        <section><h2 className="mb-2 text-lg font-semibold text-foreground">Angaben zum Angebot</h2><p>SmartImmo Solutions<br />Digitale 3D-/360°-Rundgänge, Premium-Websites und Google-Unternehmensprofile</p></section>
        <section><h2 className="mb-2 text-lg font-semibold text-foreground">Kontakt</h2><p>E-Mail: <a href="mailto:info@smartimmo.solutions" className="text-primary hover:underline">info@smartimmo.solutions</a><br />Website: smartimmo.solutions</p><p className="mt-2 text-sm">Wir sind ein kleines, mobiles Team ohne öffentlich zugängliches Büro. Persönliche Vor-Ort-Termine erfolgen nach Vereinbarung.</p></section>
        <section><h2 className="mb-2 text-lg font-semibold text-foreground">Verantwortlich für den Inhalt</h2><p>SmartImmo Solutions</p></section>
        <section><h2 className="mb-2 text-lg font-semibold text-foreground">Haftung für Inhalte</h2><p className="leading-relaxed">Wir erstellen die Inhalte dieser Website mit größter Sorgfalt. Eine Gewähr für Richtigkeit, Vollständigkeit und Aktualität kann dennoch nicht übernommen werden. Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.</p></section>
        <section><h2 className="mb-2 text-lg font-semibold text-foreground">Haftung für Links</h2><p className="leading-relaxed">Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Für diese fremden Inhalte ist stets der jeweilige Anbieter oder Betreiber verantwortlich. Zum Zeitpunkt der Verlinkung waren keine rechtswidrigen Inhalte erkennbar.</p></section>
        <section><h2 className="mb-2 text-lg font-semibold text-foreground">Urheberrecht</h2><p className="leading-relaxed">Die durch uns erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen unserer vorherigen schriftlichen Zustimmung.</p></section>
      </div>
    </article>
  </Layout>
);

export default Impressum;
