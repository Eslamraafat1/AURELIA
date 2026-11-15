"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { DemoBadge, FavoriteButton } from "@/components/ui/controls";
import { Picture } from "@/components/ui/Picture";
import { destinationNumber, getCountry } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { exploreMessages } from "@/i18n/messages/explore";
import type { Destination } from "@/lib/types";
import { cn, formatCoords, pad2 } from "@/lib/utils";

const roundButton =
  "grid size-11 shrink-0 place-items-center rounded-full border border-ivory/30 text-ivory transition-colors duration-300 hover:bg-ivory hover:text-ink disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ivory";

/**
 * The dossier for the selected destination. `dock` fills the stage's side column on wide screens;
 * `sheet` is the compact bottom sheet used everywhere else. Always rendered on a dark surface.
 */
export function DestinationPreview({
  destination,
  position,
  total,
  onStep,
  onClose,
  variant,
}: {
  destination: Destination;
  /** 1-based position within the filtered list. */
  position: number;
  total: number;
  onStep: (direction: -1 | 1) => void;
  onClose: () => void;
  variant: "dock" | "sheet";
}) {
  const { c, tx, money } = useI18n();
  const m = useMessages(exploreMessages);
  const name = tx(destination.name);
  const country = tx(getCountry(destination.countryCode).name);
  const dock = variant === "dock";

  const controls = (
    <div className="flex items-center gap-2">
      <span className="meta me-2 text-ivory/60" dir="ltr" data-latin="mono">
        {m.preview.position(position, total)}
      </span>
      <button type="button" className={roundButton} onClick={() => onStep(-1)} disabled={total < 2} aria-label={m.preview.previous}>
        <ChevronLeft className="flip-rtl size-4" strokeWidth={1.5} />
      </button>
      <button type="button" className={roundButton} onClick={() => onStep(1)} disabled={total < 2} aria-label={m.preview.next}>
        <ChevronRight className="flip-rtl size-4" strokeWidth={1.5} />
      </button>
    </div>
  );

  const close = (
    <button type="button" className={cn(roundButton, "bg-ink/40 backdrop-blur-md")} onClick={onClose} aria-label={m.preview.close}>
      <X className="size-4" strokeWidth={1.5} />
    </button>
  );

  const facts = (
    <dl className={cn("grid gap-x-6 gap-y-4 border-t border-ivory/15 pt-5", dock ? "grid-cols-1" : "grid-cols-2")}>
      <div>
        <dt className="eyebrow text-ivory/55">{m.preview.bestSeasons}</dt>
        <dd className="mt-1.5 text-sm text-ivory/90">{tx(destination.bestSeasons)}</dd>
      </div>
      <div>
        <dt className="eyebrow text-ivory/55">{m.preview.price}</dt>
        <dd className="mt-1.5">
          <span className={cn("font-display tabular-nums", dock ? "text-3xl" : "text-xl")}>
            {money(destination.priceFrom)} – {money(destination.priceTo)}
          </span>
          <span className="meta block text-ivory/60">{c.labels.perPersonPerDay}</span>
        </dd>
      </div>
    </dl>
  );

  const actions = (
    <div className={cn("flex gap-2", dock ? "flex-col" : "flex-col sm:flex-row")}>
      <ButtonLink href={`/destinations/${destination.slug}`} variant="light" arrow className="flex-1">
        {c.actions.exploreDestination}
      </ButtonLink>
      <ButtonLink href={`/plan?destination=${destination.slug}`} variant="light-outline" className="flex-1">
        {c.actions.planTrip}
      </ButtonLink>
    </div>
  );

  if (dock) {
    return (
      <article className="flex min-h-full flex-col">
        <div className="relative aspect-[5/4] shrink-0">
          <Picture image={destination.cover} sizes="26rem" className="absolute inset-0" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink/70" />
          <span className="meta absolute start-5 top-5 text-ivory">N° {pad2(destinationNumber(destination.slug))}</span>
          <div className="absolute end-4 top-4 flex gap-2">
            <FavoriteButton kind="destination" slug={destination.slug} name={name} />
            {close}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-6 p-6 2xl:p-8">
          <div>
            <p className="eyebrow text-coral">
              {country} · {tx(destination.region)}
            </p>
            <h2 className="display mt-3 text-d3">{name}</h2>
            <p className="meta mt-3 text-ivory/65" dir="ltr" data-latin="mono">
              {formatCoords(destination.coords.lat, destination.coords.lng)}
            </p>
          </div>
          <p className="text-[0.95rem] leading-relaxed text-ivory/80">{tx(destination.summary)}</p>
          {facts}
          <DemoBadge className="self-start border-ivory/25 text-ivory/65" />
          <div className="mt-auto flex flex-col gap-5 pt-2">
            {actions}
            <div className="flex items-center justify-end border-t border-ivory/15 pt-4">{controls}</div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col gap-4 p-4 sm:p-5">
      <div className="flex items-start gap-4">
        <div className="relative aspect-[4/5] w-24 shrink-0 sm:w-28">
          <Picture image={destination.cover} sizes="7rem" className="absolute inset-0" />
          <span className="meta absolute start-1.5 top-1.5 bg-ink/60 px-1.5 py-0.5 text-[0.625rem] text-ivory">N° {pad2(destinationNumber(destination.slug))}</span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="eyebrow text-coral">
            {country} · {tx(destination.region)}
          </p>
          <h2 className="display mt-1.5 text-[clamp(1.75rem,7vw,2.5rem)]">{name}</h2>
          <p className="meta mt-1.5 text-ivory/65" dir="ltr" data-latin="mono">
            {formatCoords(destination.coords.lat, destination.coords.lng)}
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2">
          {close}
          <FavoriteButton kind="destination" slug={destination.slug} name={name} />
        </div>
      </div>
      <p className="line-clamp-3 text-sm leading-relaxed text-ivory/80">{tx(destination.summary)}</p>
      {facts}
      {actions}
      <div className="flex items-center justify-between gap-3">
        <span className="meta text-ivory/55">{c.labels.demoPrices}</span>
        {controls}
      </div>
    </article>
  );
}
