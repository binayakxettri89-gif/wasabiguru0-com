import { en } from "@/translations/en";
import { ne } from "@/translations/ne";
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

export type Lang = "en" | "ne";

type Translations = typeof en;

interface LanguageContextValue {
  lang: Lang;
  toggleLang: () => void;
  t: (key: keyof Translations) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const translations: Record<Lang, Translations> = { en, ne };

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  function toggleLang() {
    setLang((prev) => (prev === "en" ? "ne" : "en"));
  }

  function t(key: keyof Translations): string {
    return translations[lang][key] ?? translations.en[key] ?? key;
  }

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
