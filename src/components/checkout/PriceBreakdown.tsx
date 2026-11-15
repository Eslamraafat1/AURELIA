"use client";

import { useI18n, useMessages } from "@/i18n";
import { checkoutMessages } from "@/i18n/messages/checkout";
import type { BookingKind, PriceEstimate } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * The one price table used on the stay page, in checkout and on booking tickets. Every row says
 * what it is (unit × nights × rooms, or unit × guests), and the total is labelled as a demo estimate.
 */
export function PriceBreakdown({
  estimate,
  kind,
  title,
  showNote = true,
  className,
}: {
  estimate: PriceEstimate;
  kind: BookingKind;
  /** Name of the room or experience, shown on the first line. */
  title?: string;
  showNote?: boolean;
  className?: string;
}) {
  const { c, money } = useI18n();
  const m = useMessages(checkoutMessages).price;

  return (
    <div className={cn("min-w-0", className)}>
      <dl className="grid gap-3 text-sm">
        {estimate.lines.map((line) => {
          const meta = line.meta ?? {};
          const detail =
            kind === "stay"
              ? [meta.unit !== undefined ? `${money(meta.unit)} ${m.stayUnit}` : null, meta.nights ? c.count.nights(meta.nights) : null, meta.rooms ? c.count.rooms(meta.rooms) : null]
              : [meta.unit !== undefined ? `${money(meta.unit)} ${m.experienceUnit}` : null, meta.guests ? c.count.guests(meta.guests) : null];
          return (
            <div key={line.key} className="flex items-start justify-between gap-4">
              <dt className="min-w-0">
                {title && <span className="block font-medium">{title}</span>}
                <span className="meta block text-muted">{detail.filter(Boolean).join(" × ")}</span>
              </dt>
              <dd className="shrink-0 tabular-nums">{money(line.amount)}</dd>
            </div>
          );
        })}
        <div className="flex items-baseline justify-between gap-4 border-t border-line pt-3">
          <dt className="text-muted">{c.labels.taxes}</dt>
          <dd className="shrink-0 tabular-nums">{money(estimate.taxes)}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-muted">{c.labels.fees}</dt>
          <dd className="shrink-0 tabular-nums">{money(estimate.fees)}</dd>
        </div>
        <div className="flex items-end justify-between gap-4 border-t border-line-strong pt-4">
          <dt>
            <span className="block font-medium">{c.labels.total}</span>
            <span className="meta block text-muted">{kind === "stay" ? m.totalStay : m.totalExperience}</span>
          </dt>
          <dd className="shrink-0 font-display text-3xl tabular-nums">{money(estimate.total)}</dd>
        </div>
      </dl>
      {showNote && (
        <p className="meta mt-4 flex items-start gap-2 text-muted">
          <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
          <span>
            {m.demoNote} {c.labels.demoRates}
          </span>
        </p>
      )}
    </div>
  );
}
