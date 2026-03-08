"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Locale } from "./i18n";
import { defaultLocale, localeStorageKey } from "./i18n";
import { zh } from "./translations/zh";
import { en } from "./translations/en";

const translations = { zh, en };

type Translations = typeof zh;

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: keyof Translations) => Record<string, string>;
} | null>(null);

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(localeStorageKey) as Locale | null;
    if (stored === "zh" || stored === "en") setLocaleState(stored);
    setMounted(true);
  }, []);

  const setLocale = (l: Locale) => {
    setLocaleState(l);
    if (mounted) localStorage.setItem(localeStorageKey, l);
  };

  const t = (section: keyof Translations) => {
    const sectionObj = translations[locale][section];
    if (typeof sectionObj !== "object") return {};
    return sectionObj as Record<string, string>;
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}

export function useT() {
  const { t, locale } = useLocale();
  const tr = (section: keyof Translations, key: string) => {
    const s = t(section) as Record<string, string>;
    return s[key] ?? key;
  };
  const showCn = locale === "zh";
  return { t: tr, locale, showCn };
}
