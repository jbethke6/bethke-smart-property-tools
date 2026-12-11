import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n";

const NotFound = () => {
  const { language } = useLanguage();
  return (
    <Layout>
      <section className="container flex min-h-[60vh] flex-col items-start justify-center py-20">
        <p className="mb-5 text-xs uppercase tracking-[0.28em] text-primary">404</p>
        <h1 className="font-display text-4xl font-light md:text-6xl">{language === "de" ? "Diese Seite ist nicht erreichbar." : "This page could not be found."}</h1>
        <p className="mt-6 max-w-xl text-muted-foreground">{language === "de" ? "Der aufgerufene Inhalt ist nicht mehr Teil unseres öffentlichen Angebots oder die Adresse ist nicht korrekt." : "This content is no longer part of our public offering or the address is incorrect."}</p>
        <Button asChild className="mt-8 rounded-full"><Link to="/"><ArrowLeft />{language === "de" ? "Zur Startseite" : "Back to homepage"}</Link></Button>
      </section>
    </Layout>
  );
};

export default NotFound;
