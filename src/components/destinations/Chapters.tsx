"use client";

import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState, type ComponentType } from "react";
import { DestinationPoster } from "@/components/cards";
import { FavoriteButton } from "@/components/ui/controls";
import { Picture } from "@/components/ui/Picture";
import { MaskReveal, Reveal } from "@/components/ui/Reveal";
import { destinationNumber, destinationsByGroup, getCountry } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { destinationsMessages } from "@/i18n/messages/destinations";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import type { Destination, DestinationGroup } from "@/lib/types";
import { cn, formatCoords, pad2 } from "@/lib/utils";
import { DestinationTile } from "./DestinationTile";
import { Grain } from "./Grain";

export const CHAPTER_ORDER: DestinationGroup[] = ["mediterranean", "far-east", "wild", "desert", "hidden"];

interface ChapterProps {
  items: Destination[];
  number: string;
  group: DestinationGroup;
  onOnly: () => void;
}

function ChapterHeader({
  group,
  number,
  count,
  onOnly,
  accent = "text-accent-text",
  className,
  stacked = false,
}: {
  group: DestinationGroup;
  number: string;
  count: number;
  onOnly: () => void;
  accent?: string;
  className?: string;
  /** Title above the description (for narrow columns) instead of side by side. */
  stacked?: boolean;
}) {
  const { c } = useI18n();
  const m = useMessages(destinationsMessages).index;
  return (
    <header className={cn("grid gap-6", !stacked && "md:grid-cols-12 md:items-end", className)}>
      <div className={cn(!stacked && "md:col-span-8")}>
        <p className="eyebrow flex flex-wrap items-center gap-x-4 gap-y-1">
          <span className={accent}>{m.chapter(number)}</span>
          <span aria-hidden className="h-px w-10 bg-line-strong" />
          <span className="text-muted">{m.places(count)}</span>
        </p>
        <h2 id={`chapter-${group}`} className={cn("display mt-5 break-words uppercase", stacked ? "text-d3" : "text-[clamp(2.1rem,7.4vw,7.75rem)]")}>
          {c.group[group]}
        </h2>
      </div>
      <div className={cn(!stacked && "md:col-span-4 md:pb-3")}>
        <p className="max-w-md text-muted">{m.chapterLine[group]}</p>
        <button type="button" onClick={onOnly} className="label-caps group/only mt-4 inline-flex min-h-11 items-center gap-2.5 text-fg">
          <span className="link-line pb-1">{m.onlyThis}</span>
          <ArrowUpRight aria-hidden className="flip-rtl size-4 transition-transform duration-500 ease-expo group-hover/only:-translate-y-0.5 group-hover/only:translate-x-0.5" strokeWidth={1.5} />
        </button>
      </div>
    </header>
  );
}

/* ───────────── 01 · The Mediterranean — airy, horizon-wide, staggered terraces ───────────── */

function Mediterranean({ items, number, group, onOnly }: ChapterProps) {
  const [lead, ...rest] = items;
  const offsets = ["", "md:mt-20", "md:mt-40"];
  const aspects = ["aspect-[4/5]", "aspect-[3/4]", "aspect-[4/5]"];
  return (
    <section aria-labelledby={`chapter-${group}`} className="section-y">
      <div className="container-x">
        <ChapterHeader group={group} number={number} count={items.length} onOnly={onOnly} accent="text-sky-text" />
      </div>
      {/* A horizon: the lead image runs edge to edge. */}
      <MaskReveal className="mt-10 md:mt-16">
        <DestinationPoster destination={lead} sizes="100vw" className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]" titleClassName="text-d2" />
      </MaskReveal>
      <div className="container-x">
        <div className="mt-3 flex items-center justify-between gap-4 border-b border-line pb-3">
          <span className="meta text-muted" dir="ltr" data-latin="mono">
            {formatCoords(lead.coords.lat, lead.coords.lng)}
          </span>
          <span aria-hidden className="h-px flex-1 bg-sky/60" />
          <span className="meta text-sky-text">{pad2(1)} / {pad2(items.length)}</span>
        </div>
        {rest.length > 0 && (
          <div className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] mt-10 flex snap-x gap-4 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] md:mx-0 md:mt-16 md:grid md:grid-cols-12 md:gap-8 md:overflow-visible md:px-0">
            {rest.map((d, i) => (
              <Reveal key={d.slug} delay={i * 0.08} className={cn("w-[72vw] shrink-0 snap-start md:col-span-4 md:w-auto", offsets[i % offsets.length])}>
                <DestinationTile destination={d} aspect={aspects[i % aspects.length]} accentClassName="text-sky-text" lineClassName="bg-sky" sizes="(min-width: 768px) 32vw, 72vw" />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* ───────────── 02 · The Far East — strict grid, vertical rhythm, gold ───────────── */

function FarEast({ items, number, group, onOnly }: ChapterProps) {
  return (
    <section aria-labelledby={`chapter-${group}`} className="border-y border-line bg-elevated">
      <div className="container-x section-y grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <ChapterHeader group={group} number={number} count={items.length} onOnly={onOnly} accent="text-gold-text" stacked />
            <ol className="mt-10 hidden border-t border-line lg:block">
              {items.map((d) => (
                <ItemLine key={d.slug} destination={d} />
              ))}
            </ol>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 lg:col-span-7 lg:col-start-6 lg:gap-y-20">
          {items.map((d, i) => (
            <Reveal key={d.slug} delay={(i % 2) * 0.1} className={cn(i % 2 === 1 && "mt-16 lg:mt-32")}>
              <DestinationTile
                destination={d}
                aspect="aspect-[3/4]"
                accentClassName="text-gold-text"
                lineClassName="bg-gold"
                titleClassName="text-[clamp(1.5rem,2.7vw,2.6rem)]"
                sizes="(min-width: 1024px) 28vw, 50vw"
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ItemLine({ destination }: { destination: Destination }) {
  const { tx } = useI18n();
  return (
    <li className="flex items-baseline justify-between gap-4 border-b border-line py-3">
      <span className="flex items-baseline gap-3">
        <span className="meta text-gold-text">{pad2(destinationNumber(destination.slug))}</span>
        <Link href={`/destinations/${destination.slug}`} className="link-line pb-0.5 text-sm">
          {tx(destination.name)}
        </Link>
      </span>
      <span className="meta text-muted" dir="ltr" data-latin="mono">
        {formatCoords(destination.coords.lat, destination.coords.lng)}
      </span>
    </li>
  );
}

/* ───────────── 03 · The Wild — dark band, huge type, a rail of landscapes ───────────── */

function Wild({ items, number, group, onOnly }: ChapterProps) {
  const m = useMessages(destinationsMessages).index;
  const { c, tx, money } = useI18n();
  return (
    <section aria-labelledby={`chapter-${group}`} data-theme="dark" className="section-y overflow-hidden bg-ink text-fg [contain:paint]">
      <div className="container-x">
        <ChapterHeader group={group} number={number} count={items.length} onOnly={onOnly} accent="text-coral" />
      </div>
      <ul className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-2 md:mt-16 md:gap-6" style={{ scrollPaddingInline: "clamp(1.25rem,4vw,4rem)" }}>
        {items.map((d, i) => (
          <li key={d.slug} className="w-[84vw] shrink-0 snap-start md:w-[62vw] xl:w-[46vw]">
            <DestinationPoster destination={d} sizes="(min-width: 1280px) 46vw, (min-width: 768px) 62vw, 84vw" className="aspect-[4/5] sm:aspect-[16/11]" titleClassName="text-d2" />
            <div className="mt-4 grid grid-cols-2 gap-4 border-t border-line pt-4 text-sm sm:grid-cols-3">
              <p className="meta text-muted" dir="ltr" data-latin="mono">
                {formatCoords(d.coords.lat, d.coords.lng)}
              </p>
              <p className="meta text-muted">
                {c.climate[d.climate]} · {c.adventureLevel[d.adventureLevel]}
              </p>
              <p className="meta col-span-2 text-muted sm:col-span-1 sm:text-end">
                {m.dailyFrom} <span className="text-fg">{money(d.priceFrom)}</span>
              </p>
            </div>
            <p className="mt-3 max-w-xl text-sm text-muted">{tx(d.summary)}</p>
            <span className="sr-only">
              {pad2(i + 1)} / {pad2(items.length)}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────────── 04 · The Desert Collection — warm textured surface, intimate crops ───────────── */

function Desert({ items, number, group, onOnly }: ChapterProps) {
  // Deliberately uneven: small squares and portraits, set off-axis.
  const slots = [
    { wrap: "col-span-2 md:col-span-5", aspect: "aspect-[5/4] md:aspect-[4/5]", title: "text-d3" },
    { wrap: "md:col-span-3 md:col-start-7 md:mt-40", aspect: "aspect-square", title: "text-[clamp(1.4rem,2.2vw,2.2rem)]" },
    { wrap: "mt-10 md:col-span-3 md:col-start-10 md:mt-10", aspect: "aspect-[3/4]", title: "text-[clamp(1.4rem,2.2vw,2.2rem)]" },
    { wrap: "md:col-span-4 md:col-start-2 md:mt-10", aspect: "aspect-square", title: "text-[clamp(1.4rem,2.4vw,2.4rem)]" },
    { wrap: "mt-10 md:col-span-5 md:col-start-7 md:mt-28", aspect: "aspect-[3/4] md:aspect-[5/4]", title: "text-[clamp(1.4rem,2.6vw,2.6rem)]" },
  ];
  return (
    <section aria-labelledby={`chapter-${group}`} className="relative isolate bg-surface">
      <Grain />
      <div className="container-x section-y">
        <ChapterHeader group={group} number={number} count={items.length} onOnly={onOnly} accent="text-accent-text" />
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-20 md:grid-cols-12 md:gap-x-8 md:gap-y-0">
          {items.map((d, i) => {
            const slot = slots[i % slots.length];
            return (
              <Reveal key={d.slug} delay={(i % 3) * 0.08} className={slot.wrap}>
                <DestinationTile
                  destination={d}
                  aspect={slot.aspect}
                  titleClassName={slot.title}
                  summary={i === 0}
                  accentClassName="text-accent-text"
                  lineClassName="bg-coral"
                  sizes={i === 0 ? "(min-width: 768px) 40vw, 100vw" : "(min-width: 768px) 30vw, 50vw"}
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ───────────── 05 · The Hidden Collection — a typographic index that reveals its pictures ───────────── */

function Hidden({ items, number, group, onOnly }: ChapterProps) {
  const { tx } = useI18n();
  const [active, setActive] = useState(0);
  const current = items[Math.min(active, items.length - 1)];
  return (
    <section aria-labelledby={`chapter-${group}`} data-theme="dark" className="bg-forest text-fg">
      <div className="container-x section-y">
        <ChapterHeader group={group} number={number} count={items.length} onOnly={onOnly} accent="text-gold" />
        <div className="mt-10 grid gap-8 md:mt-16 lg:grid-cols-12">
          <ul className="border-b border-line lg:col-span-7">
            {items.map((d, i) => {
              const name = tx(d.name);
              return (
                <li
                  key={d.slug}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={cn("group relative border-t border-line py-6 transition-opacity duration-500 lg:py-8", i !== active && "lg:opacity-55 lg:hover:opacity-100")}
                >
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden lg:hidden">
                    <Picture image={d.cover} decorative sizes="100vw" className="absolute inset-0" />
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
                        <span className="text-gold">N° {pad2(destinationNumber(d.slug))}</span>
                        <span>
                          {tx(getCountry(d.countryCode).name)} · {tx(d.region)}
                        </span>
                      </p>
                      <h3 className="display mt-3 text-d2 transition-transform duration-700 ease-expo lg:group-hover:translate-x-3 lg:rtl:group-hover:-translate-x-3">
                        <Link href={`/destinations/${d.slug}`} className="after:absolute after:inset-0">
                          {name}
                        </Link>
                      </h3>
                      <p className="mt-3 max-w-lg text-sm text-muted">{tx(d.tagline)}</p>
                      <p className="meta mt-2 text-muted" dir="ltr" data-latin="mono">
                        {formatCoords(d.coords.lat, d.coords.lng)}
                      </p>
                    </div>
                    <FavoriteButton kind="destination" slug={d.slug} name={name} variant="inline" className="relative z-10" />
                  </div>
                </li>
              );
            })}
          </ul>
          {/* The frame follows whichever line is hovered or focused. */}
          <div aria-hidden className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <div className="sticky top-[calc(var(--header-h)+2.5rem)]">
              <div className="relative aspect-[3/4] overflow-hidden bg-ink">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={current.slug}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: DURATION.slow, ease: EASE_EXPO }}
                  >
                    <Picture image={current.cover} decorative sizes="33vw" className="absolute inset-0" />
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="meta mt-3 flex justify-between text-muted">
                <span>{tx(current.name)}</span>
                <span>
                  {pad2(Math.min(active, items.length - 1) + 1)} / {pad2(items.length)}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const LAYOUTS: Record<DestinationGroup, ComponentType<ChapterProps>> = {
  mediterranean: Mediterranean,
  "far-east": FarEast,
  wild: Wild,
  desert: Desert,
  hidden: Hidden,
};

/** The five collections, each with its own layout rhythm. */
export function Chapters({ onOnly }: { onOnly: (group: DestinationGroup) => void }) {
  return (
    <>
      {CHAPTER_ORDER.map((group, i) => {
        const items = destinationsByGroup(group);
        if (!items.length) return null;
        const Layout = LAYOUTS[group];
        return <Layout key={group} group={group} number={pad2(i + 1)} items={items} onOnly={() => onOnly(group)} />;
      })}
    </>
  );
}
