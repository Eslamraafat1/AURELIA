"use client";

import { SlidersHorizontal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useMemo, useRef, useState } from "react";
import { DestinationPreview } from "@/components/explore/DestinationPreview";
import { ExploreResults } from "@/components/explore/ExploreResults";
import { FilterDrawer } from "@/components/explore/FilterDrawer";
import { EMPTY_FILTERS, INTERESTS, countActive, matchesFilters, toggleFilter, type ExploreFilters } from "@/components/explore/filters";
import { Globe } from "@/components/globe";
import { Chip } from "@/components/ui/controls";
import { SplitText } from "@/components/ui/Reveal";
import { destinationNumber, destinations, getCountry, getDestination } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { exploreMessages } from "@/i18n/messages/explore";
import { useEscape, useMediaQuery } from "@/lib/hooks";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import type { Destination } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";

const TOTAL = destinations.length;
const CONTINENT_COUNT = new Set(destinations.map((d) => d.continent)).size;
const FEATURED_COUNT = destinations.filter((d) => d.featured).length;

const optionCount = (key: keyof ExploreFilters, value: string | number) =>
  destinations.filter((d) => matchesFilters(d, { ...EMPTY_FILTERS, [key]: [value] } as ExploreFilters)).length;

export function ExploreView({ initialSlug }: { initialSlug?: string }) {
  const { c, tx, rtl, num } = useI18n();
  const m = useMessages(exploreMessages);
  const wide = useMediaQuery("(min-width: 1280px)");
  const stageRef = useRef<HTMLElement>(null);

  const [filters, setFilters] = useState<ExploreFilters>(EMPTY_FILTERS);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(() => (initialSlug && getDestination(initialSlug) ? initialSlug : null));

  const filtered = useMemo(() => destinations.filter((d) => matchesFilters(d, filters)), [filters]);
  const activeCount = countActive(filters);
  const selectedIndex = filtered.findIndex((d) => d.slug === selectedSlug);
  const selected: Destination | null = selectedIndex >= 0 ? filtered[selectedIndex] : null;

  const markers = useMemo(() => filtered.map((d) => ({ id: d.slug, coords: d.coords, label: tx(d.name) })), [filtered, tx]);
  const featured = filtered.filter((d) => d.featured);
  const others = filtered.filter((d) => !d.featured);

  const select = useCallback((slug: string | null) => {
    setSelectedSlug(slug);
    // Keep the address shareable without triggering a navigation.
    window.history.replaceState(null, "", slug ? `/explore?destination=${slug}` : "/explore");
  }, []);

  const step = (direction: -1 | 1) => {
    if (!filtered.length) return;
    const from = selectedIndex >= 0 ? selectedIndex : 0;
    select(filtered[(from + direction + filtered.length) % filtered.length].slug);
  };

  const showOnGlobe = (slug: string) => {
    select(slug);
    stageRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const clearFilters = () => setFilters(EMPTY_FILTERS);

  useEscape(() => select(null), !!selected && !drawerOpen);

  const sign = rtl ? -1 : 1;
  const preview = selected && (
    <DestinationPreview
      destination={selected}
      position={selectedIndex + 1}
      total={filtered.length}
      onStep={step}
      onClose={() => select(null)}
      variant={wide ? "dock" : "sheet"}
    />
  );

  const listButton = (d: Destination, large: boolean) => {
    const active = d.slug === selected?.slug;
    return (
      <li key={d.slug}>
        <button
          type="button"
          onClick={() => select(d.slug)}
          aria-pressed={active}
          aria-label={m.list.select(tx(d.name))}
          className={cn(
            "group/item flex w-full items-baseline gap-3 border-b border-ivory/10 text-start transition-colors duration-300",
            large ? "py-2.5" : "py-2",
            active ? "text-coral" : "text-ivory/80 hover:text-ivory",
          )}
        >
          <span className="meta w-9 shrink-0 text-ivory/45" dir="ltr" data-latin="mono">
            {pad2(destinationNumber(d.slug))}
          </span>
          <span className={cn("min-w-0 flex-1 truncate", large ? "font-display text-[1.6rem] leading-tight [html[lang=ar]_&]:leading-normal" : "text-[0.95rem]")}>{tx(d.name)}</span>
          <span className="meta shrink-0 text-ivory/45 transition-colors group-hover/item:text-ivory/70">{tx(getCountry(d.countryCode).name)}</span>
          <span aria-hidden className={cn("size-1.5 shrink-0 self-center rounded-full bg-coral transition-opacity", active ? "opacity-100" : "opacity-0")} />
        </button>
      </li>
    );
  };

  return (
    <>
      <section
        ref={stageRef}
        data-hero
        data-theme="dark"
        aria-label={m.stageLabel}
        className="relative isolate overflow-hidden bg-forest text-ivory xl:h-[100svh] xl:min-h-[46rem]"
      >
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_50%_45%,var(--color-forest-2)_0%,var(--color-forest)_42%,var(--color-ink)_100%)]" />

        <div className="grid h-full pt-[var(--header-h)] xl:grid-cols-[minmax(0,24rem)_minmax(0,1fr)_minmax(0,25rem)] xl:grid-rows-[minmax(0,1fr)]">
          {/* ── Introduction, filters, list ── */}
          <div className="flex min-h-0 min-w-0 flex-col px-5 pt-8 sm:px-8 xl:pb-6 xl:pe-2 xl:ps-[clamp(1.25rem,4vw,4rem)] xl:pt-10">
            <motion.p
              className="eyebrow mb-4 flex items-center gap-3 text-ivory/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: DURATION.base, delay: 0.3 }}
            >
              <span aria-hidden className="h-px w-8 bg-coral" />
              {m.eyebrow}
            </motion.p>
            <SplitText as="h1" text={m.title} immediate delay={0.35} className="display max-w-[18ch] text-[clamp(2.1rem,7vw,3.25rem)] xl:text-[clamp(2.2rem,2.9vw,3.1rem)]" />
            <motion.div
              className="flex min-h-0 flex-1 flex-col"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.slow, delay: 0.8, ease: EASE_EXPO }}
            >
              <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ivory/75">{m.lead}</p>

              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label={m.filters.openWithCount(activeCount)}
                  aria-haspopup="dialog"
                  className="label-caps inline-flex h-11 items-center gap-3 border border-ivory/40 px-4 text-ivory transition-colors duration-300 hover:border-ivory hover:bg-ivory hover:text-ink"
                >
                  <SlidersHorizontal aria-hidden className="size-4" strokeWidth={1.5} />
                  {m.filters.open}
                  {activeCount > 0 && (
                    <span aria-hidden className="grid size-5 place-items-center rounded-full bg-coral font-mono text-[0.6875rem] tracking-normal text-ink">
                      {num(activeCount)}
                    </span>
                  )}
                </button>
                <p className="meta text-ivory/75" role="status" aria-live="polite">
                  {m.count(filtered.length, TOTAL)}
                </p>
                {activeCount > 0 && (
                  <button type="button" onClick={clearFilters} className="meta py-2 text-coral underline underline-offset-4 hover:text-ivory">
                    {c.actions.clearAll}
                  </button>
                )}
              </div>

              <div role="group" aria-label={m.filters.quickInterests} className="no-scrollbar -mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 sm:-mx-8 sm:px-8 xl:mx-0 xl:flex-wrap xl:overflow-visible xl:px-0">
                {INTERESTS.map((interest) => (
                  <Chip
                    key={interest}
                    tone="light"
                    active={filters.interests.includes(interest)}
                    onClick={() => setFilters((f) => toggleFilter(f, "interests", interest))}
                    className="h-9 px-3.5"
                  >
                    {c.interest[interest]}
                  </Chip>
                ))}
              </div>

              {/* Wide screens: the list lives beside the globe. */}
              <nav aria-label={m.list.heading} className="no-scrollbar mt-6 hidden min-h-0 flex-1 overflow-y-auto pe-3 xl:block">
                {filtered.length === 0 ? (
                  <div className="border border-dashed border-ivory/25 p-5">
                    <p className="font-display text-2xl [html[lang=ar]_&]:leading-normal">{m.emptyTitle}</p>
                    <p className="mt-2 text-sm text-ivory/70">{m.emptyBody}</p>
                  </div>
                ) : (
                  <>
                    {featured.length > 0 && (
                      <>
                        <p className="eyebrow mb-1 text-gold">{m.list.featured}</p>
                        <ul className="mb-6">{featured.map((d) => listButton(d, true))}</ul>
                      </>
                    )}
                    {others.length > 0 && (
                      <>
                        <p className="eyebrow mb-1 text-ivory/55">{m.list.more}</p>
                        <ul>{others.map((d) => listButton(d, false))}</ul>
                      </>
                    )}
                  </>
                )}
              </nav>
            </motion.div>
          </div>

          {/* ── Globe ── */}
          <div className="relative h-[60svh] min-h-[22rem] min-w-0 xl:h-auto xl:min-h-0">
            <div className="absolute inset-0">
              <Globe markers={markers} selectedId={selected?.slug ?? null} onSelect={select} autoRotate controls labels="active" />
            </div>
            <p className="meta pointer-events-none absolute bottom-4 start-5 text-ivory/50 sm:start-8 xl:start-4">{m.globeHint}</p>
            {filtered.length === 0 && (
              <div className="absolute inset-x-5 top-1/2 mx-auto max-w-sm -translate-y-1/2 border border-ivory/25 bg-ink/70 p-5 text-center backdrop-blur-md xl:hidden">
                <p className="font-display text-2xl [html[lang=ar]_&]:leading-normal">{m.emptyTitle}</p>
                <p className="mt-2 text-sm text-ivory/70">{m.emptyBody}</p>
                <button type="button" onClick={clearFilters} className="label-caps mt-4 h-11 border border-ivory/40 px-4 hover:bg-ivory hover:text-ink">
                  {c.actions.clearAll}
                </button>
              </div>
            )}
          </div>

          {/* Narrow screens: a snap rail of places under the globe. */}
          {filtered.length > 0 && (
            <nav aria-label={m.list.heading} className="xl:hidden">
              <ul className="no-scrollbar flex snap-x gap-2 overflow-x-auto px-5 pb-7 pt-1 sm:px-8">
                {filtered.map((d) => (
                  <li key={d.slug} className="snap-start">
                    <Chip tone="light" active={d.slug === selected?.slug} onClick={() => select(d.slug)} className={cn(d.featured && "border-gold/70")}>
                      <span className="meta opacity-60" dir="ltr" data-latin="mono">
                        {pad2(destinationNumber(d.slug))}
                      </span>
                      {tx(d.name)}
                    </Chip>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* ── Dossier column (wide screens) ── */}
          <aside aria-label={m.preview.region} className="no-scrollbar hidden min-h-0 overflow-y-auto overflow-x-hidden border-s border-ivory/12 bg-ink/45 backdrop-blur-sm xl:block">
            <AnimatePresence mode="wait" initial={false}>
              {wide && selected ? (
                <motion.div
                  key={selected.slug}
                  className="min-h-full"
                  initial={{ opacity: 0, x: 28 * sign }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 * sign }}
                  transition={{ duration: DURATION.fast, ease: EASE_EXPO }}
                >
                  {preview}
                </motion.div>
              ) : (
                <motion.div
                  key="hint"
                  className="flex min-h-full flex-col justify-between gap-10 p-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: DURATION.fast }}
                >
                  <div>
                    <p className="eyebrow text-coral">{m.preview.hintEyebrow}</p>
                    <p className="display mt-4 text-d4">{m.preview.hintTitle}</p>
                    <p className="mt-4 text-sm leading-relaxed text-ivory/70">{m.preview.hintBody}</p>
                  </div>
                  <dl className="grid gap-5 border-t border-ivory/15 pt-6">
                    {(
                      [
                        [m.preview.stats.destinations, TOTAL],
                        [m.preview.stats.continents, CONTINENT_COUNT],
                        [m.preview.stats.featured, FEATURED_COUNT],
                      ] as const
                    ).map(([label, value]) => (
                      <div key={label} className="flex items-baseline justify-between gap-4 border-b border-ivory/10 pb-4">
                        <dt className="eyebrow text-ivory/55">{label}</dt>
                        <dd className="font-display text-5xl tabular-nums">{pad2(value)}</dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>
              )}
            </AnimatePresence>
          </aside>
        </div>

        <p className="sr-only" aria-live="polite">
          {selected ? m.preview.announce(tx(selected.name), tx(getCountry(selected.countryCode).name)) : ""}
        </p>
      </section>

      {/* ── Bottom sheet (everything narrower than the three-column stage) ── */}
      <AnimatePresence>
        {!wide && selected && (
          <motion.aside
            key="sheet"
            data-theme="dark"
            aria-label={m.preview.region}
            className="fixed inset-x-0 bottom-0 z-40 max-h-[78svh] overflow-y-auto border-t border-ivory/15 bg-ink text-ivory shadow-lift md:inset-x-auto md:bottom-6 md:end-6 md:w-[27rem] md:border xl:hidden"
            initial={{ y: "105%" }}
            animate={{ y: 0 }}
            exit={{ y: "105%" }}
            transition={{ duration: DURATION.base, ease: EASE_EXPO }}
          >
            <div aria-hidden className="mx-auto mt-2 h-1 w-10 rounded-full bg-ivory/25 md:hidden" />
            {preview}
          </motion.aside>
        )}
      </AnimatePresence>

      <ExploreResults destinations={filtered} total={TOTAL} selectedSlug={selected?.slug ?? null} onShowOnGlobe={showOnGlobe} onClear={clearFilters} />

      <FilterDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        filters={filters}
        onChange={setFilters}
        onClear={clearFilters}
        resultCount={filtered.length}
        optionCount={optionCount}
      />
    </>
  );
}
