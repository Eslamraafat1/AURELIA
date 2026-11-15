"use client";

import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { useI18n } from "@/i18n";
import { formatCoords } from "@/lib/utils";

/** Shared "off the map" screen: used by not-found.tsx and by detail pages for unknown local ids. */
export function NotFoundView({ title, body, action }: { title?: string; body?: string; /** Optional extra action rendered before the default links. */ action?: ReactNode }) {
  const { c } = useI18n();
  return (
    <section className="container-x flex min-h-[86dvh] flex-col justify-center pb-24 pt-[calc(var(--header-h)+4rem)]">
      <p className="eyebrow text-accent-text">{c.notFound.eyebrow}</p>
      <h1 className="display mt-6 max-w-5xl text-d2">{title ?? c.notFound.title}</h1>
      <p className="mt-6 max-w-xl text-lead text-muted">{body ?? c.notFound.body}</p>
      <p className="meta mt-6 text-muted" data-latin="mono" dir="ltr">
        {formatCoords(0, 0)}
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        {action}
        <ButtonLink href="/" arrow={!action} variant={action ? "outline" : "primary"}>
          {c.notFound.home}
        </ButtonLink>
        <ButtonLink href="/explore" variant="outline">
          {c.actions.exploreDestinations}
        </ButtonLink>
      </div>
    </section>
  );
}
