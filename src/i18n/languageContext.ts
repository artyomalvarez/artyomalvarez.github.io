import { createContext, useContext } from "react";

export type Language = "es" | "en";

export const languageStorageKey = "lang";

export function getStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(languageStorageKey);
    return stored === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}

export interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
