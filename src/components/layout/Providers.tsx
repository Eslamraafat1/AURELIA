"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { I18nProvider } from "@/i18n";
import type { Locale } from "@/lib/types";
import { StoreHydrator } from "@/store/ui";

export function Providers({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <I18nProvider initialLocale={locale}>
      {/* reducedMotion="user": transforms are skipped for visitors who ask for less motion. */}
      <MotionConfig reducedMotion="user">
        <StoreHydrator />
        {children}
      </MotionConfig>
    </I18nProvider>
  );
}
