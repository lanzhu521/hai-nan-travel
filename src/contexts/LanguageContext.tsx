import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import zh from "@/i18n/zh";
import ru from "@/i18n/ru";

export type Lang = "zh" | "ru";
type Translation = typeof zh;

interface LanguageContextValue {
  lang: Lang;
  t: Translation;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const translations: Record<Lang, Translation> = { zh, ru };

function getInitialLang(): Lang {
  const saved = localStorage.getItem("lang") as Lang | null;
  if (saved === "zh" || saved === "ru") return saved;
  const url = new URL(window.location.href);
  const param = url.searchParams.get("lang");
  if (param === "zh" || param === "ru") return param;
  return "zh";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  useEffect(() => {
    localStorage.setItem("lang", lang);
    document.documentElement.lang = lang === "zh" ? "zh" : "ru";
    const url = new URL(window.location.href);
    url.searchParams.set("lang", lang);
    window.history.replaceState({}, "", url.toString());
  }, [lang]);

  const setLang = (next: Lang) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === "zh" ? "ru" : "zh"));

  return (
    <LanguageContext.Provider value={{ lang, t: translations[lang], setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
