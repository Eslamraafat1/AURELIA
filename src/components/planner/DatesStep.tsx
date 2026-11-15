"use client";

import { useState } from "react";
import { RangeCalendar } from "@/components/ui/Calendar";
import { useI18n, useMessages } from "@/i18n";
import { plannerMessages } from "@/i18n/messages/planner";
import { nightsBetween, todayISO } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { useStore } from "@/store";
import { draftDestinations, MAX_NIGHTS } from "./logic";
import { StepHeading, type StepProps } from "./StepHeading";

export function DatesStep({ focusHeading }: StepProps) {
  const { c, date } = useI18n();
  const m = useMessages(plannerMessages);
  const draft = useStore((s) => s.draft);
  const patchDraft = useStore((s) => s.patchDraft);
  const [today] = useState(() => todayISO());

  const { startDate, endDate, flexibleDates } = draft;
  const nights = nightsBetween(startDate, endDate);
  const days = nights > 0 ? nights + 1 : 0;
  const stops = draftDestinations(draft).length;
  const tooShort = days > 0 && days < stops;

  const cell = (label: string, value: string, className?: string) => (
    <div className={cn("min-w-0 border-t border-line pt-3", className)}>
      <dt className="eyebrow text-muted">{label}</dt>
      <dd className="mt-1 truncate font-display text-xl sm:text-2xl [html[lang=ar]_&]:leading-normal">{value}</dd>
    </div>
  );

  return (
    <div>
      <StepHeading index={1} title={m.dates.heading} lead={m.dates.lead} focus={focusHeading} />

      <dl className="mb-8 grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3" aria-live="polite">
        {cell(c.labels.departure, startDate ? date(startDate, "weekday") : m.dates.notChosen)}
        {cell(c.labels.return, endDate ? date(endDate, "weekday") : m.dates.notChosen)}
        {cell(m.dates.length, days ? m.review.nightsDays(c.count.nights(nights), c.count.days(days)) : m.dates.notChosen, "col-span-2 sm:col-span-1")}
      </dl>

      <div className="border border-line bg-elevated p-4 pt-6 sm:p-6 sm:pt-8">
        <RangeCalendar start={startDate} end={endDate} min={today} maxNights={MAX_NIGHTS} onChange={(start, end) => patchDraft({ startDate: start, endDate: end })} />
      </div>

      {tooShort && (
        <p role="status" className="mt-5 border-s-2 border-gold bg-surface px-4 py-3 text-sm">
          {m.dates.warnShort(c.count.days(days), c.count.destinations(stops))}
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          role="switch"
          aria-checked={flexibleDates}
          aria-describedby="planner-flexible-hint"
          onClick={() => patchDraft({ flexibleDates: !flexibleDates })}
          className="group flex min-h-11 items-center gap-3 text-start"
        >
          <span aria-hidden className={cn("relative h-6 w-11 shrink-0 rounded-full border transition-colors duration-300", flexibleDates ? "border-primary bg-primary" : "border-line-strong")}>
            <span
              className={cn(
                "absolute top-1/2 size-4 -translate-y-1/2 rounded-full transition-[inset-inline-start,background-color] duration-300 ease-expo",
                flexibleDates ? "start-[1.4rem] bg-on-primary" : "start-1 bg-fg",
              )}
            />
          </span>
          <span className="font-medium">{m.dates.flexible}</span>
        </button>
        {(startDate || endDate) && (
          <button type="button" onClick={() => patchDraft({ startDate: null, endDate: null })} className="label-caps link-line min-h-11 pb-1 text-muted hover:text-fg">
            {m.dates.clear}
          </button>
        )}
      </div>
      <p id="planner-flexible-hint" className="meta mt-1 text-muted">
        {m.dates.flexibleHint}
      </p>
    </div>
  );
}
