"use client";

import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Globe, type GlobeMarker } from "@/components/globe";
import { ButtonLink } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { destinationNumber, destinations, getCountry, getDestination } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { homeMessages } from "@/i18n/messages/home";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import { cn, formatCoords, pad2 } from "@/lib/utils";

/**
 * D. Interactive world discovery. The globe and the destination list drive the same selection;
 * the list is the accessible alternative to the canvas. The preview card links to the
 * destination page and to the same place on /explore.
 */
export function WorldDiscovery() {
  const m = useMessages(homeMessages);
  const { tx, c, money, locale } = useI18n();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const markers = useMemo<GlobeMarker[]>(
    () => destinations.map((destination) => ({ id: destination.slug, coords: destination.coords, label: destination.name[locale] })),
    [locale],
  );

  const selected = selectedSlug ? getDestination(selectedSlug) : undefined;
  const toggle = (slug: string) => setSelectedSlug((current) => (current === slug ? null : slug));

  if (!destinations.length) return null;

  return (
    <section aria-labelledby="home-world" className="relative overflow-hidden bg-forest text-ivory">
      <div className="container-x section-y grid gap-y-10 lg:grid-cols-12 lg:gap-x-8">
        {/* Copy + list */}
        <div className="lg:col-span-4 lg:flex lg:flex-col">
          <Reveal>
            <p className="eyebrow mb-5 flex items-center gap-4 text-ivory/70">
              <span className="text-coral">{m.world.index}</span>
              <span aria-hidden className="h-px w-10 bg-ivory/35" />
              {m.world.eyebrow}
            </p>
            <h2 id="home-world" className="display text-d2">
              {m.world.title}
            </h2>
            <p className="text-lead mt-6 max-w-md text-ivory/80">{m.world.lead}</p>
          </Reveal>

          <nav aria-label={c.map.listAlternative} className="mt-8 lg:mt-10 lg:min-h-0 lg:flex-1">
            <p className="meta mb-3 flex items-center justify-between text-ivory/60">
              <span>{m.world.count(destinations.length)}</span>
            </p>
            <ul className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] flex snap-x gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-1 lg:mx-0 lg:block lg:max-h-[26rem] lg:overflow-y-auto lg:overflow-x-hidden lg:border-t lg:border-ivory/15 lg:px-0 lg:pe-2">
              {destinations.map((destination) => {
                const active = destination.slug === selectedSlug;
                return (
                  <li key={destination.slug} className="shrink-0 snap-start lg:border-b lg:border-ivory/15">
                    <button
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggle(destination.slug)}
                      className={cn(
                        "group flex h-11 items-center gap-3 rounded-full border px-4 text-start transition-colors duration-300 lg:h-auto lg:min-h-12 lg:w-full lg:rounded-none lg:border-0 lg:px-0 lg:py-2.5",
                        active ? "border-coral bg-coral text-ink lg:bg-transparent lg:text-coral" : "border-ivory/30 text-ivory hover:border-ivory lg:text-ivory/75 lg:hover:text-ivory",
                      )}
                    >
                      <span className="meta hidden w-8 shrink-0 opacity-60 lg:inline">{pad2(destinationNumber(destination.slug))}</span>
                      <span className="whitespace-nowrap text-sm font-medium lg:font-display lg:text-[1.35rem] lg:font-normal lg:leading-tight [html[lang=ar]_&]:lg:leading-normal">
                        {tx(destination.name)}
                      </span>
                      <span className="meta ms-auto hidden opacity-60 lg:inline">{tx(getCountry(destination.countryCode).name)}</span>
                      <span aria-hidden className={cn("hidden size-1.5 shrink-0 rounded-full bg-coral transition-opacity lg:block", active ? "opacity-100" : "opacity-0")} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        {/* Globe + preview */}
        <div className="relative lg:col-span-8">
          <div className="relative mx-auto aspect-square w-full max-w-[34rem] lg:aspect-auto lg:h-[min(84vh,46rem)] lg:max-w-none">
            <Globe
              markers={markers}
              selectedId={selectedSlug}
              onSelect={(id) => setSelectedSlug(id)}
              autoRotate
              labels="active"
              controls
              selectedZoom={1.7}
              ariaLabel={c.map.globeLabel}
            />
          </div>

          <div aria-live="polite" className="mt-6 lg:absolute lg:bottom-0 lg:start-0 lg:z-10 lg:mt-0 lg:w-[21rem]">
            <AnimatePresence mode="wait" initial={false}>
              {selected ? (
                <motion.article
                  key={selected.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: DURATION.fast + 0.1, ease: EASE_EXPO }}
                  className="relative grid grid-cols-[7.5rem_minmax(0,1fr)] bg-ivory text-ink sm:grid-cols-[11rem_minmax(0,1fr)] lg:block"
                >
                  <div className="relative min-h-40 lg:aspect-[16/10] lg:min-h-0">
                    <Picture image={selected.cover} sizes="(min-width: 1024px) 21rem, 11rem" className="absolute inset-0" />
                    <span className="meta absolute start-3 top-3 text-ivory mix-blend-difference">N° {pad2(destinationNumber(selected.slug))}</span>
                  </div>
                  <div className="p-4 sm:p-5">
                    <p className="eyebrow pe-9 text-ink/60 lg:pe-0">
                      {tx(getCountry(selected.countryCode).name)} · {c.continent[selected.continent]}
                    </p>
                    <h3 className="display mt-2 text-[1.9rem]">
                      <span className="sr-only">{m.world.selected("")}</span>
                      {tx(selected.name)}
                    </h3>
                    <p className="mt-2 text-sm text-ink/75">{tx(selected.tagline)}</p>
                    <p dir="ltr" data-latin="mono" className="meta mt-3 text-ink/55 rtl:text-end">
                      {formatCoords(selected.coords.lat, selected.coords.lng)}
                    </p>
                    <p className="mt-4 flex flex-wrap items-baseline gap-x-2 border-t border-ink/15 pt-3 text-sm">
                      <span className="meta text-ink/60">{c.labels.from}</span>
                      <span className="font-display text-2xl tabular-nums">{money(selected.priceFrom)}</span>
                      <span className="meta text-ink/60">{c.labels.perPersonPerDay}</span>
                    </p>
                    <p className="meta mt-1 text-ink/55">{c.labels.demoPrice}</p>
                    <div className="mt-4 flex flex-col gap-2">
                      <ButtonLink href={`/destinations/${selected.slug}`} size="sm" arrow className="w-full bg-forest text-ivory hover:bg-coral hover:text-ink">
                        {m.world.view}
                      </ButtonLink>
                      <Link
                        href={`/explore?destination=${selected.slug}`}
                        className="label-caps inline-flex min-h-11 items-center justify-center gap-2 border border-ink/25 px-4 !text-[0.6875rem] transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
                      >
                        {m.world.explore}
                        <ArrowUpRight aria-hidden className="flip-rtl size-4" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(null)}
                    aria-label={c.actions.close}
                    className="absolute end-1 top-1 grid size-11 place-items-center text-ink/70 transition-colors hover:text-ink lg:bg-ivory/90 lg:end-2 lg:top-2 lg:size-9 lg:rounded-full"
                  >
                    <X className="size-4" strokeWidth={1.5} />
                  </button>
                </motion.article>
              ) : (
                <motion.div
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: DURATION.fast }}
                  className="border border-ivory/25 p-5"
                >
                  <p className="eyebrow flex items-center gap-3 text-coral">
                    <span aria-hidden className="size-1.5 rounded-full bg-coral" />
                    {m.world.hintTitle}
                  </p>
                  <p className="mt-3 text-sm text-ivory/80">{m.world.hint}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
