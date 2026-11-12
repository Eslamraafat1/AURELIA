"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import { useI18n } from "@/i18n";
import { INTL_LOCALE, addDays, parseISO, toISO, todayISO, weekStart, weekdayNames } from "@/lib/dates";
import { useOutside, useEscape } from "@/lib/hooks";
import { cn } from "@/lib/utils";

interface RangeCalendarProps {
  start: string | null;
  end: string | null;
  onChange: (start: string | null, end: string | null) => void;
  /** Earliest selectable day (ISO). Defaults to today. */
  min?: string;
  /** Number of months shown side by side on wide screens. */
  months?: 1 | 2;
  /** Mark individual days as not selectable (e.g. demo availability). */
  isUnavailable?: (iso: string) => boolean;
  /** Longest allowed range in nights. */
  maxNights?: number;
  className?: string;
}

interface MonthCursor {
  year: number;
  month: number; // 0-11
}

const shiftMonth = ({ year, month }: MonthCursor, by: number): MonthCursor => {
  const d = new Date(year, month + by, 1);
  return { year: d.getFullYear(), month: d.getMonth() };
};

/**
 * Accessible date-range calendar. First click sets the start, second click sets the end; clicking
 * again starts over. Arrow keys move between days, PageUp/PageDown change month.
 */
export function RangeCalendar({ start, end, onChange, min, months = 2, isUnavailable, maxNights = 60, className }: RangeCalendarProps) {
  const { locale, c } = useI18n();
  const minDay = min ?? todayISO();
  const [cursor, setCursor] = useState<MonthCursor>(() => {
    const anchor = parseISO(start ?? minDay);
    return { year: anchor.getFullYear(), month: anchor.getMonth() };
  });
  const [hover, setHover] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const firstDay = weekStart(locale);
  const weekdays = useMemo(() => weekdayNames(locale, firstDay), [locale, firstDay]);
  const monthFmt = useMemo(() => new Intl.DateTimeFormat(INTL_LOCALE[locale], { month: "long", year: "numeric" }), [locale]);
  const dayFmt = useMemo(() => new Intl.DateTimeFormat(INTL_LOCALE[locale], { weekday: "long", day: "numeric", month: "long", year: "numeric" }), [locale]);

  const minCursor = (() => {
    const d = parseISO(minDay);
    return { year: d.getFullYear(), month: d.getMonth() };
  })();
  const canGoBack = cursor.year > minCursor.year || (cursor.year === minCursor.year && cursor.month > minCursor.month);

  const disabled = (iso: string) => iso < minDay || !!isUnavailable?.(iso);

  const rangeBlocked = (from: string, to: string) => {
    if (!isUnavailable) return false;
    for (let day = from; day < to; day = addDays(day, 1)) if (isUnavailable(day)) return true;
    return false;
  };

  const select = (iso: string) => {
    if (disabled(iso)) return;
    if (!start || end || iso <= start) {
      onChange(iso, null);
      return;
    }
    const tooLong = Math.round((parseISO(iso).getTime() - parseISO(start).getTime()) / 86_400_000) > maxNights;
    if (tooLong || rangeBlocked(start, iso)) {
      onChange(iso, null);
      return;
    }
    onChange(start, iso);
  };

  const previewEnd = start && !end && hover && hover > start ? hover : end;

  const focusDay = (iso: string) => {
    requestAnimationFrame(() => gridRef.current?.querySelector<HTMLButtonElement>(`[data-iso="${iso}"]`)?.focus());
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const iso = (event.target as HTMLElement).dataset?.iso;
    if (!iso) return;
    const forward = locale === "ar" ? -1 : 1;
    const delta: Record<string, number> = { ArrowRight: forward, ArrowLeft: -forward, ArrowDown: 7, ArrowUp: -7 };
    let target: string | null = null;
    if (event.key in delta) target = addDays(iso, delta[event.key]);
    else if (event.key === "PageDown" || event.key === "PageUp") {
      const d = parseISO(iso);
      d.setMonth(d.getMonth() + (event.key === "PageDown" ? 1 : -1));
      target = toISO(d);
    }
    if (!target || target < minDay) return;
    event.preventDefault();
    const t = parseISO(target);
    const visible = Array.from({ length: months }, (_, i) => shiftMonth(cursor, i)).some((m) => m.year === t.getFullYear() && m.month === t.getMonth());
    if (!visible) setCursor({ year: t.getFullYear(), month: t.getMonth() });
    focusDay(target);
  };

  // One day is in the tab order; arrows move from there.
  const tabStop = start ?? (toISO(new Date(cursor.year, cursor.month, 1)) < minDay ? minDay : toISO(new Date(cursor.year, cursor.month, 1)));

  return (
    <div className={cn("select-none", className)}>
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setCursor((cur) => shiftMonth(cur, -1))}
          disabled={!canGoBack}
          aria-label={c.actions.previous}
          className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-fg disabled:opacity-30"
        >
          <ChevronLeft className="flip-rtl size-4" strokeWidth={1.5} />
        </button>
        <button
          type="button"
          onClick={() => setCursor((cur) => shiftMonth(cur, 1))}
          aria-label={c.actions.next}
          className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-fg"
        >
          <ChevronRight className="flip-rtl size-4" strokeWidth={1.5} />
        </button>
      </div>

      <div ref={gridRef} onKeyDown={onKeyDown} className={cn("grid gap-8", months === 2 && "md:grid-cols-2")} onMouseLeave={() => setHover(null)}>
        {Array.from({ length: months }, (_, m) => {
          const view = shiftMonth(cursor, m);
          const first = new Date(view.year, view.month, 1, 12);
          const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
          const lead = (first.getDay() - firstDay + 7) % 7;
          const label = monthFmt.format(first);
          return (
            <div key={`${view.year}-${view.month}`} className={cn(m === 1 && "hidden md:block")} role="group" aria-label={label}>
              <p className="pointer-events-none -mt-12 mb-6 text-center font-display text-xl" aria-hidden>
                {label}
              </p>
              <div className="grid grid-cols-7 text-center">
                {weekdays.map((name) => (
                  <span key={name} className="meta pb-2 text-muted" aria-hidden>
                    {name}
                  </span>
                ))}
                {Array.from({ length: lead }, (_, i) => (
                  <span key={`lead-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }, (_, i) => {
                  const iso = toISO(new Date(view.year, view.month, i + 1, 12));
                  const isStart = iso === start;
                  const isEnd = iso === end;
                  const inRange = !!start && !!previewEnd && iso > start && iso < previewEnd;
                  const isPreviewEnd = !end && iso === previewEnd;
                  const off = disabled(iso);
                  const unavailable = !!isUnavailable?.(iso) && iso >= minDay;
                  return (
                    <button
                      key={iso}
                      type="button"
                      data-iso={iso}
                      tabIndex={iso === tabStop ? 0 : -1}
                      disabled={off}
                      aria-pressed={isStart || isEnd}
                      aria-label={dayFmt.format(parseISO(iso))}
                      onClick={() => select(iso)}
                      onMouseEnter={() => setHover(iso)}
                      onFocus={() => setHover(iso)}
                      className={cn(
                        "relative grid aspect-square place-items-center text-sm tabular-nums transition-colors duration-200",
                        off ? "text-muted/40" : "hover:bg-surface",
                        unavailable && "line-through",
                        inRange && "bg-surface",
                        isPreviewEnd && "bg-surface-2",
                        (isStart || isEnd) && "bg-primary text-on-primary hover:bg-primary",
                        iso === todayISO() && !isStart && !isEnd && "font-bold text-accent-text",
                      )}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface DateRangeFieldProps extends Omit<RangeCalendarProps, "className"> {
  startLabel: string;
  endLabel: string;
  className?: string;
  /** Visual treatment: boxed form field or borderless (for use inside composite search bars). */
  variant?: "boxed" | "plain";
  align?: "start" | "end";
}

/** Two-part date trigger that opens the range calendar in a popover. */
export function DateRangeField({ startLabel, endLabel, className, variant = "boxed", align = "start", ...calendar }: DateRangeFieldProps) {
  const { c, date } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useOutside(ref, () => setOpen(false), open);
  useEscape(() => setOpen(false), open);

  const cell = (label: string, value: string | null) => (
    <span className="flex min-w-0 flex-1 flex-col items-start gap-1 text-start">
      <span className="eyebrow text-muted">{label}</span>
      <span className={cn("truncate text-[0.95rem]", !value && "text-muted")}>{value ? date(value, "weekday") : c.labels.addDates}</span>
    </span>
  );

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn("flex w-full items-center gap-4", variant === "boxed" && "border border-line-strong px-4 py-3 transition-colors hover:border-fg")}
      >
        {cell(startLabel, calendar.start)}
        <span aria-hidden className="h-8 w-px bg-line" />
        {cell(endLabel, calendar.end)}
      </button>
      {open && (
        <div
          role="dialog"
          aria-label={c.labels.selectDates}
          className={cn(
            "absolute top-full z-40 mt-2 w-[min(92vw,21rem)] border border-line bg-elevated p-5 pt-6 shadow-lift md:w-[42rem]",
            align === "start" ? "start-0" : "end-0",
          )}
        >
          <RangeCalendar
            {...calendar}
            onChange={(s, e) => {
              calendar.onChange(s, e);
              if (s && e) setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
}

/** Deterministic pseudo-availability for demo calendars: the same property always shows the same pattern. */
export function demoUnavailable(seed: string, iso: string): boolean {
  let h = 2166136261;
  const key = `${seed}:${iso}`;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) % 9 === 0;
}
