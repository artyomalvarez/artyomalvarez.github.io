import { useEffect, useState, type ReactNode } from "react";
import {
  getStoredLanguage,
  LanguageContext,
  languageStorageKey,
  type Language,
} from "./languageContext";
import { translations } from "./translations";

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [lang, setLang] = useState<Language>(getStoredLanguage);

  useEffect(() => {
    const meta = translations[lang].meta;
    document.documentElement.lang = lang;
    document.title = meta.title;

    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute("content", meta.description);
    }

    try {
      window.localStorage.setItem(languageStorageKey, lang);
    } catch {
      // Ignore storage write errors (e.g. private browsing)
    }
  }, [lang]);

  const toggleLang = () => setLang((current) => (current === "es" ? "en" : "es"));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};
