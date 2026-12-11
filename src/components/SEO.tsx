import { useEffect } from "react";
import { useLanguage } from "@/lib/i18n";

type SEOProps = {
  title: { de: string; en: string };
  description: { de: string; en: string };
};

function setMeta(selector: string, attribute: string, value: string) {
  const element = document.querySelector<HTMLMetaElement>(selector);
  element?.setAttribute(attribute, value);
}

export function SEO({ title, description }: SEOProps) {
  const { language } = useLanguage();

  useEffect(() => {
    document.title = `smartimmo.solutions | ${title[language]}`;
    setMeta('meta[name="description"]', "content", description[language]);
    setMeta('meta[property="og:title"]', "content", `smartimmo.solutions | ${title[language]}`);
    setMeta('meta[property="og:description"]', "content", description[language]);
  }, [language, title, description]);

  return null;
}
