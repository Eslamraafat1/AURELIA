"use client";

import { X } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { DestinationCard } from "@/components/cards";
import { CHAPTER_ORDER, Chapters } from "@/components/destinations/Chapters";
import { FeaturedComposition } from "@/components/destinations/FeaturedComposition";
import { Button } from "@/components/ui/Button";
import { Chip, DemoBadge, EmptyState, SearchInput, Select } from "@/components/ui/controls";
import { PageIntro } from "@/components/ui/Hero";
import { destinations, getCountry } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { destinationsMessages } from "@/i18n/messages/destinations";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import type { Destination, DestinationGroup, Feeling, Interest } from "@/lib/types";
import { cn, normalize } from "@/lib/utils";

const FEELINGS: Feeling[] = ["stillness", "adventure", "culture", "sun", "nature"];
const INTERESTS: Interest[] = ["nature", "culture", "beaches", "architecture", "food", "wellness"];
type Sort = "editorial" | "name" | "price-low" | "price-high";
const SORTS: Sort[] = ["editorial", "name", "price-low", "price-high"];

const CONTINENT_COUNT = new Set(destinations.map((d) => d.continent)).size;

const rail = "no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] flex gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0";

export function DestinationsView({ initialGroup, initialFeeling, initialQuery }: { initialGroup?: string; initialFeeling?: string; initialQuery?: string }) {
  const { c, locale } = useI18n();
  const m = useMessages(destinationsMessages).index;

  const [query, setQuery] = useState(() => (initialQuery ?? "").slice(0, 80));
  const [group, setGroup] = useState<DestinationGroup | null>(() => CHAPTER_ORDER.find((g) => g === initialGroup) ?? null);
  const [feelings, setFeelings] = useState<Feeling[]>(() => FEELINGS.filter((f) => f === initialFeeling));
  const [interests, setInterests] = useState<Interest[]>([]);
  const [sort, setSort] = useState<Sort>("editorial");

  const active = query.trim() !== "" || group !== null || feelings.length > 0 || interests.length > 0 || sort !== "editorial";

  const results = useMemo(() => {
    const needle = normalize(query);
    const haystack = (d: Destination) => {
      const country = getCountry(d.countryCode).name;
      return normalize(
        [d.name.en, d.name.ar, country.en, country.ar, d.region.en, d.region.ar, d.tagline.en, d.tagline.ar, d.summary.en, d.summary.ar, d.slug].join(" "),
      );
    };
    const list = destinations.filter(
      (d) =>
        (group === null || d.group === group) &&
        (feelings.length === 0 || feelings.some((f) => d.feelings.includes(f))) &&
        (interests.length === 0 || interests.some((i) => d.interests.includes(i))) &&
        (needle === "" || haystack(d).includes(needle)),
    );
    if (sort === "name") return [...list].sort((a, b) => a.name[locale].localeCompare(b.name[locale], locale));
    if (sort === "price-low") return [...list].sort((a, b) => a.priceFrom - b.priceFrom);
    if (sort === "price-high") return [...list].sort((a, b) => b.priceFrom - a.priceFrom);
    return list;
  }, [query, group, feelings, interests, sort, locale]);

  const clear = () => {
    setQuery("");
    setGroup(null);
    setFeelings([]);
    setInterests([]);
    setSort("editorial");
  };

  const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  const showChapter = (next: DestinationGroup) => {
    setGroup(next);
    document.getElementById("destination-finder")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const sortLabel: Record<Sort, string> = { editorial: m.sort.editorial, name: m.sort.name, "price-low": m.sort.priceLow, "price-high": m.sort.priceHigh };

  return (
    <>
      <PageIntro
        eyebrow={m.eyebrow}
        title={m.title}
        lead={m.lead}
        titleClassName="text-d1"
        aside={
          <p className="meta flex flex-wrap gap-x-6 gap-y-1 text-muted">
            <span>{m.total(destinations.length)}</span>
            <span>{m.continents(CONTINENT_COUNT)}</span>
          </p>
        }
      />

      {/* ── Finder ── */}
      <section id="destination-finder" aria-label={m.toolbar} className="container-x scroll-mt-[calc(var(--header-h)+1rem)] pb-4">
        <div className="grid gap-x-8 gap-y-5 border-y border-line py-6 md:grid-cols-12 md:items-end">
          <SearchInput value={query} onChange={setQuery} label={m.searchLabel} placeholder={m.searchPlaceholder} className="md:col-span-8" />
          <Select label={m.sort.label} value={sort} onChange={(event) => setSort(event.target.value as Sort)} className="md:col-span-4">
            {SORTS.map((s) => (
              <option key={s} value={s}>
                {sortLabel[s]}
              </option>
            ))}
          </Select>
        </div>

        <div className="grid gap-x-8 gap-y-5 py-6 md:grid-cols-12">
          <div role="group" aria-labelledby="filter-chapter" className="min-w-0 md:col-span-12">
            <p id="filter-chapter" className="eyebrow mb-3 text-muted">
              {m.chapterFilter}
            </p>
            <div className={rail}>
              <Chip active={group === null} onClick={() => setGroup(null)}>
                {m.allChapters}
              </Chip>
              {CHAPTER_ORDER.map((g) => (
                <Chip key={g} active={group === g} onClick={() => setGroup(group === g ? null : g)} count={destinations.filter((d) => d.group === g).length}>
                  {c.group[g]}
                </Chip>
              ))}
            </div>
          </div>
          <div role="group" aria-labelledby="filter-feeling" className="min-w-0 md:col-span-6">
            <p id="filter-feeling" className="eyebrow mb-3 text-muted">
              {m.feelingFilter}
            </p>
            <div className={rail}>
              {FEELINGS.map((f) => (
                <Chip key={f} active={feelings.includes(f)} onClick={() => setFeelings((list) => toggle(list, f))}>
                  {c.feeling[f]}
                </Chip>
              ))}
            </div>
          </div>
          <div role="group" aria-labelledby="filter-interest" className="min-w-0 md:col-span-6">
            <p id="filter-interest" className="eyebrow mb-3 text-muted">
              {m.interestFilter}
            </p>
            <div className={rail}>
              {INTERESTS.map((i) => (
                <Chip key={i} active={interests.includes(i)} onClick={() => setInterests((list) => toggle(list, i))}>
                  {c.interest[i]}
                </Chip>
              ))}
            </div>
          </div>
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {active ? m.found(results.length) : m.total(destinations.length)}
        </p>
      </section>

      {active ? (
        <motion.section
          key="results"
          aria-labelledby="results-title"
          className="container-x pb-24 pt-6 md:pb-36"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.base, ease: EASE_EXPO }}
        >
          <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-line pb-6">
            <div>
              <p className="eyebrow mb-3 text-accent-text">{m.resultsTitle}</p>
              <h2 id="results-title" className="display text-d3">
                {m.found(results.length)}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <DemoBadge />
              <button type="button" onClick={clear} className="label-caps inline-flex min-h-11 items-center gap-2 text-fg hover:text-accent-text">
                <X aria-hidden className="size-4" strokeWidth={1.5} />
                <span className="link-line pb-1">{m.clear}</span>
              </button>
            </div>
          </header>

          {results.length === 0 ? (
            <EmptyState className="mt-12" title={m.emptyTitle} body={m.emptyBody} action={<Button onClick={clear}>{c.actions.clearAll}</Button>} />
          ) : (
            <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((d, i) => (
                <motion.li
                  key={d.slug}
                  layout="position"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: DURATION.base, delay: Math.min(i, 8) * 0.04, ease: EASE_EXPO }}
                  className={cn(i % 3 === 1 && "lg:mt-14")}
                >
                  <DestinationCard destination={d} priority={i < 3} />
                  <p className="meta mt-3 text-muted">
                    {c.group[d.group]} · {d.interests.map((interest) => c.interest[interest]).join(" · ")}
                  </p>
                </motion.li>
              ))}
            </ul>
          )}
        </motion.section>
      ) : (
        <motion.div key="chapters" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: DURATION.base }}>
          <FeaturedComposition />
          <Chapters onOnly={showChapter} />
        </motion.div>
      )}
    </>
  );
}
