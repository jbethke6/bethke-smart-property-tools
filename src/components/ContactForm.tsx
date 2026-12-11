import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { useLanguage } from "@/lib/i18n";

const copy = {
  de: {
    name: "Name *", company: "Unternehmen *", email: "E-Mail *", phone: "Telefonnummer", location: "Standort des Objekts *", website: "Vorhandene Website", services: "Gewünschte Dienstleistungen *", message: "Projektbeschreibung *",
    namePlaceholder: "Ihr Name", companyPlaceholder: "Unternehmen oder Marke", emailPlaceholder: "ihre@email.de", phonePlaceholder: "Optional", locationPlaceholder: "Ort, Region oder Adresse", websitePlaceholder: "https://", messagePlaceholder: "Erzählen Sie uns von Ihrem Ort, Ihren Zielen und dem gewünschten Umfang …",
    options: ["Virtueller 3D-/360°-Rundgang", "Premium-Website", "Google-Unternehmensprofil"],
    privacy: "Ich habe die Datenschutzerklärung gelesen und stimme der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage zu. *",
    submit: "Projektanfrage senden", sending: "Wird gesendet …", successTitle: "Vielen Dank für Ihre Projektanfrage.", successText: "Wir haben Ihre Angaben erhalten und melden uns persönlich bei Ihnen zurück.", toastTitle: "Projektanfrage gesendet", toastText: "Vielen Dank. Wir melden uns zeitnah bei Ihnen.", errorTitle: "Nachricht konnte nicht gesendet werden", errorText: "Bitte versuchen Sie es erneut oder schreiben Sie an info@smartimmo.solutions.", serviceError: "Bitte wählen Sie mindestens eine Dienstleistung aus.",
  },
  en: {
    name: "Name *", company: "Company *", email: "Email *", phone: "Phone number", location: "Property or venue location *", website: "Existing website", services: "Services required *", message: "Project description *",
    namePlaceholder: "Your name", companyPlaceholder: "Company or brand", emailPlaceholder: "you@company.com", phonePlaceholder: "Optional", locationPlaceholder: "City, region or address", websitePlaceholder: "https://", messagePlaceholder: "Tell us about your place, your goals and the scope you have in mind …",
    options: ["Virtual 3D/360° tour", "Premium website", "Google Business Profile"],
    privacy: "I have read the privacy policy and consent to my details being processed to handle my enquiry. *",
    submit: "Send project enquiry", sending: "Sending …", successTitle: "Thank you for your project enquiry.", successText: "We have received your details and will get back to you personally.", toastTitle: "Project enquiry sent", toastText: "Thank you. We will be in touch shortly.", errorTitle: "Your message could not be sent", errorText: "Please try again or email info@smartimmo.solutions.", serviceError: "Please select at least one service.",
  },
};

export function ContactForm() {
  const { language } = useLanguage();
  const t = copy[language];
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selectedServices.length === 0) {
      toast({ title: t.serviceError, variant: "destructive" });
      return;
    }
    setLoading(true);
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.delete("services");
    selectedServices.forEach((service) => formData.append("Gewünschte Leistungen", service));
    formData.append("Sprache", language === "de" ? "Deutsch" : "Englisch");
    formData.append("_subject", `Neue Projektanfrage von ${formData.get("name")}`);
    formData.append("_template", "table");
    formData.append("_captcha", "false");

    try {
      const response = await fetch("https://formsubmit.co/ajax/bethke.ftr@gmail.com", { method: "POST", body: formData });
      if (!response.ok) throw new Error("Request failed");
      setSubmitted(true);
      toast({ title: t.toastTitle, description: t.toastText });
    } catch {
      toast({ title: t.errorTitle, description: t.errorText, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="border-y border-primary py-12" role="status">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-primary">SmartImmo Solutions</p>
        <h2 className="mb-4 font-display text-3xl font-light">{t.successTitle}</h2>
        <p className="max-w-lg leading-relaxed text-muted-foreground">{t.successText}</p>
      </div>
    );
  }

  const fieldClass = "mb-2 block text-sm font-medium";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="name" className={fieldClass}>{t.name}</label><Input id="name" required placeholder={t.namePlaceholder} name="name" autoComplete="name" /></div>
        <div><label htmlFor="company" className={fieldClass}>{t.company}</label><Input id="company" required placeholder={t.companyPlaceholder} name="company" autoComplete="organization" /></div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="email" className={fieldClass}>{t.email}</label><Input id="email" required type="email" placeholder={t.emailPlaceholder} name="email" autoComplete="email" /></div>
        <div><label htmlFor="phone" className={fieldClass}>{t.phone}</label><Input id="phone" type="tel" placeholder={t.phonePlaceholder} name="phone" autoComplete="tel" /></div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div><label htmlFor="location" className={fieldClass}>{t.location}</label><Input id="location" required placeholder={t.locationPlaceholder} name="location" /></div>
        <div><label htmlFor="website" className={fieldClass}>{t.website}</label><Input id="website" type="url" placeholder={t.websitePlaceholder} name="website" /></div>
      </div>
      <fieldset>
        <legend className={fieldClass}>{t.services}</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {t.options.map((service) => (
            <label key={service} className="flex cursor-pointer items-start gap-3 border p-4 text-sm leading-snug transition-colors hover:border-primary">
              <input
                type="checkbox"
                name="services"
                value={service}
                className="mt-0.5 h-4 w-4 shrink-0 accent-primary"
                checked={selectedServices.includes(service)}
                onChange={(event) => setSelectedServices((current) => event.target.checked ? [...current, service] : current.filter((item) => item !== service))}
              />
              {service}
            </label>
          ))}
        </div>
      </fieldset>
      <div><label htmlFor="message" className={fieldClass}>{t.message}</label><Textarea id="message" required rows={6} placeholder={t.messagePlaceholder} name="message" /></div>
      <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
      <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted-foreground">
        <input type="checkbox" required name="Datenschutz" value="Zugestimmt" className="mt-0.5 h-4 w-4 shrink-0 accent-primary" />
        <span>{t.privacy.split(language === "de" ? "Datenschutzerklärung" : "privacy policy")[0]}<Link to="/datenschutz" className="text-primary underline underline-offset-4">{language === "de" ? "Datenschutzerklärung" : "privacy policy"}</Link>{t.privacy.split(language === "de" ? "Datenschutzerklärung" : "privacy policy")[1]}</span>
      </label>
      <Button type="submit" size="lg" className="rounded-full px-7" disabled={loading}>
        {loading ? t.sending : t.submit}<ArrowRight />
      </Button>
    </form>
  );
}
