import { cookies } from "next/headers";
import type { Metadata } from "next";
import type { L, Locale } from "@/lib/types";
import { DEFAULT_LOCALE, LOCALE_COOKIE, THEME_COOKIE, isLocale, type Theme } from "./config";

/** Locale chosen by the visitor (cookie), for server components and metadata. */
export async function getLocale(): Promise<Locale> {
  const value = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export async function getTheme(): Promise<Theme | null> {
  const value = (await cookies()).get(THEME_COOKIE)?.value;
  return value === "light" || value === "dark" ? value : null;
}

export const SITE_NAME = "AURELIA®";
/** Explicit override, else the Vercel production domain, else localhost for development. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

/**
 * Localised metadata for a route.
 *   export const generateMetadata = () => pageMetadata({ title: {en, ar}, description: {en, ar}, path: "/explore" })
 */
export async function pageMetadata(input: { title: L; description: L; path: string; image?: string }): Promise<Metadata> {
  const locale = await getLocale();
  const title = input.title[locale];
  const description = input.description[locale];
  const image = input.image ?? "/images/home/hero.webp";
  return {
    title,
    description,
    alternates: { canonical: input.path },
    openGraph: {
      title: `${title} — ${SITE_NAME}`,
      description,
      url: input.path,
      siteName: SITE_NAME,
      locale: locale === "ar" ? "ar_EG" : "en_GB",
      type: "website",
      images: [{ url: image, width: 1920, height: 1080, alt: title }],
    },
    twitter: { card: "summary_large_image", title: `${title} — ${SITE_NAME}`, description, images: [image] },
  };
}
