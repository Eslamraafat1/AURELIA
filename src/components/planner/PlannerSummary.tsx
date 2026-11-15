"use client";

import type { ReactNode } from "react";
import { AnimatedMoney } from "@/components/itinerary/shared";
import { DemoBadge } from "@/components/ui/controls";
import { useI18n, useMessages } from "@/i18n";
import { plannerMessages } from "@/i18n/messages/planner";
import { cn, pad2 } from "@/lib/utils";
import { usePlannerFigures } from "./figures";

/** Live read-out of the draft: selections and the running estimate. Side panel and mobile sheet. */
export function PlannerSummary({ className, headingId }: { className?: string; headingId: string }) {
  const { c, tx, dateRange, date, money } = useI18n();
  const m = useMessages(plannerMessages);
  const { draft, destinations, nights, days, estimate, party, budgetTotal, budgetPerPerson, hasEstimate } = usePlannerFigures();
  const { travelers } = draft;
  const empty = <span className="text-muted">{m.summary.empty}</span>;

  const row = (label: string, value: ReactNode) => (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 py-3">
      <dt className="eyebrow pt-1 text-muted">{label}</dt>
      <dd className="min-w-0 text-[0.95rem]">{value}</dd>
    </div>
  );

  return (
    <section aria-labelledby={headingId} className={cn("text-fg", className)}>
      <h2 id={headingId} className="eyebrow flex items-center gap-3 text-muted">
        <span aria-hidden className="h-px w-8 bg-accent" />
        {m.summary.title}
      </h2>
      <dl className="mt-4 divide-y divide-line border-y border-line">
        {row(
          m.summary.route,
          destinations.length ? (
            <ol className="space-y-1">
              {destinations.map((d, i) => (
                <li key={d.slug} className="flex items-baseline gap-2">
                  <span className="meta text-accent-text" aria-hidden>
                    {pad2(i + 1)}
                  </span>
                  <span className="truncate font-display text-lg leading-tight [html[lang=ar]_&]:leading-normal">{tx(d.name)}</span>
                </li>
              ))}
            </ol>
          ) : (
            empty
          ),
        )}
        {row(
          c.labels.dates,
          draft.startDate && draft.endDate ? (
            <>
              <span className="block">{dateRange(draft.startDate, draft.endDate)}</span>
              <span className="meta block text-muted">
                {m.review.nightsDays(c.count.nights(nights), c.count.days(days))}
                {draft.flexibleDates ? ` · ${m.summary.flexible}` : ""}
              </span>
            </>
          ) : draft.startDate ? (
            <span>{date(draft.startDate, "medium")} →</span>
          ) : (
            empty
          ),
        )}
        {row(
          c.labels.travelers,
          <>
            <span className="block">{[c.count.adults(travelers.adults), travelers.children > 0 ? c.count.children(travelers.children) : null].filter(Boolean).join(" · ")}</span>
            <span className="meta block text-muted">{c.count.rooms(travelers.rooms)}</span>
          </>,
        )}
        {row(c.labels.style, draft.style ? c.style[draft.style] : empty)}
        {row(
          c.labels.budget,
          <>
            <span className="block tabular-nums">
              {money(budgetPerPerson)} <span className="meta text-muted">{c.labels.perPerson}</span>
            </span>
            <span className="meta block tabular-nums text-muted">
              {money(budgetTotal)} · {c.labels.total} ({c.count.travelers(party)})
            </span>
          </>,
        )}
      </dl>

      <div className="mt-5">
        <p className="eyebrow flex flex-wrap items-center justify-between gap-2 text-muted">
          {m.summary.estimate}
          <DemoBadge>{c.labels.demo}</DemoBadge>
        </p>
        {hasEstimate ? (
          <>
            <p className="mt-3 font-display text-3xl leading-tight">
              <AnimatedMoney usd={estimate.totalLow} /> – <AnimatedMoney usd={estimate.totalHigh} />
            </p>
            <p className="meta text-muted">{m.summary.totalRange}</p>
            <p className="mt-2 text-sm tabular-nums">
              {money(estimate.perPersonLow)} – {money(estimate.perPersonHigh)} <span className="meta text-muted">{m.summary.perPersonRange}</span>
            </p>
          </>
        ) : (
          <p className="mt-3 text-sm text-muted">{m.summary.estimateHint}</p>
        )}
      </div>

      {(draft.staySlugs.length > 0 || draft.experienceSlugs.length > 0) && (
        <p className="meta mt-5 border-t border-line pt-4 text-muted">{m.summary.queued(draft.staySlugs.length, draft.experienceSlugs.length)}</p>
      )}
    </section>
  );
}
