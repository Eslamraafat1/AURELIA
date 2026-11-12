import type { Metadata, Viewport } from "next";
import { Amiri, IBM_Plex_Mono, IBM_Plex_Sans_Arabic, Instrument_Serif, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { BackToTop, ScrollProgress, Toaster } from "@/components/layout/Chrome";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Providers } from "@/components/layout/Providers";
import { SearchOverlay } from "@/components/layout/SearchOverlay";
import { THEME_COOKIE, dirOf } from "@/i18n/config";
import { SITE_NAME, SITE_URL, getLocale, getTheme } from "@/i18n/server";
import "./globals.css";

const instrument = Instrument_Serif({ subsets: ["latin", "latin-ext"], weight: "400", style: ["normal", "italic"], variable: "--font-instrument", display: "swap" });
const manrope = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-manrope", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono", display: "swap" });
const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["300", "400", "500", "600"], variable: "--font-plex-arabic", display: "swap", preload: false });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-amiri", display: "swap", preload: false });

const DESCRIPTION = {
  en: "AURELIA® is an immersive travel platform: discover extraordinary destinations, design your journey day by day, and explore curated stays and experiences. A portfolio demonstration.",
  ar: "AURELIA® منصة سفر غامرة: اكتشف وجهات استثنائية، وصمّم رحلتك يومًا بيوم، واستكشف إقامات وتجارب مختارة بعناية. عرض تجريبي ضمن معرض أعمال.",
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${SITE_NAME} — ${locale === "ar" ? "فنّ الذهاب إلى ما هو أبعد" : "The Art of Going Beyond"}`, template: `%s — ${SITE_NAME}` },
    description: DESCRIPTION[locale],
    applicationName: "AURELIA",
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: SITE_NAME,
      description: DESCRIPTION[locale],
      locale: locale === "ar" ? "ar_EG" : "en_GB",
      images: [{ url: "/images/home/hero.webp", width: 1920, height: 1080, alt: SITE_NAME }],
    },
    twitter: { card: "summary_large_image", title: SITE_NAME, description: DESCRIPTION[locale] },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f1e8" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1916" },
  ],
  width: "device-width",
  initialScale: 1,
};

/** Sets the theme before first paint: saved choice first, then the system preference. */
const themeScript = `(function(){try{var m=document.cookie.match(/(?:^|; )${THEME_COOKIE}=(light|dark)/);var t=m?m[1]:(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t;}catch(e){}})();`;

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "AURELIA",
  description: DESCRIPTION.en,
  url: SITE_URL,
  inLanguage: ["en", "ar"],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [locale, theme] = await Promise.all([getLocale(), getTheme()]);
  return (
    <html
      lang={locale}
      dir={dirOf(locale)}
      data-theme={theme ?? "light"}
      suppressHydrationWarning
      className={`${instrument.variable} ${manrope.variable} ${plexMono.variable} ${plexArabic.variable} ${amiri.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
      </head>
      <body>
        <Providers locale={locale}>
          <ScrollProgress />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <SearchOverlay />
          <BackToTop />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
