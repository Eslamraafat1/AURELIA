"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { formatDate, formatDateRange, formatNumber, type DateStyle } from "@/lib/dates";
import { formatMoney } from "@/lib/pricing";
import type { L, Locale } from "@/lib/types";
import { useStore } from "@/store";
import { LOCALE_COOKIE, dirOf, type Bundle } from "./config";
import { common, type CommonMessages } from "./messages/common";

interface I18nValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  rtl: boolean;
  setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ initialLocale, children }: { initialLocale: Locale; children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const router = useRouter();

  const setLocale = useCallback(
    (next: Locale) => {
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
      document.documentElement.lang = next;
      document.documentElement.dir = dirOf(next);
      setLocaleState(next);
      // Re-render server components (metadata, <html lang>) with the new cookie.
      router.refresh();
    },
    [router],
  );

  const value = useMemo<I18nValue>(() => ({ locale, dir: dirOf(locale), rtl: locale === "ar", setLocale }), [locale, setLocale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export interface I18n extends I18nValue {
  /** Shared vocabulary (navigation, actions, units, enum labels). */
  c: CommonMessages;
  /** Pick the current language from a localised data string. */
  tx: (text: L) => string;
  /** Format a USD amount in the visitor's chosen currency. */
  money: (usd: number) => string;
  date: (iso: string, style?: DateStyle) => string;
  dateRange: (start: string, end: string) => string;
  num: (value: number, options?: Intl.NumberFormatOptions) => string;
}

export function useI18n(): I18n {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside <I18nProvider>");
  const currency = useStore((s) => s.currency);
  const { locale } = ctx;

  return useMemo<I18n>(
    () => ({
      ...ctx,
      c: common[locale],
      tx: (text) => text[locale],
      money: (usd) => formatMoney(usd, currency, locale),
      date: (iso, style) => formatDate(iso, locale, style),
      dateRange: (start, end) => formatDateRange(start, end, locale),
      num: (value, options) => formatNumber(value, locale, options),
    }),
    [ctx, locale, currency],
  );
}

/** Typed route-level copy: `const m = useMessages(homeMessages)`. */
export function useMessages<T>(bundle: Bundle<T>): T {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useMessages must be used inside <I18nProvider>");
  return bundle[ctx.locale];
}

export type { Bundle } from "./config";
export { arPlural, enPlural } from "./config";
