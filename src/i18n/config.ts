import type { Locale } from "@/lib/types";

export const LOCALES: Locale[] = ["en", "ar"];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "aurelia-locale";
export const THEME_COOKIE = "aurelia-theme";

export type Theme = "light" | "dark";

export const dirOf = (locale: Locale): "ltr" | "rtl" => (locale === "ar" ? "rtl" : "ltr");

export const isLocale = (value: unknown): value is Locale => value === "en" || value === "ar";

/** A message bundle: the Arabic side must have exactly the same shape as the English side. */
export type Bundle<T> = { en: T; ar: T };

/** English plural: plural(3, "night", "nights") → "3 nights". */
export function enPlural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}

/**
 * Arabic plural with the four practical forms.
 * arPlural(n, { one: "ليلة واحدة", two: "ليلتان", few: "ليالٍ", many: "ليلة" })
 * → 1: "ليلة واحدة" · 2: "ليلتان" · 3–10: "5 ليالٍ" · 11+: "12 ليلة"
 */
export function arPlural(n: number, forms: { zero?: string; one: string; two: string; few: string; many: string }): string {
  if (n === 0 && forms.zero) return forms.zero;
  if (n === 1) return forms.one;
  if (n === 2) return forms.two;
  const mod = n % 100;
  if (mod >= 3 && mod <= 10) return `${n} ${forms.few}`;
  return `${n} ${forms.many}`;
}
