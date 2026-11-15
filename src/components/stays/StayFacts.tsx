"use client";

import { Users } from "lucide-react";
import { useI18n, useMessages } from "@/i18n";
import { staysMessages } from "@/i18n/messages/stays";
import type { Accommodation } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AMENITY_ICON } from "./shared";

export interface ListingEstimate {
  nights: number;
  /** USD, whole stay including demo taxes and fees. */
  total: number;
}

/**
 * The supporting facts shown beside (feature rows) or beneath (pairs) a `StayCard` in the listing:
 * capacity, key amenities, the editorial rating label and — once dates are chosen — a demo estimate.
 */
export function StayFacts({
  stay,
  estimate,
  variant = "strip",
  index,
  className,
}: {
  stay: Accommodation;
  estimate: ListingEstimate | null;
  variant?: "aside" | "strip";
  /** Editorial number shown on feature rows. */
  index?: string;
  className?: string;
}) {
  const { c, tx, money } = useI18n();
  const m = useMessages(staysMessages).index.card;
  const amenities = stay.amenities.slice(0, variant === "aside" ? 4 : 3);

  return (
    <div className={cn("min-w-0", variant === "aside" ? "flex h-full flex-col" : "mt-4 border-t border-line pt-4", className)}>
      {variant === "aside" && (
        <>
          {index && <p className="meta text-accent-text">{index}</p>}
          <p className="mt-3 font-display text-2xl leading-snug [html[lang=ar]_&]:leading-normal">{tx(stay.tagline)}</p>
          <p className="mt-4 text-sm text-muted">{tx(stay.ratingLabel)}</p>
        </>
      )}

      <ul className={cn("flex flex-wrap gap-x-5 gap-y-2 text-sm", variant === "aside" && "mt-6 flex-col border-t border-line pt-5")}>
        <li className="inline-flex items-center gap-2">
          <Users aria-hidden className="size-4 shrink-0 text-muted" strokeWidth={1.5} />
          {m.hosts(stay.maxGuests)}
        </li>
        {amenities.map((amenity) => {
          const Icon = AMENITY_ICON[amenity];
          return (
            <li key={amenity} className="inline-flex items-center gap-2">
              <Icon aria-hidden className="size-4 shrink-0 text-muted" strokeWidth={1.5} />
              {c.amenity[amenity]}
            </li>
          );
        })}
      </ul>

      {variant === "strip" && <p className="mt-3 text-sm text-muted">{tx(stay.ratingLabel)}</p>}

      {estimate && (
        <div className={cn("border border-line bg-surface/50 p-4", variant === "aside" ? "mt-6" : "mt-4")}>
          <p className="meta flex items-center gap-2 text-muted">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {m.estimate} · {c.count.nights(estimate.nights)}
          </p>
          <p className="mt-1.5">
            <span className="font-display text-2xl tabular-nums">{money(estimate.total)}</span>
            <span className="meta ms-2 text-muted">{m.estimateTotal}</span>
          </p>
          <p className="meta mt-1.5 text-muted">{m.estimateNote}</p>
        </div>
      )}
    </div>
  );
}
