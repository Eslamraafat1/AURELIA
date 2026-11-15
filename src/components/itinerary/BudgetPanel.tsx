"use client";

import { useId, useState } from "react";
import { DemoBadge } from "@/components/ui/controls";
import { useI18n, useMessages } from "@/i18n";
import { itineraryMessages, type ItineraryMessages } from "@/i18n/messages/itinerary";
import { partySize, type JourneyTotals } from "@/lib/pricing";
import type { BudgetMode, Journey } from "@/lib/types";
import { clamp, cn } from "@/lib/utils";
import { useStore } from "@/store";
import { AnimatedMoney, CurrencyAmountInput, Segmented } from "./shared";

/** "€240 under budget" / "€90 over budget" / hint when no budget is set. */
export function budgetStanding(totals: JourneyTotals, m: ItineraryMessages, money: (usd: number) => string): { text: string; over: boolean; set: boolean } {
  if (!(totals.budgetTotal > 0)) return { text: m.budget.noBudget, over: false, set: false };
  const diff = Math.round(totals.overBudgetBy);
  if (diff === 0) return { text: m.budget.onBudget, over: false, set: true };
  return diff > 0 ? { text: m.budget.over(money(diff)), over: true, set: true } : { text: m.budget.under(money(-diff)), over: false, set: true };
}

export function BudgetPanel({ journey, totals, className }: { journey: Journey; totals: JourneyTotals; className?: string }) {
  const { c, money } = useI18n();
  const m = useMessages(itineraryMessages);
  const currency = useStore((s) => s.currency);
  const setJourneyBudget = useStore((s) => s.setJourneyBudget);
  const uid = useId();
  const [editing, setEditing] = useState(false);

  const party = Math.max(1, partySize(journey.travelers));
  const { amount, mode } = journey.budget;
  const standing = budgetStanding(totals, m, money);
  const ratio = totals.budgetTotal > 0 ? totals.total / totals.budgetTotal : 0;
  const percent = Math.round(ratio * 100);

  const setMode = (next: BudgetMode) => {
    if (next === mode) return;
    const converted = next === "total" ? amount * party : amount / party;
    setJourneyBudget(journey.id, { amount: Math.round(converted * 100) / 100, mode: next });
  };

  const rows = [
    { label: m.budget.accommodation, detail: c.count.nights(totals.nights), value: totals.stay },
    { label: m.budget.experiences, detail: null, value: totals.experiences },
    { label: m.budget.extras, detail: null, value: totals.extras },
  ];

  return (
    <section aria-labelledby={`${uid}-heading`} className={cn("border border-line bg-elevated p-5 sm:p-6", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id={`${uid}-heading`} className="eyebrow flex items-center gap-3 text-muted">
          <span aria-hidden className="h-px w-8 bg-accent" />
          {m.budget.heading}
        </h2>
        <DemoBadge>{c.labels.demo}</DemoBadge>
      </div>

      <dl className="mt-4 divide-y divide-line border-y border-line">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-sm">
              {row.label}
              {row.detail && <span className="meta ms-2 text-muted">{row.detail}</span>}
            </dt>
            <dd className="text-sm">
              <AnimatedMoney usd={row.value} />
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <p className="eyebrow text-muted">{m.budget.total}</p>
          <p className="mt-1 font-display text-4xl leading-none sm:text-5xl">
            <AnimatedMoney usd={totals.total} />
          </p>
        </div>
        <p className="text-end text-sm">
          <AnimatedMoney usd={totals.perPerson} />
          <span className="meta block text-muted">
            {m.budget.perPerson} · {c.count.travelers(party)}
          </span>
        </p>
      </div>

      {/* Against the journey budget */}
      <div className="mt-6 border-t border-line pt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="eyebrow text-muted">{m.budget.yourBudget}</p>
          <p className="text-sm tabular-nums">
            {money(totals.budgetTotal)}
            {mode === "per-person" && (
              <span className="meta ms-2 text-muted">
                {money(amount)} {c.labels.perPerson}
              </span>
            )}
          </p>
        </div>
        {standing.set && (
          <div
            role="progressbar"
            aria-label={m.budget.yourBudget}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={clamp(percent, 0, 100)}
            aria-valuetext={`${m.budget.used(percent)} — ${standing.text}`}
            className="mt-3 h-2 bg-surface"
          >
            <div
              className={cn("h-full origin-[0_50%] transition-transform duration-700 ease-expo rtl:origin-[100%_50%]", standing.over ? "bg-accent" : "bg-primary")}
              style={{ transform: `scaleX(${clamp(ratio, 0, 1)})` }}
            />
          </div>
        )}
        <p className={cn("mt-3 text-sm", standing.over ? "font-medium text-accent-text" : standing.set ? "text-fg" : "text-muted")}>
          {standing.over && <span aria-hidden>▲ </span>}
          {standing.text}
          {standing.set && <span className="meta ms-2 text-muted">{m.budget.used(percent)}</span>}
        </p>

        <button type="button" aria-expanded={editing} aria-controls={`${uid}-edit`} onClick={() => setEditing((v) => !v)} className="label-caps link-line mt-3 min-h-11 pb-1 text-accent-text">
          {editing ? c.actions.done : m.budget.edit}
        </button>
        {editing && (
          <div id={`${uid}-edit`} className="mt-2 grid gap-4">
            <Segmented
              legend={m.budget.mode}
              name={`${uid}-mode`}
              value={mode}
              onChange={setMode}
              options={[
                { value: "per-person", label: m.budget.perPersonMode },
                { value: "total", label: m.budget.totalMode },
              ]}
            />
            <CurrencyAmountInput usd={amount} onCommit={(usd) => setJourneyBudget(journey.id, { amount: Math.max(0, usd), mode })} label={m.budget.amount(currency)} />
          </div>
        )}
      </div>

      <p className="meta mt-5 text-muted">
        {m.budget.demoNote} {c.labels.demoRates}
      </p>
    </section>
  );
}
