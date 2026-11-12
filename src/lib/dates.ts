import type { Locale } from "./types";

/**
 * Dates are stored as plain ISO calendar strings (yyyy-mm-dd) and treated as local calendar days,
 * so nothing shifts when the user's timezone differs from UTC.
 */

export const INTL_LOCALE: Record<Locale, string> = {
  en: "en-GB",
  // Arabic month and weekday names with Western digits, per the brand style.
  ar: "ar-EG-u-nu-latn",
};

export function parseISO(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d, 12, 0, 0, 0);
}

export function toISO(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayISO(): string {
  return toISO(new Date());
}

export function addDays(iso: string, days: number): string {
  const date = parseISO(iso);
  date.setDate(date.getDate() + days);
  return toISO(date);
}

/** Whole days from a to b (positive when b is later). */
export function diffDays(a: string, b: string): number {
  return Math.round((parseISO(b).getTime() - parseISO(a).getTime()) / 86_400_000);
}

export function isBefore(a: string, b: string): boolean {
  return a < b;
}

/** Nights between two dates, or 0 when the range is incomplete/invalid. */
export function nightsBetween(start: string | null | undefined, end: string | null | undefined): number {
  if (!start || !end) return 0;
  return Math.max(0, diffDays(start, end));
}

export type DateStyle = "short" | "medium" | "long" | "weekday";

const STYLES: Record<DateStyle, Intl.DateTimeFormatOptions> = {
  short: { day: "numeric", month: "short" },
  medium: { day: "numeric", month: "short", year: "numeric" },
  long: { day: "numeric", month: "long", year: "numeric" },
  weekday: { weekday: "short", day: "numeric", month: "short" },
};

export function formatDate(iso: string, locale: Locale, style: DateStyle = "medium"): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], STYLES[style]).format(parseISO(iso));
}

/** "12 – 19 Jun 2027" / "28 Jun – 4 Jul 2027", localised. */
export function formatDateRange(start: string, end: string, locale: Locale): string {
  const fmt = new Intl.DateTimeFormat(INTL_LOCALE[locale], STYLES.medium);
  try {
    return fmt.formatRange(parseISO(start), parseISO(end));
  } catch {
    return `${fmt.format(parseISO(start))} – ${fmt.format(parseISO(end))}`;
  }
}

export function monthName(month: number, locale: Locale, width: "long" | "short" | "narrow" = "short"): string {
  return new Intl.DateTimeFormat(INTL_LOCALE[locale], { month: width }).format(new Date(2026, month - 1, 15));
}

export function weekdayNames(locale: Locale, weekStartsOn: number): string[] {
  const fmt = new Intl.DateTimeFormat(INTL_LOCALE[locale], { weekday: "short" });
  // 4 Jan 2026 is a Sunday.
  return Array.from({ length: 7 }, (_, i) => fmt.format(new Date(2026, 0, 4 + ((i + weekStartsOn) % 7))));
}

/** Week starts Monday in English, Saturday in Arabic (Egypt and most of the Gulf). */
export function weekStart(locale: Locale): number {
  return locale === "ar" ? 6 : 1;
}

export function formatNumber(value: number, locale: Locale, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(INTL_LOCALE[locale], options).format(value);
}
