"use client";

import { CurrencyAmountInput, Segmented } from "@/components/itinerary/shared";
import { DemoBadge } from "@/components/ui/controls";
import { useI18n, useMessages } from "@/i18n";
import { plannerMessages } from "@/i18n/messages/planner";
import { CURRENCIES } from "@/lib/pricing";
import type { BudgetMode, CurrencyCode } from "@/lib/types";
import { clamp, cn } from "@/lib/utils";
import { useStore } from "@/store";
import { usePlannerFigures } from "./figures";
import { StepHeading, type StepProps } from "./StepHeading";

const PER_PERSON_MIN = 500;
const PER_PERSON_MAX = 20000;
const STEP = 100;

export function BudgetStep({ focusHeading }: StepProps) {
  const { c, money } = useI18n();
  const m = useMessages(plannerMessages);
  const patchDraft = useStore((s) => s.patchDraft);
  const currency = useStore((s) => s.currency);
  const setCurrency = useStore((s) => s.setCurrency);
  const { draft, estimate, party, budgetTotal, budgetPerPerson, hasEstimate, standing } = usePlannerFigures();
  const { amount, mode } = draft.budget;

  const sliderMin = mode === "per-person" ? PER_PERSON_MIN : PER_PERSON_MIN * party;
  const sliderMax = mode === "per-person" ? PER_PERSON_MAX : PER_PERSON_MAX * party;
  const sliderStep = mode === "per-person" ? STEP : STEP * party;

  const setAmount = (usd: number) => patchDraft({ budget: { amount: Math.max(0, usd), mode } });
  // Switching the basis keeps the same money on the table: the figure is re-expressed, not reset.
  const setMode = (next: BudgetMode) => {
    if (next === mode) return;
    const converted = next === "total" ? amount * party : amount / party;
    patchDraft({ budget: { amount: Math.round(converted * 100) / 100, mode: next } });
  };

  const modeLabel = mode === "per-person" ? m.budget.amountPerPerson : m.budget.amountTotal;
  const travellers = c.count.travelers(party);

  // Comparison bar geometry (percent of a scale that always contains both the range and the budget).
  const scaleMax = Math.max(estimate.totalHigh * 1.3, budgetTotal * 1.08, 1);
  const pct = (value: number) => clamp((value / scaleMax) * 100, 0, 100);
  const standingText = standing === "under" ? m.budget.under : standing === "above" ? m.budget.above : m.budget.within;

  return (
    <div>
      <StepHeading index={4} title={m.budget.heading} lead={m.budget.lead} focus={focusHeading} />

      <div className="flex flex-wrap items-end gap-x-8 gap-y-5">
        <Segmented
          legend={m.budget.mode}
          name="planner-budget-mode"
          value={mode}
          onChange={setMode}
          options={[
            { value: "per-person", label: m.budget.perPerson },
            { value: "total", label: m.budget.total },
          ]}
        />
        <Segmented<CurrencyCode> legend={m.budget.currency} name="planner-budget-currency" value={currency} onChange={setCurrency} options={CURRENCIES.map((code) => ({ value: code, label: code }))} />
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-[minmax(0,1fr)_14rem] sm:items-end">
        <label className="block min-w-0">
          <span className="eyebrow mb-2 flex items-baseline justify-between gap-4 text-muted">
            <span>
              {m.budget.slider} · {modeLabel}
            </span>
            <span className="meta" aria-hidden>
              {money(sliderMin)} – {money(sliderMax)}
            </span>
          </span>
          <input
            type="range"
            min={sliderMin}
            max={sliderMax}
            step={sliderStep}
            value={clamp(amount, sliderMin, sliderMax)}
            onChange={(event) => setAmount(Number(event.target.value))}
            aria-valuetext={`${money(amount)} — ${modeLabel}`}
            className="h-11 w-full cursor-pointer accent-[var(--accent)]"
          />
        </label>
        <CurrencyAmountInput usd={amount} onCommit={setAmount} label={`${modeLabel} (${currency})`} invalid={!(amount > 0)} describedBy="planner-budget-note" />
      </div>

      {/* Both figures, always */}
      <dl className="mt-8 grid grid-cols-1 gap-px border border-line bg-line min-[440px]:grid-cols-2" aria-live="polite">
        {[
          { label: m.budget.perPersonFigure, value: budgetPerPerson, active: mode === "per-person" },
          { label: m.budget.totalFigure(travellers), value: budgetTotal, active: mode === "total" },
        ].map((figure) => (
          <div key={figure.label} className={cn("bg-bg p-5", figure.active && "bg-elevated")}>
            <dt className="eyebrow flex items-center gap-2 text-muted">
              {figure.active && <span aria-hidden className="size-1.5 rounded-full bg-accent" />}
              {figure.label}
            </dt>
            <dd className="mt-2 font-display text-3xl tabular-nums sm:text-4xl">{money(figure.value)}</dd>
          </div>
        ))}
      </dl>

      {/* Comparison with the typical range */}
      <section aria-labelledby="planner-typical-heading" className="mt-8 border-t border-line pt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 id="planner-typical-heading" className="eyebrow text-muted">
            {m.budget.typical}
          </h3>
          <DemoBadge>{c.labels.demo}</DemoBadge>
        </div>
        {hasEstimate ? (
          <>
            <p className="mt-3 font-display text-2xl tabular-nums sm:text-3xl">
              {money(estimate.totalLow)} – {money(estimate.totalHigh)}
              <span className="meta ms-3 text-muted">{c.labels.total.toLowerCase()}</span>
            </p>
            <p className="meta mt-1 text-muted">{m.budget.typicalDetail(`${money(estimate.perPersonLow)} – ${money(estimate.perPersonHigh)}`)}</p>

            <div aria-hidden className="relative mt-8 h-2 bg-surface">
              <span className="absolute inset-y-0 bg-sky/70" style={{ insetInlineStart: `${pct(estimate.totalLow)}%`, width: `${Math.max(1, pct(estimate.totalHigh) - pct(estimate.totalLow))}%` }} />
              <span className="absolute -top-2 h-6 w-[3px] bg-accent transition-[inset-inline-start] duration-500 ease-expo" style={{ insetInlineStart: `${pct(budgetTotal)}%` }} />
            </div>
            <p aria-hidden className="meta mt-4 flex flex-wrap gap-x-6 gap-y-1 text-muted">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-5 bg-sky/70" />
                {m.budget.typical}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-4 w-[3px] bg-accent" />
                {m.budget.yourBudget} · {money(budgetTotal)}
              </span>
            </p>

            <p role="status" className={cn("mt-6 border-s-2 px-4 py-3 text-sm", standing === "within" ? "border-sky bg-surface" : standing === "under" ? "border-accent bg-surface" : "border-gold bg-surface")}>
              {standingText}
            </p>
          </>
        ) : (
          <p className="mt-3 text-muted">{m.budget.noEstimate}</p>
        )}
      </section>

      <p id="planner-budget-note" className="meta mt-6 text-muted">
        {m.budget.storedNote} {c.labels.demoRates}
      </p>
    </div>
  );
}
