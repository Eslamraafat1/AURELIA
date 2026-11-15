"use client";

import { useMemo, useRef, useState } from "react";
import { LocalMap } from "@/components/map/LocalMap";
import { useI18n, useMessages } from "@/i18n";
import { destinationsMessages } from "@/i18n/messages/destinations";
import type { Destination } from "@/lib/types";
import { cn, formatCoords } from "@/lib/utils";

/**
 * Local highlights as a list and a map that drive each other: choosing a list item activates its
 * pin (and centres the map); choosing a pin highlights the list item and scrolls it into view.
 */
export function HighlightsMap({
  destination,
  layout,
  accent = "text-accent-text",
  activeClassName = "border-accent bg-surface",
  className,
}: {
  destination: Destination;
  /** wide = panoramic map above a grid · split = sticky map beside the list · reverse = list first · intimate = small square map */
  layout: "wide" | "split" | "reverse" | "intimate";
  accent?: string;
  /** Classes for the active list item (border + background). */
  activeClassName?: string;
  className?: string;
}) {
  const { c, tx } = useI18n();
  const m = useMessages(destinationsMessages).detail;
  const [activeId, setActiveId] = useState<string | null>(null);
  const itemRefs = useRef(new Map<string, HTMLLIElement>());
  const name = tx(destination.name);

  const points = useMemo(
    () => destination.highlights.map((poi, i) => ({ id: poi.id, name: tx(poi.name), coords: poi.coords, badge: String(i + 1) })),
    [destination.highlights, tx],
  );

  const selectFromMap = (id: string) => {
    setActiveId(id);
    itemRefs.current.get(id)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const map = (
    <div
      className={cn(
        "relative",
        layout === "wide" && "aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]",
        (layout === "split" || layout === "reverse") && "aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-[min(78svh,46rem)]",
        layout === "intimate" && "aspect-square",
      )}
    >
      <LocalMap points={points} activeId={activeId} onSelect={selectFromMap} center={destination.coords} zoom={11} label={m.mapLabel(name)} />
    </div>
  );

  const notes = (
    <p className="meta mt-3 flex flex-wrap gap-x-4 gap-y-1 text-muted">
      <span>
        {m.centre}:{" "}
        <span dir="ltr" data-latin="mono" className="inline-block text-fg">
          {formatCoords(destination.coords.lat, destination.coords.lng)}
        </span>
      </span>
      <span>{c.map.approx}</span>
      <span>{c.map.tilesNote}</span>
    </p>
  );

  const list = (
    <ol className={cn(layout === "wide" ? "grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3" : "border-b border-line")}>
      {destination.highlights.map((poi, i) => {
        const active = poi.id === activeId;
        return (
          <li
            key={poi.id}
            ref={(el) => {
              if (el) itemRefs.current.set(poi.id, el);
              else itemRefs.current.delete(poi.id);
            }}
            className="scroll-mt-[calc(var(--header-h)+1rem)] border-t border-line"
          >
            <button
              type="button"
              onClick={() => setActiveId(active ? null : poi.id)}
              aria-pressed={active}
              aria-label={m.showOnMap(tx(poi.name))}
              className={cn(
                "grid w-full grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 border-s-2 py-5 pe-3 ps-3 text-start transition-colors duration-300",
                active ? activeClassName : "border-transparent hover:bg-surface/60",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "grid size-8 place-items-center rounded-full border font-mono text-xs transition-colors duration-300",
                  active ? "border-coral bg-coral text-ink" : "border-line-strong text-fg",
                )}
              >
                {i + 1}
              </span>
              <span className="min-w-0">
                <span className={cn("eyebrow block", accent)}>{c.poiKind[poi.kind]}</span>
                <span className="mt-1.5 block font-display text-2xl leading-tight [html[lang=ar]_&]:leading-normal">{tx(poi.name)}</span>
                <span className="mt-2 block text-sm text-muted">{tx(poi.description)}</span>
                <span className="meta mt-2 block text-muted" dir="ltr" data-latin="mono">
                  {formatCoords(poi.coords.lat, poi.coords.lng)}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );

  if (layout === "wide") {
    return (
      <div className={className}>
        {map}
        {notes}
        <div className="mt-8">{list}</div>
      </div>
    );
  }

  const mapFirst = layout === "split";
  const mapSpan = layout === "intimate" ? "lg:col-span-5" : "lg:col-span-7";
  const listSpan = layout === "intimate" ? "lg:col-span-6" : "lg:col-span-5";
  return (
    <div className={cn("grid gap-8 lg:grid-cols-12 lg:gap-10", className)}>
      <div className={cn(mapSpan, mapFirst ? "lg:order-1" : "lg:order-2", !mapFirst && layout === "intimate" && "lg:col-start-8")}>
        <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
          {map}
          {notes}
        </div>
      </div>
      <div className={cn(listSpan, mapFirst ? "lg:order-2" : "lg:order-1")}>{list}</div>
    </div>
  );
}
