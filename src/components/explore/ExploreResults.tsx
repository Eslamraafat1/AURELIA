"use client";

import { Globe2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { DemoBadge, EmptyState, FavoriteButton } from "@/components/ui/controls";
import { Picture } from "@/components/ui/Picture";
import { destinationNumber, getCountry } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { exploreMessages } from "@/i18n/messages/explore";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import type { Destination } from "@/lib/types";
import { cn, formatCoords, pad2 } from "@/lib/utils";

/**
 * The filtered destinations as an editorial index — the page is fully usable from here without
 * ever touching the globe.
 */
export function ExploreResults({
  destinations,
  total,
  selectedSlug,
  onShowOnGlobe,
  onClear,
}: {
  destinations: Destination[];
  total: number;
  selectedSlug: string | null;
  onShowOnGlobe: (slug: string) => void;
  onClear: () => void;
}) {
  const { c, tx, money } = useI18n();
  const m = useMessages(exploreMessages);

  return (
    <section className="container-x section-y" aria-labelledby="explore-index-title">
      <header className="grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="eyebrow mb-5 flex items-center gap-4 text-muted">
            <span aria-hidden className="h-px w-10 bg-accent" />
            {m.results.eyebrow}
          </p>
          <h2 id="explore-index-title" className="display text-d2">
            {m.results.title}
          </h2>
        </div>
        <div className="md:col-span-4 md:col-start-9">
          <p className="text-muted">{m.results.lead}</p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <span className="meta text-fg">{m.count(destinations.length, total)}</span>
            <DemoBadge />
          </div>
        </div>
      </header>

      {destinations.length === 0 ? (
        <EmptyState className="mt-14" title={m.emptyTitle} body={m.emptyBody} action={<Button onClick={onClear}>{c.actions.clearAll}</Button>} />
      ) : (
        <ul className="mt-12 border-b border-line md:mt-16">
          <AnimatePresence initial={false} mode="popLayout">
            {destinations.map((d) => {
              const name = tx(d.name);
              const selected = d.slug === selectedSlug;
              return (
                <motion.li
                  key={d.slug}
                  layout="position"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: DURATION.base, ease: EASE_EXPO }}
                  className="group relative grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 border-t border-line py-5 sm:grid-cols-[8rem_minmax(0,1fr)] md:grid-cols-12 md:items-center md:gap-x-6 md:py-7"
                >
                  <span className="meta hidden text-muted md:col-span-1 md:block">N° {pad2(destinationNumber(d.slug))}</span>

                  <div className="relative row-span-2 aspect-[4/5] overflow-hidden md:order-last md:col-span-2 md:row-span-1 md:aspect-[4/3]">
                    <Picture
                      image={d.cover}
                      decorative
                      sizes="(min-width: 768px) 16vw, 8rem"
                      className="absolute inset-0"
                      imgClassName="transition-transform duration-[1.6s] ease-expo group-hover:scale-[1.08]"
                    />
                  </div>

                  <div className="min-w-0 md:col-span-4">
                    <p className="meta text-muted md:hidden">N° {pad2(destinationNumber(d.slug))}</p>
                    <h3 className="display text-[clamp(1.75rem,3.4vw,3.25rem)]">
                      <Link href={`/destinations/${d.slug}`} className="transition-colors duration-300 after:absolute after:inset-0 hover:text-accent-text">
                        {name}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-muted">{tx(d.tagline)}</p>
                  </div>

                  <div className="hidden min-w-0 md:col-span-3 md:block">
                    <p className="eyebrow text-muted">
                      {tx(getCountry(d.countryCode).name)} · {c.continent[d.continent]}
                    </p>
                    <p className="meta mt-2 text-muted" dir="ltr" data-latin="mono">
                      {formatCoords(d.coords.lat, d.coords.lng)}
                    </p>
                    <p className="meta mt-2 text-muted">{d.interests.map((i) => c.interest[i]).join(" · ")}</p>
                  </div>

                  <div className="col-start-2 flex flex-wrap items-end justify-between gap-3 md:col-span-2 md:col-start-auto md:flex-col md:items-start md:justify-center">
                    <p className="text-sm">
                      <span className="eyebrow block text-muted md:mb-1">{m.results.dailyCost}</span>
                      <span className="tabular-nums">
                        {money(d.priceFrom)} – {money(d.priceTo)}
                      </span>
                      <span className="meta block text-muted">{c.labels.perPersonPerDay}</span>
                    </p>
                    <div className="relative z-10 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onShowOnGlobe(d.slug)}
                        aria-label={m.results.onGlobeFor(name)}
                        aria-pressed={selected}
                        title={m.results.onGlobe}
                        className={cn(
                          "grid size-11 place-items-center rounded-full border transition-colors duration-300",
                          selected ? "border-accent bg-accent text-ink" : "border-line-strong text-fg hover:border-fg hover:bg-fg hover:text-bg",
                        )}
                      >
                        <Globe2 className="size-[1.125rem]" strokeWidth={1.5} />
                      </button>
                      <FavoriteButton kind="destination" slug={d.slug} name={name} variant="inline" />
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </section>
  );
}
