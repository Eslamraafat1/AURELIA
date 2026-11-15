"use client";

import { CalendarDays } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { RangeCalendar } from "@/components/ui/Calendar";
import { DemoBadge, Stepper } from "@/components/ui/controls";
import { useI18n, useMessages } from "@/i18n";
import { experiencesMessages } from "@/i18n/messages/experiences";
import { experienceEstimate } from "@/lib/pricing";
import type { Experience } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useStore } from "@/store";
import { AddToJourney } from "./AddToJourney";

/** Demo price estimate for an experience: guests, activity day, live breakdown, and the two actions. */
export function ReservePanel({ experience, className }: { experience: Experience; className?: string }) {
  const { c, money, date: formatDate } = useI18n();
  const m = useMessages(experiencesMessages).detail;
  const router = useRouter();
  const setCheckoutIntent = useStore((s) => s.setCheckoutIntent);
  const calendarId = useId();
  const errorId = useId();

  const [guests, setGuests] = useState(Math.min(2, experience.groupSizeMax));
  const [day, setDay] = useState<string | null>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [missingDate, setMissingDate] = useState(false);

  const estimate = experienceEstimate(experience, guests);

  const reserve = () => {
    if (!day) {
      setMissingDate(true);
      setCalendarOpen(true);
      return;
    }
    setCheckoutIntent({ kind: "experience", slug: experience.slug, checkIn: day, guests, rooms: 1 });
    router.push("/checkout");
  };

  return (
    <section aria-labelledby={`${calendarId}-title`} className={cn("border border-line-strong bg-elevated p-6 sm:p-8", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h2 id={`${calendarId}-title`} className="eyebrow text-muted">
          {m.estimateTitle}
        </h2>
        <DemoBadge>{c.labels.demoPrice}</DemoBadge>
      </div>
      <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
        <span className="font-display text-5xl tabular-nums leading-none">{money(experience.pricePerPerson)}</span>
        <span className="meta text-muted">{c.labels.perPerson}</span>
      </p>

      <Stepper
        label={m.guests}
        hint={m.guestsHint(experience.groupSizeMax)}
        value={guests}
        min={1}
        max={experience.groupSizeMax}
        onChange={setGuests}
        className="mt-7 border-t border-line pt-6"
      />

      <div className="mt-6 border-t border-line pt-6">
        <button
          type="button"
          aria-expanded={calendarOpen}
          aria-controls={calendarId}
          aria-describedby={missingDate && !day ? errorId : undefined}
          onClick={() => setCalendarOpen((v) => !v)}
          className={cn(
            "flex min-h-14 w-full items-center gap-4 border px-4 py-3 text-start transition-colors hover:border-fg",
            missingDate && !day ? "border-accent-text" : "border-line-strong",
          )}
        >
          <CalendarDays aria-hidden className="size-5 shrink-0 text-muted" strokeWidth={1.5} />
          <span className="min-w-0 flex-1">
            <span className="eyebrow block text-muted">{m.dateLabel}</span>
            <span className={cn("mt-1 block truncate text-[0.95rem]", !day && "text-muted")}>{day ? formatDate(day, "weekday") : m.chooseDate}</span>
          </span>
          {day && <span className="label-caps shrink-0 !text-[0.6875rem] text-muted">{m.changeDate}</span>}
        </button>
        {calendarOpen && (
          <div id={calendarId} className="mt-3 border border-line p-4 pt-5">
            <RangeCalendar
              months={1}
              start={day}
              end={null}
              maxNights={0}
              onChange={(start, end) => {
                setDay(end ?? start);
                setMissingDate(false);
                setCalendarOpen(false);
              }}
            />
          </div>
        )}
        {missingDate && !day && (
          <p id={errorId} role="alert" className="mt-2 text-sm text-accent-text">
            {m.dateRequired}
          </p>
        )}
      </div>

      <dl className="mt-6 space-y-3 border-t border-line pt-6 text-sm" aria-live="polite">
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-muted">{m.line(money(experience.pricePerPerson), guests)}</dt>
          <dd className="tabular-nums">{money(estimate.subtotal)}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-muted">{c.labels.taxes}</dt>
          <dd className="tabular-nums">{money(estimate.taxes)}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-muted">{c.labels.fees}</dt>
          <dd className="tabular-nums">{money(estimate.fees)}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 border-t border-line-strong pt-4">
          <dt className="font-medium">
            {c.labels.total} <span className="meta text-muted">· {c.labels.estimate}</span>
          </dt>
          <dd className="font-display text-3xl tabular-nums leading-none">{money(estimate.total)}</dd>
        </div>
      </dl>

      <div className="mt-7 grid gap-3">
        <Button variant="primary" size="lg" arrow className="w-full" onClick={reserve}>
          {c.actions.book}
        </Button>
        <AddToJourney slug={experience.slug} size="lg" className="w-full" />
      </div>
      <p className="mt-4 text-[0.8125rem] leading-relaxed text-muted">
        {m.reserveNote} {c.labels.demoRates}
      </p>
    </section>
  );
}
