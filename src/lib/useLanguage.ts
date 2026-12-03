import { useState, useEffect } from "react";
import type { Language } from "./translations";

const STORAGE_KEY = "bk-language";
const SUPPORTED: Language[] = ["hu", "en", "de"];

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>("hu");
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    // Load from localStorage on mount
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
      if (saved && SUPPORTED.includes(saved)) {
        setLanguageState(saved);
      }
    } catch {
      // localStorage not available (e.g. privacy mode) – stay on Hungarian
    }
    setIsHydrated(true);
  }, []);

  // Keep <html lang> in sync and reveal the page once the right language is rendered
  useEffect(() => {
    if (!isHydrated) return;
    document.documentElement.lang = language;
    document.documentElement.classList.remove("lang-pending");
  }, [language, isHydrated]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  };

  return { language, setLanguage, isHydrated };
}
