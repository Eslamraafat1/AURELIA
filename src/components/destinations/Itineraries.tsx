"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { TextLink } from "@/components/ui/Button";
import { useI18n, useMessages } from "@/i18n";
import { destinationsMessages } from "@/i18n/messages/destinations";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import type { Destination, SuggestedItinerary } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";

function Outline({ itinerary, slug, accent, columns }: { itinerary: SuggestedItinerary; slug: string; accent: string; columns?: boolean }) {
  const { tx } = useI18n();
  const m = useMessages(destinationsMessages).detail;
  // One line per day when the counts agree; otherwise the lines are phases of the route.
  const perDay = itinerary.outline.length === itinerary.days;
  return (
    <div>
      <p className="max-w-2xl text-lead text-muted">{tx(itinerary.summary)}</p>
      <ol className={cn("mt-8 border-b border-line", columns && "lg:grid lg:grid-cols-2 lg:gap-x-12")}>
        {itinerary.outline.map((line, i) => (
          <li key={i} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 border-t border-line py-4 sm:grid-cols-[7rem_minmax(0,1fr)]">
            <span className={cn("meta pt-0.5", accent)}>{perDay ? m.day(pad2(i + 1)) : m.step(pad2(i + 1))}</span>
            <span>{tx(line)}</span>
          </li>
        ))}
      </ol>
      <TextLink href={`/plan?destination=${slug}`} className="mt-6">
        {m.useItinerary}
      </TextLink>
    </div>
  );
}

/** Suggested itineraries as tabs (keyboard: arrow keys, Home/End) or as an accordion. */
export function Itineraries({
  destination,
  variant,
  accent = "text-accent-text",
  className,
}: {
  destination: Destination;
  variant: "tabs" | "accordion";
  accent?: string;
  className?: string;
}) {
  const { c, tx, rtl } = useI18n();
  const id = useId();
  const list = destination.suggestedItineraries;
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  if (!list.length) return null;

  if (variant === "accordion") {
    return (
      <div className={cn("border-b border-line-strong", className)}>
        {list.map((itinerary, i) => {
          const expanded = open === i;
          return (
            <div key={i} className="border-t border-line-strong">
              <h3>
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={`${id}-panel-${i}`}
                  id={`${id}-header-${i}`}
                  onClick={() => setOpen(expanded ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-start"
                >
                  <span className="min-w-0">
                    <span className={cn("eyebrow block", accent)}>{c.count.days(itinerary.days)}</span>
                    <span className="display mt-2 block text-d4">{tx(itinerary.title)}</span>
                  </span>
                  <span aria-hidden className={cn("grid size-11 shrink-0 place-items-center rounded-full border border-line-strong transition-transform duration-500 ease-expo", expanded && "rotate-45")}>
                    <Plus className="size-4" strokeWidth={1.5} />
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.div
                    id={`${id}-panel-${i}`}
                    role="region"
                    aria-labelledby={`${id}-header-${i}`}
                    className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: DURATION.base, ease: EASE_EXPO }}
                  >
                    <div className="pb-8">
                      <Outline itinerary={itinerary} slug={destination.slug} accent={accent} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    );
  }

  const current = Math.min(active, list.length - 1);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const forward = rtl ? "ArrowLeft" : "ArrowRight";
    const backward = rtl ? "ArrowRight" : "ArrowLeft";
    let next = current;
    if (event.key === forward) next = (current + 1) % list.length;
    else if (event.key === backward) next = (current - 1 + list.length) % list.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = list.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className={className}>
      <div role="tablist" aria-orientation="horizontal" onKeyDown={onKeyDown} className="no-scrollbar flex gap-8 overflow-x-auto border-b border-line-strong">
        {list.map((itinerary, i) => {
          const selected = i === current;
          return (
            <button
              key={i}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={selected}
              aria-controls={`${id}-tabpanel-${i}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn("relative shrink-0 pb-4 pt-2 text-start transition-colors duration-300", selected ? "text-fg" : "text-muted hover:text-fg")}
            >
              <span className={cn("eyebrow block", selected ? accent : "")}>{c.count.days(itinerary.days)}</span>
              <span className="mt-1.5 block font-display text-2xl leading-tight [html[lang=ar]_&]:leading-normal sm:text-3xl">{tx(itinerary.title)}</span>
              {selected && <motion.span layoutId={`${id}-underline`} aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 bg-accent" transition={{ duration: DURATION.fast, ease: EASE_EXPO }} />}
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current}
          role="tabpanel"
          id={`${id}-tabpanel-${current}`}
          aria-labelledby={`${id}-tab-${current}`}
          tabIndex={0}
          className="pt-8"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION.fast, ease: EASE_EXPO }}
        >
          <Outline itinerary={list[current]} slug={destination.slug} accent={accent} columns />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
