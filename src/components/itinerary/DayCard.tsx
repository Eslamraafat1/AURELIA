"use client";

import { ArrowDown, ArrowUp, BedDouble, Plus, PlaneTakeoff, Trash2 } from "lucide-react";
import { AnimatePresence } from "motion/react";
import Link from "next/link";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/controls";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { destinations, getDestination, getStay } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { itineraryMessages } from "@/i18n/messages/itinerary";
import { addDays } from "@/lib/dates";
import { roomNightCost, type DayCost } from "@/lib/pricing";
import type { ItineraryDay, Journey } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";
import { useStore } from "@/store";
import { MAX_DAYS } from "@/store/itinerary";
import { toast } from "@/store/ui";
import { ActivityForm, ItemRow } from "./ItemRow";
import { AnimatedMoney, IconButton } from "./shared";

/** Day notes: typed locally, written to the store after a short pause (and on blur). */
function DayNote({ journeyId, day, label }: { journeyId: string; day: ItineraryDay; label: string }) {
  const m = useMessages(itineraryMessages);
  const setDayNote = useStore((s) => s.setDayNote);
  const [text, setText] = useState(day.note);
  const timer = useRef<number | null>(null);

  const flush = (value: string) => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = null;
    setDayNote(journeyId, day.id, value);
  };

  return (
    <label className="mt-5 block">
      <span className="eyebrow mb-2 block text-muted">{m.day.notes}</span>
      <textarea
        dir="auto"
        rows={2}
        maxLength={1200}
        value={text}
        aria-label={label}
        placeholder={m.day.notesPlaceholder}
        onChange={(event) => {
          const value = event.target.value;
          setText(value);
          if (timer.current) window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => flush(value), 450);
        }}
        onBlur={() => {
          if (text !== day.note) flush(text);
        }}
        className="field min-h-[4.5rem] resize-y text-[0.95rem] leading-relaxed"
      />
    </label>
  );
}

export function DayCard({
  journey,
  day,
  index,
  cost,
  active,
  onActivate,
  onOpenStay,
  onOpenExperience,
  onRequestRemove,
  announce,
}: {
  journey: Journey;
  day: ItineraryDay;
  index: number;
  cost: DayCost;
  /** This day's stop is the one highlighted on the globe. */
  active: boolean;
  onActivate: (destinationSlug: string) => void;
  onOpenStay: (dayId: string) => void;
  onOpenExperience: (dayId: string) => void;
  onRequestRemove: (dayId: string) => void;
  announce: (message: string) => void;
}) {
  const { tx, date, money } = useI18n();
  const m = useMessages(itineraryMessages);
  const addDay = useStore((s) => s.addDay);
  const moveDay = useStore((s) => s.moveDay);
  const setDayDestination = useStore((s) => s.setDayDestination);
  const addCustomItem = useStore((s) => s.addCustomItem);
  const [adding, setAdding] = useState(false);

  const total = journey.days.length;
  const n = index + 1;
  const label = m.day.label(n);
  const isDeparture = total > 1 && index === total - 1;
  const destination = getDestination(day.destinationSlug);
  const stay = day.staySlug ? getStay(day.staySlug) : undefined;
  const room = stay ? (stay.rooms.find((r) => r.id === day.roomId) ?? stay.rooms[0]) : undefined;
  const iso = journey.startDate ? addDays(journey.startDate, index) : null;
  const otherDays = journey.days.map((d, i) => ({ id: d.id, label: m.day.label(i + 1) })).filter((d) => d.id !== day.id);
  const full = total >= MAX_DAYS;

  return (
    <Reveal as="li" y={20} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 sm:gap-x-6">
      {/* Rail */}
      <div aria-hidden className="flex flex-col items-center">
        <span
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-full border font-mono text-xs tabular-nums transition-colors duration-500 sm:size-12 sm:text-sm",
            active ? "border-coral bg-coral text-ink" : "border-line-strong bg-bg text-fg",
          )}
        >
          {pad2(n)}
        </span>
        <span className="w-px flex-1 bg-line" />
      </div>

      <article
        id={`day-${day.id}`}
        aria-labelledby={`day-heading-${day.id}`}
        onMouseEnter={() => onActivate(day.destinationSlug)}
        onFocusCapture={() => onActivate(day.destinationSlug)}
        className="min-w-0 scroll-mt-[calc(var(--header-h)+1rem)] pb-12"
      >
        <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
          <div className="min-w-0">
            <h3 id={`day-heading-${day.id}`} tabIndex={-1} className="display text-d4">
              {label}
              {destination && <span className="text-muted"> · {tx(destination.name)}</span>}
            </h3>
            <p className="meta mt-1 text-muted">{iso ? <time dateTime={iso}>{date(iso, "weekday")}</time> : m.overview.datesOpen}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <IconButton
              label={m.day.moveUp(n)}
              disabled={index === 0}
              onClick={() => {
                moveDay(journey.id, day.id, -1);
                announce(m.day.moved(n, n - 1));
              }}
            >
              <ArrowUp className="size-4" strokeWidth={1.5} />
            </IconButton>
            <IconButton
              label={m.day.moveDown(n)}
              disabled={index === total - 1}
              onClick={() => {
                moveDay(journey.id, day.id, 1);
                announce(m.day.moved(n, n + 1));
              }}
            >
              <ArrowDown className="size-4" strokeWidth={1.5} />
            </IconButton>
            <IconButton
              label={full ? m.day.maxDays : m.day.addAfter(n)}
              disabled={full}
              onClick={() => {
                addDay(journey.id, day.id);
                toast(m.day.added(n + 1), { tone: "success" });
              }}
            >
              <Plus className="size-4" strokeWidth={1.5} />
            </IconButton>
            <IconButton label={m.day.remove(n)} disabled={total <= 1} onClick={() => onRequestRemove(day.id)}>
              <Trash2 className="size-4" strokeWidth={1.5} />
            </IconButton>
          </div>
        </header>

        <Select
          label={m.day.destination}
          aria-label={m.day.destinationFor(n)}
          className="mt-4 max-w-sm"
          value={day.destinationSlug}
          onChange={(event) => {
            const next = getDestination(event.target.value);
            if (!next) return;
            setDayDestination(journey.id, day.id, next.slug);
            onActivate(next.slug);
            announce(m.day.destinationChanged(n, tx(next.name)));
          }}
        >
          {!destination && (
            <option value={day.destinationSlug} disabled>
              {m.day.unknownDestination}
            </option>
          )}
          {destinations.map((d) => (
            <option key={d.slug} value={d.slug}>
              {tx(d.name)}
            </option>
          ))}
        </Select>

        {/* Accommodation */}
        <section aria-label={`${m.stay.heading} — ${label}`} className="mt-5 border border-line bg-elevated p-4">
          <p className="eyebrow flex items-center gap-2 text-muted">
            {isDeparture ? <PlaneTakeoff aria-hidden className="flip-rtl size-4" strokeWidth={1.5} /> : <BedDouble aria-hidden className="size-4" strokeWidth={1.5} />}
            {isDeparture ? m.stay.departure : m.stay.heading}
          </p>
          {isDeparture ? (
            <p className="mt-2 text-sm text-muted">{m.stay.departureBody}</p>
          ) : (
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
              {stay ? (
                <>
                  {stay.images[0] && <Picture image={stay.images[0]} sizes="80px" decorative className="size-16 shrink-0 sm:size-20" />}
                  <div className="min-w-0 flex-1 basis-40">
                    <p className="font-display text-xl leading-tight [html[lang=ar]_&]:leading-normal">
                      <Link href={`/stays/${stay.slug}`} className="link-line pb-0.5">
                        {tx(stay.name)}
                      </Link>
                    </p>
                    {room && <p className="mt-1 truncate text-sm text-muted">{tx(room.name)}</p>}
                    {room && (
                      <p className="mt-1 text-sm tabular-nums">
                        {money(roomNightCost(room, journey.travelers))} <span className="meta text-muted">{m.stay.perNight(journey.travelers.rooms)}</span>
                      </p>
                    )}
                  </div>
                </>
              ) : (
                <p className="min-w-0 flex-1 basis-40 text-sm text-muted">{day.staySlug ? m.stay.unavailable : m.stay.none}</p>
              )}
              <Button variant="outline" size="sm" onClick={() => onOpenStay(day.id)}>
                {stay ? m.stay.change : m.stay.choose}
              </Button>
            </div>
          )}
        </section>

        {/* Plans */}
        <section aria-label={`${m.day.plans} — ${label}`} className="mt-5">
          <p className="eyebrow text-muted">{m.day.plans}</p>
          {day.items.length === 0 ? (
            <p className="mt-2 text-sm text-muted">{m.day.noPlans}</p>
          ) : (
            <ul className="mt-1 divide-y divide-line border-b border-line">
              <AnimatePresence initial={false}>
                {day.items.map((item, i) => (
                  <ItemRow
                    key={item.id}
                    journeyId={journey.id}
                    dayId={day.id}
                    dayLabel={label}
                    item={item}
                    index={i}
                    count={day.items.length}
                    travelers={journey.travelers}
                    otherDays={otherDays}
                    announce={announce}
                  />
                ))}
              </AnimatePresence>
            </ul>
          )}

          {adding ? (
            <ActivityForm
              heading={m.add.customHeading(label)}
              submitLabel={m.add.addActivity}
              onCancel={() => setAdding(false)}
              onSubmit={(values) => {
                addCustomItem(journey.id, day.id, values.title, values.cost ?? 0, values.time);
                setAdding(false);
                toast(m.add.added(values.title, label), { tone: "success" });
              }}
            />
          ) : (
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="outline" size="sm" onClick={() => onOpenExperience(day.id)} icon={<Plus aria-hidden className="size-4" strokeWidth={1.5} />}>
                {m.add.experience}
              </Button>
              <Button variant="outline" size="sm" onClick={() => setAdding(true)} icon={<Plus aria-hidden className="size-4" strokeWidth={1.5} />}>
                {m.add.custom}
              </Button>
            </div>
          )}
        </section>

        <DayNote key={day.id} journeyId={journey.id} day={day} label={m.day.notesFor(n)} />

        {/* Day cost */}
        <dl className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-1 border-t border-line pt-4 text-sm">
          <div className="flex items-baseline gap-2">
            <dt className="meta text-muted">{m.day.costStay}</dt>
            <dd className="tabular-nums">{money(cost.stay)}</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="meta text-muted">{m.day.costExperiences}</dt>
            <dd className="tabular-nums">{money(cost.experiences)}</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="meta text-muted">{m.day.costExtras}</dt>
            <dd className="tabular-nums">{money(cost.extras)}</dd>
          </div>
          <div className="ms-auto flex items-baseline gap-2">
            <dt className="eyebrow text-muted">{m.day.cost}</dt>
            <dd className="font-display text-2xl">
              <AnimatedMoney usd={cost.total} />
            </dd>
          </div>
        </dl>
      </article>
    </Reveal>
  );
}
