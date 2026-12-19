"use client";

import { createContext, useContext, useMemo } from "react";
import { dictionaries, type Dictionary, type Locale } from "@/lib/i18n";
import { localePath } from "@/lib/routes";

type Ctx = {
  locale: Locale;
  t: Dictionary;
  /** The address of a page in the current language. */
  to: (path: string) => string;
};

const LocaleContext = createContext<Ctx | null>(null);

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const value = useMemo<Ctx>(() => ({ locale, t: dictionaries[locale], to: (path) => localePath(locale, path) }), [locale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Ctx {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used inside <LocaleProvider />");
  return ctx;
}
