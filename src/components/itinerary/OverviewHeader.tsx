"use client";

import { ArrowLeft, ChevronDown, Pencil } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { DateRangeField } from "@/components/ui/Calendar";
import { Select, Stepper } from "@/components/ui/controls";
import { getDestination } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { itineraryMessages } from "@/i18n/messages/itinerary";
import { diffDays } from "@/lib/dates";
import { useEscape, useOutside } from "@/lib/hooks";
import type { JourneyTotals } from "@/lib/pricing";
import type { Journey, JourneyStatus, Travelers } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";
import { useStore } from "@/store";
import { MAX_DAYS } from "@/store/itinerary";
import { toast } from "@/store/ui";
import { AnimatedMoney, ConfirmDialog, IconButton } from "./shared";

const STATUSES: JourneyStatus[] = ["draft", "saved", "completed"];

/** Consecutive days in the same destination, in route order. */
function segments(journey: Journey): { slug: string; days: number; firstDayId: string }[] {
  const out: { slug: string; days: number; firstDayId: string }[] = [];
  for (const day of journey.days) {
    const last = out[out.length - 1];
    if (last && last.slug === day.destinationSlug) last.days += 1;
    else out.push({ slug: day.destinationSlug, days: 1, firstDayId: day.id });
  }
  return out;
}

function TravelersPopover({ journey }: { journey: Journey }) {
  const { c } = useI18n();
  const m = useMessages(itineraryMessages);
  const setJourneyTravelers = useStore((s) => s.setJourneyTravelers);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useOutside(ref, () => setOpen(false), open);
  useEscape(() => setOpen(false), open);

  const t = journey.travelers;
  const update = (patch: Partial<Travelers>) => {
    const next = { ...t, ...patch };
    setJourneyTravelers(journey.id, { ...next, rooms: Math.min(next.rooms, Math.max(1, next.adults)) });
  };
  const summary = [c.count.adults(t.adults), t.children > 0 ? c.count.children(t.children) : null, c.count.rooms(t.rooms)].filter(Boolean).join(" · ");

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 border border-line-strong px-4 py-3 text-start transition-colors hover:border-fg"
      >
        <span className="min-w-0">
          <span className="eyebrow block text-muted">{m.overview.travelers}</span>
          <span className="mt-1 block truncate text-[0.95rem]">{summary}</span>
        </span>
        <ChevronDown aria-hidden className={cn("size-4 shrink-0 text-muted transition-transform duration-300", open && "rotate-180")} strokeWidth={1.5} />
      </button>
      {open && (
        <div role="dialog" aria-label={m.overview.editTravelers} className="absolute start-0 top-full z-40 mt-2 w-[min(calc(100vw-2.5rem),22rem)] border border-line bg-elevated p-5 shadow-lift">
          <div className="divide-y divide-line">
            <Stepper className="pb-4" label={c.labels.adults} hint={c.labels.adultsHint} value={t.adults} min={1} max={12} onChange={(adults) => update({ adults })} />
            <Stepper className="py-4" label={c.labels.children} hint={c.labels.childrenHint} value={t.children} min={0} max={8} onChange={(children) => update({ children })} />
            <Stepper className="pt-4" label={c.labels.rooms} value={t.rooms} min={1} max={Math.max(1, t.adults)} onChange={(rooms) => update({ rooms })} />
          </div>
          <p className="meta mt-4 text-muted">{m.overview.roomsNote}</p>
          <Button size="sm" className="mt-4 w-full" onClick={() => setOpen(false)}>
            {c.actions.done}
          </Button>
        </div>
      )}
    </div>
  );
}

export function OverviewHeader({ journey, totals, onJumpToDay }: { journey: Journey; totals: JourneyTotals; onJumpToDay: (dayId: string) => void }) {
  const { c, tx } = useI18n();
  const m = useMessages(itineraryMessages);
  const renameJourney = useStore((s) => s.renameJourney);
  const setJourneyStatus = useStore((s) => s.setJourneyStatus);
  const setJourneyDates = useStore((s) => s.setJourneyDates);

  const [nameDraft, setNameDraft] = useState<string | null>(null);
  // A range being picked in the calendar: applied only once both ends are chosen.
  const [pending, setPending] = useState<{ start: string | null; end: string | null } | null>(null);
  const [shrink, setShrink] = useState<{ start: string; end: string; days: number; removed: number } | null>(null);

  const commitDates = (start: string, end: string) => {
    setJourneyDates(journey.id, start, end);
    setPending(null);
    toast(m.overview.datesUpdated(c.count.days(Math.min(MAX_DAYS, diffDays(start, end) + 1))), { tone: "success" });
  };

  const onDates = (start: string | null, end: string | null) => {
    if (!start || !end) {
      setPending({ start, end });
      return;
    }
    const count = Math.min(MAX_DAYS, diffDays(start, end) + 1);
    const removed = journey.days.slice(count).filter((d) => d.items.length > 0 || d.note.trim() !== "").length;
    if (removed > 0) {
      setPending(null);
      setShrink({ start, end, days: count, removed });
    } else commitDates(start, end);
  };

  const saveName = () => {
    const value = (nameDraft ?? "").trim();
    if (value && value !== journey.name) {
      renameJourney(journey.id, value);
      toast(m.overview.renamed, { tone: "success" });
    }
    setNameDraft(null);
  };

  const stops = segments(journey);
  const shownStart = pending ? pending.start : journey.startDate;
  const shownEnd = pending ? pending.end : journey.endDate;

  return (
    <header>
      <Link href="/my-journeys" className="label-caps group inline-flex min-h-11 items-center gap-2.5 text-muted transition-colors hover:text-fg">
        <ArrowLeft aria-hidden className="flip-rtl size-4 transition-transform duration-500 ease-expo group-hover:-translate-x-1 rtl:group-hover:translate-x-1" strokeWidth={1.5} />
        {m.back}
      </Link>

      <div className="mt-4 grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="min-w-0 lg:col-span-9">
          <p className="eyebrow flex flex-wrap items-center gap-x-4 gap-y-1 text-muted">
            <span aria-hidden className="h-px w-10 bg-accent" />
            {m.overview.eyebrow}
            <span>· {c.count.days(journey.days.length)}</span>
            {journey.flexibleDates && <span>· {m.overview.flexible}</span>}
          </p>
          {nameDraft === null ? (
            <div className="mt-4 flex items-start gap-3">
              <h1 dir="auto" className="display min-w-0 break-words text-d3">
                {journey.name}
              </h1>
              <IconButton label={m.overview.rename} className="mt-1" onClick={() => setNameDraft(journey.name)}>
                <Pencil className="size-4" strokeWidth={1.5} />
              </IconButton>
            </div>
          ) : (
            <form
              className="mt-4"
              onSubmit={(event) => {
                event.preventDefault();
                saveName();
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") setNameDraft(null);
              }}
            >
              <h1 className="sr-only" dir="auto">
                {journey.name}
              </h1>
              <label htmlFor="journey-name" className="eyebrow mb-2 block text-muted">
                {m.overview.nameLabel}
              </label>
              <input
                id="journey-name"
                type="text"
                dir="auto"
                autoFocus
                maxLength={80}
                value={nameDraft}
                onChange={(event) => setNameDraft(event.target.value)}
                aria-invalid={!nameDraft.trim() || undefined}
                className="field h-16 font-display text-2xl sm:text-3xl"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                <Button type="submit" size="sm" disabled={!nameDraft.trim()}>
                  {m.overview.saveName}
                </Button>
                <Button variant="outline" size="sm" onClick={() => setNameDraft(null)}>
                  {c.actions.cancel}
                </Button>
              </div>
            </form>
          )}
        </div>
        <Select
          label={m.overview.status}
          className="lg:col-span-3"
          value={journey.status}
          onChange={(event) => {
            const status = event.target.value as JourneyStatus;
            setJourneyStatus(journey.id, status);
            toast(m.overview.statusChanged(c.journeyStatus[status]));
          }}
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {c.journeyStatus[status]}
            </option>
          ))}
        </Select>
      </div>

      <div className="mt-8 grid gap-4 border-y border-line py-6 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <DateRangeField startLabel={c.labels.departure} endLabel={c.labels.return} start={shownStart} end={shownEnd} maxNights={MAX_DAYS - 1} onChange={onDates} />
          <div className="mt-1 flex min-h-6 flex-wrap items-center justify-between gap-x-4">
            <p className="meta text-muted" role="status">
              {pending?.start && !pending.end ? m.overview.chooseReturn : !journey.startDate ? m.overview.datesOpen : ""}
            </p>
            {(journey.startDate || pending) && (
              <button
                type="button"
                onClick={() => {
                  setPending(null);
                  if (journey.startDate) {
                    setJourneyDates(journey.id, null, null);
                    toast(m.overview.datesCleared);
                  }
                }}
                className="meta link-line min-h-11 pb-0.5 text-muted hover:text-fg"
              >
                {m.overview.clearDates}
              </button>
            )}
          </div>
        </div>
        <div className="lg:col-span-4">
          <TravelersPopover journey={journey} />
        </div>
        <dl className="grid grid-cols-2 gap-4 md:col-span-2 lg:col-span-3 lg:grid-cols-1 lg:gap-2">
          <div>
            <dt className="eyebrow text-muted">{m.overview.style}</dt>
            <dd className="mt-1 text-[0.95rem]">{journey.style ? c.style[journey.style] : m.overview.noStyle}</dd>
          </div>
          <div>
            <dt className="eyebrow text-muted">
              {m.overview.estimate} · {c.labels.demo}
            </dt>
            <dd className="mt-1 font-display text-2xl">
              <AnimatedMoney usd={totals.total} />
            </dd>
          </div>
        </dl>
      </div>

      {stops.length > 0 && (
        <nav aria-label={m.overview.route} className="mt-5">
          <ol className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] flex gap-x-2 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] lg:mx-0 lg:flex-wrap lg:gap-y-2 lg:px-0">
            {stops.map((stop, i) => {
              const destination = getDestination(stop.slug);
              const name = destination ? tx(destination.name) : m.day.unknownDestination;
              return (
                <li key={`${stop.firstDayId}`} className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onJumpToDay(stop.firstDayId)}
                    aria-label={m.map.stopDays(name, c.count.days(stop.days))}
                    className="group flex min-h-11 items-baseline gap-2 border border-line px-3.5 py-2 transition-colors hover:border-fg"
                  >
                    <span className="meta text-accent-text">{pad2(i + 1)}</span>
                    <span className="font-display text-lg leading-tight [html[lang=ar]_&]:leading-normal">{name}</span>
                    <span className="meta text-muted">{c.count.days(stop.days)}</span>
                  </button>
                  {i < stops.length - 1 && <span aria-hidden className="h-px w-4 bg-line-strong" />}
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <ConfirmDialog
        open={!!shrink}
        onClose={() => setShrink(null)}
        title={shrink ? m.shrink.title(c.count.days(shrink.days)) : ""}
        body={shrink ? m.shrink.body(shrink.removed) : undefined}
        confirmLabel={m.shrink.confirm}
        onConfirm={() => {
          if (shrink) commitDates(shrink.start, shrink.end);
        }}
      />
    </header>
  );
}
