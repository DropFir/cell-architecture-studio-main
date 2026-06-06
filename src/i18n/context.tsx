import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Locale } from "./types";
import { t as translate } from "./types";
import { categoryLabels, ui } from "./ui";

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: keyof typeof ui, vars?: Record<string, string>) => string;
  categoryLabel: (id: keyof typeof categoryLabels) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = "cell-studio-locale";

function detectLocale(): Locale {
  if (typeof window === "undefined") {
    return "zh";
  }
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "en" || stored === "zh") {
    return stored;
  }
  return window.navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next === "zh" ? "zh-CN" : "en";
  };

  const value = useMemo<I18nContextValue>(
    () => ({
      locale,
      setLocale,
      t(key, vars) {
        const entry = ui[key];
        let text = translate(entry as { en: string; zh: string }, locale);
        if (vars) {
          for (const [name, replacement] of Object.entries(vars)) {
            text = text.replaceAll(`{${name}}`, replacement);
          }
        }
        return text;
      },
      categoryLabel(id) {
        return translate(categoryLabels[id], locale);
      },
    }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}
