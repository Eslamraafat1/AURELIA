"use client";

import { ArrowDown, ArrowUp, Check, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { countryNameOf, IconButton } from "@/components/itinerary/shared";
import { Chip, EmptyState, SearchInput } from "@/components/ui/controls";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { destinations } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { plannerMessages } from "@/i18n/messages/planner";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import type { Continent, Destination } from "@/lib/types";
import { arrayMove, cn, normalize, pad2 } from "@/lib/utils";
import { useStore } from "@/store";
import { draftDestinations } from "./logic";
import { StepHeading, type StepProps } from "./StepHeading";

const haystack = (d: Destination): string => {
  const country = countryNameOf(d);
  return normalize([d.name.en, d.name.ar, d.region.en, d.region.ar, country?.en ?? "", country?.ar ?? ""].join(" "));
};

export function DestinationStep({ focusHeading, announce }: StepProps) {
  const { c, tx } = useI18n();
  const m = useMessages(plannerMessages);
  const draft = useStore((s) => s.draft);
  const patchDraft = useStore((s) => s.patchDraft);
  const [query, setQuery] = useState("");
  const [continent, setContinent] = useState<Continent | null>(null);

  const chosen = draftDestinations(draft);
  const chosenSlugs = chosen.map((d) => d.slug);

  const continents = useMemo(() => {
    const seen: Continent[] = [];
    for (const d of destinations) if (!seen.includes(d.continent)) seen.push(d.continent);
    return seen;
  }, []);

  const index = useMemo(() => destinations.map((d) => ({ destination: d, text: haystack(d) })), []);
  const needle = normalize(query);
  const visible = index.filter(({ destination, text }) => (!continent || destination.continent === continent) && (!needle || text.includes(needle))).map((x) => x.destination);

  const setRoute = (slugs: string[]) => patchDraft({ destinationSlugs: slugs });

  const toggle = (destination: Destination) => {
    const name = tx(destination.name);
    if (chosenSlugs.includes(destination.slug)) {
      setRoute(chosenSlugs.filter((s) => s !== destination.slug));
      announce(m.destination.removed(name));
    } else {
      setRoute([...chosenSlugs, destination.slug]);
      announce(m.destination.added(name));
    }
  };

  const move = (from: number, direction: -1 | 1) => {
    const to = from + direction;
    if (to < 0 || to >= chosenSlugs.length) return;
    setRoute(arrayMove(chosenSlugs, from, to));
    announce(m.destination.moved(tx(chosen[from].name), to + 1, chosenSlugs.length));
  };

  return (
    <div>
      <StepHeading index={0} title={m.destination.heading} lead={m.destination.lead} focus={focusHeading} />

      {/* Selected route */}
      <section aria-labelledby="planner-route-heading" className="mb-10 border border-line bg-elevated p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 id="planner-route-heading" className="eyebrow text-muted">
            {m.destination.routeHeading}
          </h3>
          <p className="meta text-muted">{c.count.destinations(chosen.length)}</p>
        </div>
        {chosen.length === 0 ? (
          <p className="mt-4 text-muted">{m.destination.routeEmpty}</p>
        ) : (
          <ol className="mt-4 divide-y divide-line">
            <AnimatePresence initial={false}>
              {chosen.map((destination, i) => {
                const name = tx(destination.name);
                const country = countryNameOf(destination);
                return (
                  <motion.li
                    key={destination.slug}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: DURATION.fast, ease: EASE_EXPO }}
                    className="flex items-center gap-3 py-3"
                  >
                    <span className="meta w-7 shrink-0 text-accent-text" aria-label={m.destination.stop(i + 1)}>
                      {pad2(i + 1)}
                    </span>
                    <Picture image={destination.cover} sizes="56px" decorative className="hidden size-14 shrink-0 min-[420px]:block" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-xl leading-tight [html[lang=ar]_&]:leading-normal">{name}</p>
                      {country && <p className="meta truncate text-muted">{tx(country)}</p>}
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <IconButton label={m.destination.moveEarlier(name)} disabled={i === 0} onClick={() => move(i, -1)}>
                        <ArrowUp className="size-4" strokeWidth={1.5} />
                      </IconButton>
                      <IconButton label={m.destination.moveLater(name)} disabled={i === chosen.length - 1} onClick={() => move(i, 1)}>
                        <ArrowDown className="size-4" strokeWidth={1.5} />
                      </IconButton>
                      <IconButton label={m.destination.remove(name)} onClick={() => toggle(destination)}>
                        <X className="size-4" strokeWidth={1.5} />
                      </IconButton>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>
        )}
      </section>

      {/* Search + filters */}
      <div className="grid gap-5">
        <SearchInput value={query} onChange={setQuery} label={m.destination.searchLabel} placeholder={m.destination.searchPlaceholder} />
        <div role="group" aria-label={m.destination.filterLabel} className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] flex gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] lg:mx-0 lg:flex-wrap lg:px-0">
          <Chip active={continent === null} onClick={() => setContinent(null)}>
            {c.labels.all}
          </Chip>
          {continents.map((value) => (
            <Chip key={value} active={continent === value} onClick={() => setContinent(continent === value ? null : value)}>
              {c.continent[value]}
            </Chip>
          ))}
        </div>
        <p className="meta text-muted" role="status" aria-live="polite">
          {m.destination.shown(visible.length)}
        </p>
      </div>

      {/* Tiles */}
      {visible.length === 0 ? (
        <EmptyState
          className="mt-6"
          title={c.labels.noResults}
          body={c.labels.noResultsHint}
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setContinent(null);
              }}
            >
              {m.destination.clearFilters}
            </Button>
          }
        />
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 md:grid-cols-3">
          {visible.map((destination) => {
            const selected = chosenSlugs.includes(destination.slug);
            const position = chosenSlugs.indexOf(destination.slug) + 1;
            const country = countryNameOf(destination);
            return (
              <li key={destination.slug}>
                <button type="button" aria-pressed={selected} onClick={() => toggle(destination)} className="group block w-full text-start">
                  <span className={cn("relative block overflow-hidden outline outline-2 -outline-offset-2 transition-[outline-color] duration-300", selected ? "outline-accent" : "outline-transparent")}>
                    <Picture
                      image={destination.cover}
                      sizes="(min-width: 1024px) 20vw, (min-width: 768px) 30vw, 46vw"
                      decorative
                      className="aspect-[4/5]"
                      imgClassName="transition-transform duration-[1.6s] ease-expo group-hover:scale-[1.05]"
                    />
                    <span aria-hidden className={cn("absolute inset-0 transition-colors duration-500", selected ? "bg-ink/45" : "bg-gradient-to-t from-ink/55 via-transparent to-transparent")} />
                    <span
                      aria-hidden
                      className={cn(
                        "absolute end-3 top-3 grid size-9 place-items-center rounded-full border font-mono text-xs transition-all duration-500 ease-expo",
                        selected ? "border-coral bg-coral text-ink" : "border-ivory/60 bg-ink/30 text-ivory opacity-0 backdrop-blur-sm group-hover:opacity-100 group-focus-visible:opacity-100",
                      )}
                    >
                      {selected ? pad2(position) : <Check className="size-4" strokeWidth={1.5} />}
                    </span>
                    {selected && (
                      <span className="eyebrow absolute bottom-3 start-3 bg-ivory px-2 py-1 text-ink">
                        {m.destination.selected} · {m.destination.stop(position)}
                      </span>
                    )}
                  </span>
                  <span className="mt-3 block font-display text-xl leading-tight sm:text-2xl [html[lang=ar]_&]:leading-normal">{tx(destination.name)}</span>
                  <span className="meta mt-1 block text-muted">
                    {country ? `${tx(country)} · ` : ""}
                    {tx(destination.region)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
