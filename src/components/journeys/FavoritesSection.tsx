"use client";

import type { ReactNode } from "react";
import { DestinationCard, ExperienceCard, StayCard } from "@/components/cards";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/controls";
import { getDestination, getExperience, getStay, resolve } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { journeysMessages } from "@/i18n/messages/journeys";
import type { FavoriteKind } from "@/lib/types";
import { useStore } from "@/store";
import { toast } from "@/store/ui";

const rail =
  "no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] flex snap-x snap-mandatory gap-5 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-2 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10 lg:overflow-visible lg:px-0";
const cell = "w-[72vw] max-w-xs shrink-0 snap-start lg:w-auto lg:max-w-none";

/** Favourite destinations, stays and experiences, resolved through the dataset (stale slugs are skipped). */
export function FavoritesSection() {
  const { tx } = useI18n();
  const m = useMessages(journeysMessages);
  const favorites = useStore((s) => s.favorites);
  const removeFavorite = useStore((s) => s.removeFavorite);

  const slugsOf = (kind: FavoriteKind) => favorites.filter((f) => f.kind === kind).map((f) => f.slug);
  const destinations = resolve(slugsOf("destination"), getDestination);
  const stays = resolve(slugsOf("stay"), getStay);
  const experiences = resolve(slugsOf("experience"), getExperience);

  const remove = (kind: FavoriteKind, slug: string, name: string) => (
    <button
      type="button"
      aria-label={m.favourites.removeNamed(name)}
      onClick={() => {
        removeFavorite(kind, slug);
        toast(m.favourites.removed(name));
      }}
      className="label-caps link-line relative z-10 mt-2 min-h-11 pb-1 !text-[0.6875rem] text-muted transition-colors hover:text-accent-text"
    >
      {m.favourites.remove}
    </button>
  );

  const group = (id: string, title: string, count: number, empty: { title: string; body: string; action: string }, href: string, children: ReactNode) => (
    <section aria-labelledby={id} className="mt-12 first:mt-10">
      <h3 id={id} className="eyebrow mb-6 flex items-center gap-4 text-muted">
        <span aria-hidden className="h-px w-10 bg-line-strong" />
        {title}
        <span className="text-accent-text">{count}</span>
      </h3>
      {count === 0 ? (
        <EmptyState
          className="py-12"
          title={empty.title}
          body={empty.body}
          action={
            <ButtonLink href={href} variant="outline" arrow>
              {empty.action}
            </ButtonLink>
          }
        />
      ) : (
        <ul className={rail}>{children}</ul>
      )}
    </section>
  );

  return (
    <section aria-labelledby="favourites-heading" className="mt-24">
      <header className="grid gap-4 border-t border-line pt-8 md:grid-cols-12 md:items-end">
        <h2 id="favourites-heading" className="display text-d3 md:col-span-7">
          {m.favourites.heading}
        </h2>
        <p className="text-muted md:col-span-5 md:justify-self-end md:text-end">{m.favourites.lead}</p>
      </header>

      {group(
        "favourite-destinations",
        m.favourites.destinations,
        destinations.length,
        m.favourites.emptyDestinations,
        "/destinations",
        destinations.map((d) => (
          <li key={d.slug} className={cell}>
            <DestinationCard destination={d} sizes="(min-width: 1024px) 22vw, 72vw" showPrice={false} titleClassName="text-2xl sm:text-3xl" />
            {remove("destination", d.slug, tx(d.name))}
          </li>
        )),
      )}
      {group(
        "favourite-stays",
        m.favourites.stays,
        stays.length,
        m.favourites.emptyStays,
        "/stays",
        stays.map((s) => (
          <li key={s.slug} className={cell}>
            <StayCard stay={s} sizes="(min-width: 1024px) 22vw, 72vw" />
            {remove("stay", s.slug, tx(s.name))}
          </li>
        )),
      )}
      {group(
        "favourite-experiences",
        m.favourites.experiences,
        experiences.length,
        m.favourites.emptyExperiences,
        "/experiences",
        experiences.map((e) => (
          <li key={e.slug} className={cell}>
            <ExperienceCard experience={e} sizes="(min-width: 1024px) 22vw, 72vw" />
            {remove("experience", e.slug, tx(e.title))}
          </li>
        )),
      )}
    </section>
  );
}
