"use client";

import { ArrowUpRight, Clock, Users } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ExperienceCard } from "@/components/cards";
import { Button } from "@/components/ui/Button";
import { Chip, DemoBadge, EmptyState, SearchInput, Select } from "@/components/ui/controls";
import { Picture } from "@/components/ui/Picture";
import { Reveal, SplitText } from "@/components/ui/Reveal";
import { destinations, experiences, featuredExperiences, getDestination } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { experiencesMessages } from "@/i18n/messages/experiences";
import type { Experience, ExperienceCategory } from "@/lib/types";
import { cn, normalize, pad2 } from "@/lib/utils";

const CATEGORIES: ExperienceCategory[] = ["adventure", "culture", "culinary", "nature", "wellness", "art-architecture", "local-discovery"];

/** Category labels in both languages, so a search for "culinary" or "مذاقات" finds the category. */
const CATEGORY_WORDS: Record<ExperienceCategory, string> = {
  adventure: "adventure مغامرة",
  culture: "culture ثقافة",
  culinary: "culinary food مذاقات طعام",
  nature: "nature طبيعة",
  wellness: "wellness استجمام",
  "art-architecture": "art architecture فن عمارة",
  "local-discovery": "local discovery اكتشاف محلي",
};

type DurationKey ="any" | "short" | "half" | "full";
type SortKey = "featured" | "priceAsc" | "priceDesc" | "durationAsc" | "durationDesc" | "name";

const DURATION_KEYS: DurationKey[] = ["any", "short", "half", "full"];
const SORT_KEYS: SortKey[] = ["featured", "priceAsc", "priceDesc", "durationAsc", "durationDesc", "name"];

const matchesDuration = (hours: number, key: DurationKey) =>
  key === "any" || (key === "short" && hours <= 3) || (key === "half" && hours > 3 && hours <= 6) || (key === "full" && hours > 6);

/** Editorial rhythm on the 12-column grid: spans, offsets and aspect ratios repeat every seven cards. */
const RHYTHM: { cell: string; aspect: string; sizes: string }[] = [
  { cell: "sm:col-span-2 md:col-span-7", aspect: "aspect-[4/5] sm:aspect-[16/10]", sizes: "(min-width: 768px) 58vw, 100vw" },
  { cell: "md:col-span-4 md:col-start-9 md:mt-28", aspect: "aspect-[4/5]", sizes: "(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw" },
  { cell: "md:col-span-4", aspect: "aspect-[5/6] md:aspect-[3/4]", sizes: "(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw" },
  { cell: "md:col-span-4 md:mt-20", aspect: "aspect-[4/5]", sizes: "(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw" },
  { cell: "md:col-span-4 md:mt-40", aspect: "aspect-[5/6] md:aspect-[4/5]", sizes: "(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw" },
  { cell: "md:col-span-5 md:col-start-2", aspect: "aspect-[4/5]", sizes: "(min-width: 768px) 42vw, (min-width: 640px) 50vw, 100vw" },
  { cell: "md:col-span-6 md:mt-24", aspect: "aspect-[4/5] md:aspect-[3/2]", sizes: "(min-width: 768px) 50vw, (min-width: 640px) 50vw, 100vw" },
];

export function ExperiencesView({ initialCategory, initialDestination }: { initialCategory: ExperienceCategory | null; initialDestination: string | null }) {
  const { c, tx, money, locale } = useI18n();
  const m = useMessages(experiencesMessages);

  const priceCeiling = useMemo(() => Math.max(50, Math.ceil(Math.max(0, ...experiences.map((e) => e.pricePerPerson)) / 50) * 50), []);

  const [category, setCategory] = useState<ExperienceCategory | null>(initialCategory);
  const [destination, setDestination] = useState<string>(initialDestination ?? "");
  const [duration, setDuration] = useState<DurationKey>("any");
  const [maxPrice, setMaxPrice] = useState<number>(priceCeiling);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("featured");

  const featured = featuredExperiences()[0] ?? experiences[0];
  const featuredDestination = featured ? getDestination(featured.destinationSlug) : undefined;

  /** Destinations that actually have experiences, in dataset order. */
  const destinationOptions = useMemo(() => destinations.filter((d) => experiences.some((e) => e.destinationSlug === d.slug)), []);

  /** Everything except the category filter — so category chips can show honest counts. */
  const base = useMemo(() => {
    const q = normalize(query);
    return experiences.filter((e) => {
      if (destination && e.destinationSlug !== destination) return false;
      if (!matchesDuration(e.durationHours, duration)) return false;
      if (e.pricePerPerson > maxPrice) return false;
      if (!q) return true;
      const place = getDestination(e.destinationSlug);
      const haystack = normalize(
        [e.title.en, e.title.ar, e.summary.en, e.summary.ar, place?.name.en ?? "", place?.name.ar ?? "", CATEGORY_WORDS[e.category]].join(" "),
      );
      return q.split(/\s+/).every((word) => haystack.includes(word));
    });
  }, [destination, duration, maxPrice, query]);

  const results = useMemo(() => {
    const list = category ? base.filter((e) => e.category === category) : [...base];
    const byName = (a: Experience, b: Experience) => a.title[locale].localeCompare(b.title[locale], locale);
    switch (sort) {
      case "priceAsc":
        return list.sort((a, b) => a.pricePerPerson - b.pricePerPerson);
      case "priceDesc":
        return list.sort((a, b) => b.pricePerPerson - a.pricePerPerson);
      case "durationAsc":
        return list.sort((a, b) => a.durationHours - b.durationHours);
      case "durationDesc":
        return list.sort((a, b) => b.durationHours - a.durationHours);
      case "name":
        return list.sort(byName);
      default:
        return list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
  }, [base, category, sort, locale]);

  const dirty = !!category || !!destination || duration !== "any" || maxPrice < priceCeiling || !!query;
  const reset = () => {
    setCategory(null);
    setDestination("");
    setDuration("any");
    setMaxPrice(priceCeiling);
    setQuery("");
  };

  return (
    <>
      {/* ── Cinematic opening with the featured experience ── */}
      <section data-hero className="relative flex min-h-[100svh] overflow-hidden bg-ink text-ivory">
        {featured && <Picture image={featured.images[0]} sizes="100vw" priority quality={78} className="absolute inset-0 bg-ink" />}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/65 via-ink/20 to-ink/85" />
        <div className="container-x relative mt-auto grid w-full gap-10 pb-10 pt-[calc(var(--header-h)+4rem)] sm:pb-14 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow mb-6 flex items-center gap-4 text-ivory/85">
              <span aria-hidden className="h-px w-10 bg-coral" />
              {m.eyebrow}
              <span className="text-ivory/60">{pad2(experiences.length)}</span>
            </p>
            <SplitText as="h1" text={m.title} immediate delay={0.3} className="display max-w-[13ch] text-d1" />
            <p className="text-lead mt-8 max-w-xl text-ivory/85">{m.lead}</p>
          </div>

          {featured && (
            <Reveal delay={0.6} className="lg:col-span-4">
              <article className="group relative border-t border-ivory/30 pt-5">
                <p className="eyebrow flex items-center justify-between text-ivory/70">
                  <span>{m.featured}</span>
                  <span className="text-coral">{c.experienceCategory[featured.category]}</span>
                </p>
                <h2 className="mt-4 font-display text-3xl leading-tight sm:text-4xl [html[lang=ar]_&]:leading-normal">
                  <Link href={`/experiences/${featured.slug}`} className="after:absolute after:inset-0">
                    {tx(featured.title)}
                  </Link>
                </h2>
                <p className="meta mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-ivory/80">
                  {featuredDestination && <span>{tx(featuredDestination.name)}</span>}
                  <span className="inline-flex items-center gap-1.5">
                    <Clock aria-hidden className="size-3.5" strokeWidth={1.5} />
                    {m.duration(featured.durationHours)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users aria-hidden className="size-3.5" strokeWidth={1.5} />
                    {c.labels.upTo(featured.groupSizeMax)}
                  </span>
                </p>
                <p className="mt-5 flex items-center justify-between gap-4 text-sm">
                  <span>
                    <span className="meta me-1.5 text-ivory/65">{c.labels.from}</span>
                    <span className="tabular-nums">{money(featured.pricePerPerson)}</span>
                    <span className="meta ms-1.5 text-ivory/65">{c.labels.perPerson}</span>
                  </span>
                  <span
                    aria-hidden
                    className="grid size-12 shrink-0 place-items-center rounded-full border border-ivory/40 transition-colors duration-500 group-hover:bg-ivory group-hover:text-ink"
                  >
                    <ArrowUpRight className="flip-rtl size-5" strokeWidth={1.5} />
                  </span>
                </p>
              </article>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── Filters ── */}
      <section aria-labelledby="experience-filters" className="container-x pt-14 sm:pt-20">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-4 text-muted">
              <span className="text-accent-text">{m.indexLabel}</span>
              <span aria-hidden className="h-px w-10 bg-line-strong" />
            </p>
            <h2 id="experience-filters" className="display text-d3">
              {m.filtersTitle}
            </h2>
          </div>
          <DemoBadge />
        </div>

        <div
          role="group"
          aria-label={m.categoriesLabel}
          className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] mt-8 flex gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
        >
          <Chip active={!category} onClick={() => setCategory(null)} count={base.length}>
            {m.allCategories}
          </Chip>
          {CATEGORIES.map((key) => (
            <Chip key={key} active={category === key} onClick={() => setCategory(category === key ? null : key)} count={base.filter((e) => e.category === key).length}>
              {c.experienceCategory[key]}
            </Chip>
          ))}
        </div>

        <div className="mt-8 grid gap-x-6 gap-y-6 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
          <SearchInput value={query} onChange={setQuery} label={m.searchLabel} placeholder={m.searchPlaceholder} className="sm:col-span-2 lg:col-span-3" />
          <Select label={m.destinationLabel} value={destination} onChange={(event) => setDestination(event.target.value)} className="lg:col-span-2">
            <option value="">{m.anyDestination}</option>
            {destinationOptions.map((d) => (
              <option key={d.slug} value={d.slug}>
                {tx(d.name)}
              </option>
            ))}
          </Select>
          <Select label={m.durationLabel} value={duration} onChange={(event) => setDuration(event.target.value as DurationKey)} className="lg:col-span-2">
            {DURATION_KEYS.map((key) => (
              <option key={key} value={key}>
                {m.durations[key]}
              </option>
            ))}
          </Select>
          <label className="block lg:col-span-3">
            <span className="eyebrow mb-2 flex items-center justify-between gap-3 text-muted">
              <span>{m.maxPrice}</span>
              <span className="text-fg">{maxPrice >= priceCeiling ? m.anyPrice : m.upToPrice(money(maxPrice))}</span>
            </span>
            <span className="flex h-12 items-center">
              <input
                type="range"
                min={50}
                max={priceCeiling}
                step={10}
                value={maxPrice}
                onChange={(event) => setMaxPrice(Number(event.target.value))}
                aria-valuetext={maxPrice >= priceCeiling ? m.anyPrice : m.upToPrice(money(maxPrice))}
                className="h-11 w-full cursor-pointer accent-[var(--accent)]"
              />
            </span>
          </label>
          <Select label={m.sortLabel} value={sort} onChange={(event) => setSort(event.target.value as SortKey)} className="lg:col-span-2">
            {SORT_KEYS.map((key) => (
              <option key={key} value={key}>
                {m.sorts[key]}
              </option>
            ))}
          </Select>
        </div>

        <div className="mt-5 flex min-h-11 flex-wrap items-center justify-between gap-4">
          <p className="meta text-muted" role="status" aria-live="polite">
            {m.found(results.length)}
          </p>
          {dirty && (
            <Button variant="ghost" onClick={reset}>
              {m.clearFilters}
            </Button>
          )}
        </div>
      </section>

      {/* ── Listing ── */}
      <section aria-label={m.meta.title} className="container-x pb-24 pt-8 sm:pb-32 sm:pt-12">
        {results.length === 0 ? (
          <EmptyState
            title={m.emptyTitle}
            body={m.emptyBody}
            action={
              <Button variant="outline" onClick={reset}>
                {m.clearFilters}
              </Button>
            }
          />
        ) : (
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 md:grid-cols-12 md:gap-x-8 md:gap-y-20">
            {results.map((experience, i) => {
              const rhythm = RHYTHM[i % RHYTHM.length];
              return (
                <Reveal as="li" key={experience.slug} delay={(i % 3) * 0.06} className={cn("relative", rhythm.cell)}>
                  <span aria-hidden className="meta mb-3 flex items-center gap-3 text-muted">
                    N° {pad2(i + 1)}
                    <span className="h-px flex-1 bg-line" />
                  </span>
                  <ExperienceCard experience={experience} aspect={rhythm.aspect} sizes={rhythm.sizes} />
                </Reveal>
              );
            })}
          </ul>
        )}
        <p className="mt-16 text-sm text-muted">{c.labels.demoRates}</p>
      </section>
    </>
  );
}
