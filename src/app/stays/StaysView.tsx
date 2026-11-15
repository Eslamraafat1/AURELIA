"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { StayCard } from "@/components/cards";
import { StayFacts, type ListingEstimate } from "@/components/stays/StayFacts";
import { StayFilters, type StayFilterState, type StaySort } from "@/components/stays/StayFilters";
import { RangeSlider } from "@/components/stays/RangeSlider";
import { AMENITIES, STAY_TYPES, cheapestRoomFor, isStayType, stayImages, withLeadImage } from "@/components/stays/shared";
import { Button } from "@/components/ui/Button";
import { DateRangeField } from "@/components/ui/Calendar";
import { DemoBadge, EmptyState, Select, Stepper } from "@/components/ui/controls";
import { PageIntro } from "@/components/ui/Hero";
import { Modal } from "@/components/ui/Modal";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { destinations, getDestination, stayFromPrice, stays } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { staysMessages } from "@/i18n/messages/stays";
import { nightsBetween } from "@/lib/dates";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { stayEstimate } from "@/lib/pricing";
import type { Accommodation, Continent, StayType } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";

/* ── Static facts about the dataset (it never changes at runtime) ── */

const PRICE_STEP = 50;
const fromPrices = stays.filter((stay) => stay.rooms.length).map(stayFromPrice);
const PRICE_MIN = fromPrices.length ? Math.floor(Math.min(...fromPrices) / PRICE_STEP) * PRICE_STEP : 0;
const PRICE_MAX = Math.max(PRICE_MIN + PRICE_STEP, fromPrices.length ? Math.ceil(Math.max(...fromPrices) / PRICE_STEP) * PRICE_STEP : 1000);
const DESTINATION_OPTIONS = destinations.filter((destination) => stays.some((stay) => stay.destinationSlug === destination.slug));
const CONTINENT_OPTIONS = DESTINATION_OPTIONS.map((d) => d.continent).filter((continent, i, all) => all.indexOf(continent) === i);
const AMENITY_OPTIONS = AMENITIES.filter((amenity) => stays.some((stay) => stay.amenities.includes(amenity)));
const MAX_PARTY = Math.max(2, ...stays.map((stay) => stay.maxGuests));

const DEFAULT_GUESTS = 2;
const DEFAULT_ROOMS = 1;

const initialState = (destination?: string, type?: string): StayFilterState => ({
  destination: destination && DESTINATION_OPTIONS.some((d) => d.slug === destination) ? destination : "",
  checkIn: null,
  checkOut: null,
  guests: DEFAULT_GUESTS,
  rooms: DEFAULT_ROOMS,
  minPrice: PRICE_MIN,
  maxPrice: PRICE_MAX,
  types: isStayType(type) ? [type] : [],
  minRating: 0,
  amenities: [],
  capacity: 0,
  continents: [],
  sort: "recommended",
});

const safePrice = (stay: Accommodation) => (stay.rooms.length ? stayFromPrice(stay) : 0);

function matches(stay: Accommodation, f: StayFilterState): boolean {
  const price = safePrice(stay);
  if (f.destination && stay.destinationSlug !== f.destination) return false;
  if (f.types.length && !f.types.includes(stay.type)) return false;
  if (price < f.minPrice || price > f.maxPrice) return false;
  if (stay.rating < f.minRating) return false;
  if (!f.amenities.every((amenity) => stay.amenities.includes(amenity))) return false;
  if (stay.maxGuests < Math.max(f.guests, f.capacity)) return false;
  if (!stay.rooms.some((room) => room.sleeps * f.rooms >= f.guests)) return false;
  if (f.continents.length) {
    const continent = getDestination(stay.destinationSlug)?.continent;
    if (!continent || !f.continents.includes(continent)) return false;
  }
  return true;
}

const SORTERS: Record<StaySort, (a: Accommodation, b: Accommodation) => number> = {
  recommended: (a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating,
  "price-asc": (a, b) => safePrice(a) - safePrice(b),
  "price-desc": (a, b) => safePrice(b) - safePrice(a),
  rating: (a, b) => b.rating - a.rating || safePrice(a) - safePrice(b),
};

/** Alternate a single feature row with a pair, so the list never settles into a uniform grid. */
function toRows<T>(list: T[]): T[][] {
  const rows: T[][] = [];
  let i = 0;
  while (i < list.length) {
    rows.push([list[i++]]);
    if (i < list.length) {
      rows.push(list.slice(i, i + 2));
      i += 2;
    }
  }
  return rows;
}

interface ActiveChip {
  key: string;
  label: string;
  clear: () => void;
}

export function StaysView({ initialDestination, initialType }: { initialDestination?: string; initialType?: string }) {
  const { c, tx, money, num, dateRange } = useI18n();
  const m = useMessages(staysMessages).index;
  const reduceMotion = usePrefersReducedMotion();
  const [state, setState] = useState<StayFilterState>(() => initialState(initialDestination, initialType));
  const [sheetOpen, setSheetOpen] = useState(false);

  const patch = (change: Partial<StayFilterState>) => setState((current) => ({ ...current, ...change }));
  const reset = () => setState((current) => ({ ...initialState(), sort: current.sort }));

  const results = useMemo(() => stays.filter((stay) => matches(stay, state)).sort(SORTERS[state.sort]), [state]);
  const rows = useMemo(() => toRows(results), [results]);
  const nights = nightsBetween(state.checkIn, state.checkOut);
  const countLabel = c.count.stays(results.length);
  const score = (value: number) => num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  const estimateFor = (stay: Accommodation): ListingEstimate | null => {
    if (!state.checkIn || !state.checkOut || nights < 1) return null;
    const room = cheapestRoomFor(stay, state.guests, state.rooms);
    if (!room) return null;
    return { nights, total: stayEstimate(stay, room.id, state.checkIn, state.checkOut, state.rooms).total };
  };

  /* Active filter chips */
  const chips: ActiveChip[] = [];
  const destination = state.destination ? getDestination(state.destination) : undefined;
  if (destination) chips.push({ key: "destination", label: tx(destination.name), clear: () => patch({ destination: "" }) });
  if (state.checkIn && state.checkOut) chips.push({ key: "dates", label: dateRange(state.checkIn, state.checkOut), clear: () => patch({ checkIn: null, checkOut: null }) });
  if (state.guests !== DEFAULT_GUESTS || state.rooms !== DEFAULT_ROOMS)
    chips.push({
      key: "party",
      label: m.results.chipParty(c.count.guests(state.guests), c.count.rooms(state.rooms)),
      clear: () => patch({ guests: DEFAULT_GUESTS, rooms: DEFAULT_ROOMS }),
    });
  if (state.minPrice > PRICE_MIN || state.maxPrice < PRICE_MAX)
    chips.push({ key: "price", label: m.results.chipPrice(money(state.minPrice), money(state.maxPrice)), clear: () => patch({ minPrice: PRICE_MIN, maxPrice: PRICE_MAX }) });
  for (const type of state.types) chips.push({ key: `type-${type}`, label: c.stayType[type], clear: () => patch({ types: state.types.filter((t) => t !== type) }) });
  if (state.minRating > 0) chips.push({ key: "rating", label: m.results.chipRating(score(state.minRating)), clear: () => patch({ minRating: 0 }) });
  for (const amenity of state.amenities)
    chips.push({ key: `amenity-${amenity}`, label: c.amenity[amenity], clear: () => patch({ amenities: state.amenities.filter((a) => a !== amenity) }) });
  if (state.capacity > 0) chips.push({ key: "capacity", label: m.results.chipCapacity(state.capacity), clear: () => patch({ capacity: 0 }) });
  for (const continent of state.continents)
    chips.push({ key: `continent-${continent}`, label: c.continent[continent], clear: () => patch({ continents: state.continents.filter((x: Continent) => x !== continent) }) });

  const scrollToResults = () => document.getElementById("stay-results")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });

  const typeValue = state.types.length === 1 ? state.types[0] : state.types.length > 1 ? "__several" : "";
  const filterProps = { state, patch, priceMin: PRICE_MIN, priceMax: PRICE_MAX, priceStep: PRICE_STEP, amenityOptions: AMENITY_OPTIONS, continentOptions: CONTINENT_OPTIONS };

  return (
    <>
      <PageIntro eyebrow={m.eyebrow} title={m.title} lead={m.lead} titleClassName="text-d2" aside={<DemoBadge />} />

      {/* ── Categories ── */}
      <section aria-labelledby="stay-categories" className="container-x pb-14 sm:pb-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-muted">{m.categories.eyebrow}</p>
            <h2 id="stay-categories" className="display mt-3 text-d4">
              {m.categories.heading}
            </h2>
          </div>
          <p className="meta max-w-xs text-muted">{m.categories.hint}</p>
        </div>
        <ul className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[clamp(1.25rem,4vw,4rem)] px-[clamp(1.25rem,4vw,4rem)] lg:mx-0 lg:grid lg:grid-cols-6 lg:overflow-visible lg:px-0">
          {STAY_TYPES.map((type, i) => {
            const ofType = stays.filter((stay) => stay.type === type);
            const image = ofType.map((stay) => stayImages(stay)[0]).find(Boolean);
            const active = state.types.length === 1 && state.types[0] === type;
            return (
              <li key={type} className={cn("w-[62vw] max-w-64 shrink-0 snap-start lg:w-auto lg:max-w-none", i % 2 === 1 && "lg:mt-8")}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => patch({ types: active ? [] : [type] })}
                  className={cn(
                    "group relative block aspect-[3/4] w-full overflow-hidden bg-forest text-start text-ivory outline-offset-4 transition-shadow duration-500",
                    active && "ring-2 ring-accent ring-offset-4 ring-offset-bg",
                  )}
                >
                  {image && (
                    <Picture
                      image={image}
                      decorative
                      sizes="(min-width: 1024px) 16vw, 62vw"
                      className="absolute inset-0 bg-forest"
                      imgClassName="transition-transform duration-[1.6s] ease-expo group-hover:scale-[1.06]"
                    />
                  )}
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-ink/35" />
                  <span className="meta absolute inset-x-4 top-4 flex items-center justify-between">
                    <span>N° {pad2(i + 1)}</span>
                    <span>{c.count.stays(ofType.length)}</span>
                  </span>
                  <span className="absolute inset-x-4 bottom-4">
                    <span className="block font-display text-2xl leading-tight [html[lang=ar]_&]:leading-normal">{c.stayTypePlural[type]}</span>
                    <span className="mt-1.5 block text-sm text-ivory/80">{m.categories.line[type]}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ── Search panel ── */}
      <section aria-labelledby="stay-search" className="container-x">
        <div className="border border-line-strong bg-elevated p-5 sm:p-8">
          <h2 id="stay-search" className="eyebrow mb-6 flex items-center gap-4 text-muted">
            <span aria-hidden className="h-px w-10 bg-accent" />
            {m.search.title}
          </h2>
          <div className="grid items-end gap-x-6 gap-y-6 md:grid-cols-2 lg:grid-cols-12">
            <Select label={m.search.destination} value={state.destination} onChange={(event) => patch({ destination: event.target.value })} className="lg:col-span-3">
              <option value="">{m.search.anyDestination}</option>
              {DESTINATION_OPTIONS.map((option) => (
                <option key={option.slug} value={option.slug}>
                  {tx(option.name)}
                </option>
              ))}
            </Select>
            <DateRangeField
              className="lg:col-span-5"
              startLabel={c.labels.checkIn}
              endLabel={c.labels.checkOut}
              start={state.checkIn}
              end={state.checkOut}
              onChange={(checkIn, checkOut) => patch({ checkIn, checkOut })}
            />
            <Select
              label={m.search.type}
              value={typeValue}
              onChange={(event) => patch({ types: isStayType(event.target.value) ? [event.target.value] : [] })}
              className="md:col-span-2 lg:col-span-4"
            >
              <option value="">{m.search.anyType}</option>
              {typeValue === "__several" && (
                <option value="__several" disabled>
                  {m.search.severalTypes}
                </option>
              )}
              {STAY_TYPES.map((type: StayType) => (
                <option key={type} value={type}>
                  {c.stayType[type]}
                </option>
              ))}
            </Select>
            <Stepper label={m.search.guests} value={state.guests} min={1} max={MAX_PARTY} onChange={(guests) => patch({ guests })} className="lg:col-span-4" />
            <Stepper label={m.search.rooms} value={state.rooms} min={1} max={6} onChange={(rooms) => patch({ rooms })} className="lg:col-span-4" />
            <RangeSlider
              className="md:col-span-2 lg:col-span-4"
              label={m.search.budget}
              value={state.maxPrice}
              min={PRICE_MIN}
              max={PRICE_MAX}
              step={PRICE_STEP}
              valueText={state.maxPrice >= PRICE_MAX ? m.search.budgetAny : m.search.budgetUpTo(money(state.maxPrice))}
              onChange={(value) => patch({ maxPrice: Math.max(value, PRICE_MIN + PRICE_STEP), minPrice: Math.min(state.minPrice, Math.max(value, PRICE_MIN + PRICE_STEP) - PRICE_STEP) })}
            />
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
            <p className="meta text-muted">{c.labels.demoPrices}</p>
            <Button arrow onClick={scrollToResults}>
              {m.search.show(countLabel)}
            </Button>
          </div>
        </div>
      </section>

      {/* ── Results ── */}
      <section id="stay-results" aria-labelledby="stay-results-heading" className="container-x section-y scroll-mt-[var(--header-h)] !pt-14 sm:!pt-20">
        <div className="grid gap-x-10 lg:grid-cols-12">
          <aside aria-label={m.filters.title} className="hidden lg:col-span-3 lg:block">
            <div className="no-scrollbar sticky top-[calc(var(--header-h)+1.5rem)] max-h-[calc(100dvh-var(--header-h)-3rem)] overflow-y-auto pe-2">
              <div className="flex items-center justify-between pb-4">
                <p className="display text-2xl">{m.filters.title}</p>
                {chips.length > 0 && (
                  <button type="button" onClick={reset} className="label-caps link-line pb-1 !text-[0.6875rem]">
                    {c.actions.clearAll}
                  </button>
                )}
              </div>
              <StayFilters {...filterProps} />
            </div>
          </aside>

          <div className="min-w-0 lg:col-span-9">
            <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-b border-line pb-5">
              <div>
                <p className="eyebrow text-muted">{m.results.eyebrow}</p>
                <h2 id="stay-results-heading" className="display mt-2 text-d4">
                  {countLabel}
                </h2>
                <p className="sr-only" role="status" aria-live="polite">
                  {m.results.announce(countLabel)}
                </p>
              </div>
              <div className="flex w-full items-end gap-3 sm:w-auto">
                <Button
                  variant="outline"
                  className="lg:hidden"
                  icon={<SlidersHorizontal aria-hidden className="size-4" strokeWidth={1.5} />}
                  onClick={() => setSheetOpen(true)}
                >
                  {chips.length ? m.filters.openCount(chips.length) : m.filters.open}
                </Button>
                <Select label={m.sort.label} hideLabel value={state.sort} onChange={(event) => patch({ sort: event.target.value as StaySort })} className="min-w-0 flex-1 sm:w-60 sm:flex-none">
                  <option value="recommended">{m.sort.recommended}</option>
                  <option value="price-asc">{m.sort.priceAsc}</option>
                  <option value="price-desc">{m.sort.priceDesc}</option>
                  <option value="rating">{m.sort.rating}</option>
                </Select>
              </div>
            </header>

            {chips.length > 0 && (
              <ul aria-label={m.results.active} className="flex flex-wrap items-center gap-2 pt-5">
                {chips.map((chip) => (
                  <li key={chip.key}>
                    <button
                      type="button"
                      onClick={chip.clear}
                      aria-label={m.results.removeFilter(chip.label)}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-line-strong ps-4 pe-3 text-[0.8125rem] font-medium transition-colors hover:border-fg"
                    >
                      {chip.label}
                      <X aria-hidden className="size-3.5" strokeWidth={1.5} />
                    </button>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={reset} className="label-caps link-line ms-2 pb-1 !text-[0.6875rem]">
                    {c.actions.clearAll}
                  </button>
                </li>
              </ul>
            )}

            {results.length === 0 ? (
              <EmptyState
                className="mt-10"
                title={m.results.emptyTitle}
                body={m.results.emptyBody}
                action={
                  <Button variant="outline" onClick={reset}>
                    {m.results.reset}
                  </Button>
                }
              />
            ) : (
              <div className="mt-10 grid gap-y-16 sm:gap-y-24">
                {rows.map((row, rowIndex) => {
                  if (row.length === 1) {
                    const stay = row[0];
                    const card = withLeadImage(stay);
                    if (!card) return null;
                    const flip = rowIndex % 4 === 2;
                    return (
                      <Reveal key={stay.slug} className="grid gap-x-8 gap-y-5 md:grid-cols-9">
                        <StayCard
                          stay={card}
                          aspect="aspect-[4/5] sm:aspect-[16/10]"
                          sizes="(min-width: 1024px) 48vw, (min-width: 768px) 64vw, 100vw"
                          priority={rowIndex === 0}
                          className={cn("md:col-span-6", flip && "md:order-2")}
                        />
                        <StayFacts
                          stay={stay}
                          estimate={estimateFor(stay)}
                          variant="aside"
                          index={`N° ${pad2(results.indexOf(stay) + 1)} — ${c.stayType[stay.type]}`}
                          className={cn("md:col-span-3", flip && "md:order-1")}
                        />
                      </Reveal>
                    );
                  }
                  return (
                    <div key={row.map((stay) => stay.slug).join("+")} className="grid gap-x-8 gap-y-16 sm:grid-cols-2">
                      {row.map((stay, i) => {
                        const card = withLeadImage(stay);
                        if (!card) return null;
                        return (
                          <Reveal key={stay.slug} delay={i * 0.08} className={cn(i === 1 && "sm:mt-20")}>
                            <StayCard stay={card} aspect={i === 0 ? "aspect-[3/2] sm:aspect-[4/5]" : "aspect-[3/2] sm:aspect-[4/3]"} sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw" />
                            <StayFacts stay={stay} estimate={estimateFor(stay)} />
                          </Reveal>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Mobile filters ── */}
      <Modal open={sheetOpen} onClose={() => setSheetOpen(false)} label={m.filters.title} placement="sheet">
        <div className="flex min-h-full flex-col">
          <div className="px-5 pb-2 pt-16 sm:px-8">
            <p className="display text-d4">{m.filters.title}</p>
            <p className="meta mt-2 text-muted" role="status" aria-live="polite">
              {countLabel}
            </p>
          </div>
          <StayFilters {...filterProps} className="flex-1 px-5 sm:px-8" />
          <div className="sticky bottom-0 flex items-center gap-3 border-t border-line bg-elevated px-5 py-4 sm:px-8">
            <Button variant="outline" onClick={reset} disabled={chips.length === 0}>
              {c.actions.clearAll}
            </Button>
            <Button
              className="min-w-0 flex-1"
              onClick={() => {
                setSheetOpen(false);
                scrollToResults();
              }}
            >
              {m.filters.show(countLabel)}
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
