"use client";

import { BarChart3, Table2 } from "lucide-react";
import { useState } from "react";
import { useI18n, useMessages } from "@/i18n";
import { destinationsMessages } from "@/i18n/messages/destinations";
import { monthName } from "@/lib/dates";
import type { Destination } from "@/lib/types";
import { cn } from "@/lib/utils";

const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

/* ───────────────────────── Best time to visit ───────────────────────── */

/**
 * Twelve-month strip. Recommended months are filled, taller and marked with a dot, so the signal
 * never depends on colour alone; each cell also carries a text label for assistive technology.
 */
export function BestMonths({
  destination,
  activeClassName = "bg-accent text-ink",
  shape = "bars",
  className,
}: {
  destination: Destination;
  /** Fill + text colour for recommended months. */
  activeClassName?: string;
  /** "bars" = a rising/falling strip · "dots" = a row of discs (sun-dial feeling). */
  shape?: "bars" | "dots";
  className?: string;
}) {
  const { tx, locale } = useI18n();
  const m = useMessages(destinationsMessages).detail;
  const best = new Set(destination.bestMonths);

  return (
    <div className={className}>
      <ol className={cn("grid grid-cols-12", shape === "bars" ? "items-end gap-px sm:gap-1" : "items-center gap-1 sm:gap-2")}>
        {MONTHS.map((month) => {
          const on = best.has(month);
          const long = monthName(month, locale, "long");
          return (
            <li key={month} className="min-w-0 text-center">
              <span className="sr-only">{on ? m.monthIsBest(long) : long}</span>
              <span
                aria-hidden
                className={cn(
                  "relative mx-auto flex items-end justify-center transition-colors",
                  shape === "bars" ? cn("w-full pb-2", on ? "h-20 sm:h-24" : "h-10 border border-line sm:h-12") : cn("aspect-square w-full max-w-12 items-center rounded-full pb-0", !on && "border border-line"),
                  on && activeClassName,
                )}
              >
                {on && <span className={cn("size-1.5 rounded-full bg-current", shape === "dots" && "size-2")} />}
              </span>
              <span aria-hidden className={cn("meta mt-2 block truncate !text-[0.625rem] sm:!text-xs", on ? "text-fg" : "text-muted")}>
                <span className="sm:hidden">{monthName(month, locale, "narrow")}</span>
                <span className="hidden sm:inline">{monthName(month, locale, "short")}</span>
              </span>
            </li>
          );
        })}
      </ol>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line pt-4">
        <p className="font-display text-xl [html[lang=ar]_&]:leading-normal sm:text-2xl">{tx(destination.bestSeasons)}</p>
        <p className="meta flex items-center gap-2 text-muted">
          <span aria-hidden className={cn("grid size-4 place-items-center", shape === "dots" && "rounded-full", activeClassName)}>
            <span className="size-1 rounded-full bg-current" />
          </span>
          {m.bestMonthsLegend}
        </p>
      </div>
    </div>
  );
}

/* ───────────────────────── Climate chart ───────────────────────── */

/**
 * Monthly high/low range and rainfall, drawn with plain CSS so the labels stay legible at any
 * width (an SVG viewBox would shrink the type on phones). A real data table is always available:
 * hidden but readable for screen readers, and one button away for everyone else.
 */
export function ClimateChart({
  destination,
  tempClassName = "bg-accent",
  rainClassName = "bg-sky-text/70",
  className,
}: {
  destination: Destination;
  /** Fill of the temperature range bars. */
  tempClassName?: string;
  /** Fill of the rainfall bars. */
  rainClassName?: string;
  className?: string;
}) {
  const { tx, locale, num } = useI18n();
  const m = useMessages(destinationsMessages).detail;
  const [asTable, setAsTable] = useState(false);

  const data = MONTHS.map((month) => destination.climateData.find((entry) => entry.month === month)).filter((entry) => entry !== undefined);
  if (!data.length) return null;

  const best = new Set(destination.bestMonths);
  const floor = Math.floor(Math.min(...data.map((d) => d.lowC)) / 5) * 5;
  const ceil = Math.ceil(Math.max(...data.map((d) => d.highC)) / 5) * 5;
  const span = Math.max(5, ceil - floor);
  const maxRain = Math.max(1, ...data.map((d) => d.rainMm));
  const name = tx(destination.name);

  const tableEl = (
    <table className="w-full border-collapse text-sm">
      <caption className="meta pb-3 text-start text-muted">{m.tableCaption(name)}</caption>
      <thead>
        <tr className="border-b border-line-strong">
          {[m.colMonth, m.colHigh, m.colLow, m.colRain].map((heading, i) => (
            <th key={heading} scope="col" className={cn("eyebrow py-2.5 font-medium text-muted", i === 0 ? "text-start" : "text-end")}>
              {heading}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((d) => (
          <tr key={d.month} className="border-b border-line">
            <th scope="row" className="py-2.5 text-start font-normal">
              {monthName(d.month, locale, "long")}
              {best.has(d.month) && <span className="meta ms-2 text-accent-text">· {m.bestMonth}</span>}
            </th>
            <td className="py-2.5 text-end tabular-nums">{num(d.highC)}</td>
            <td className="py-2.5 text-end tabular-nums">{num(d.lowC)}</td>
            <td className="py-2.5 text-end tabular-nums">{num(d.rainMm)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
  // A table ignores the 1px box of `sr-only`, so the hidden copy sits in a wrapper that can clip it.
  const table = asTable ? tableEl : <div className="sr-only">{tableEl}</div>;

  return (
    <figure className={className}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <ul className="meta flex flex-wrap gap-x-5 gap-y-1 text-muted">
          <li className="flex items-center gap-2">
            <span aria-hidden className={cn("h-3.5 w-1.5 rounded-full", tempClassName)} />
            {m.tempLegend}
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden className={cn("size-2.5", rainClassName)} />
            {m.rainLegend}
          </li>
        </ul>
        <button
          type="button"
          onClick={() => setAsTable((v) => !v)}
          aria-pressed={asTable}
          className="meta inline-flex min-h-11 items-center gap-2 border border-line-strong px-3 text-fg transition-colors hover:border-fg"
        >
          {asTable ? <BarChart3 aria-hidden className="size-4" strokeWidth={1.5} /> : <Table2 aria-hidden className="size-4" strokeWidth={1.5} />}
          {asTable ? m.viewChart : m.viewTable}
        </button>
      </div>

      {!asTable && (
        <div aria-hidden className="grid grid-cols-12">
          {data.map((d) => {
            const top = ((ceil - d.highC) / span) * 100;
            const height = Math.max(4, ((d.highC - d.lowC) / span) * 100);
            return (
              <div key={d.month} className={cn("min-w-0 border-s border-line px-px first:border-s-0", best.has(d.month) && "bg-fg/[0.045]")}>
                {/* Temperature range */}
                <div className="relative h-44 sm:h-52">
                  <div className="absolute inset-x-0 bottom-6 top-6">
                    <div className="absolute inset-x-0 flex justify-center" style={{ top: `${top}%`, height: `${height}%` }}>
                      <span className="absolute inset-x-0 bottom-full pb-0.5 text-center font-mono text-[0.625rem] tabular-nums leading-none text-fg sm:text-xs">{d.highC}</span>
                      <span className={cn("h-full w-[38%] max-w-3 min-w-1.5 rounded-full", tempClassName)} />
                      <span className="absolute inset-x-0 top-full pt-0.5 text-center font-mono text-[0.625rem] tabular-nums leading-none text-muted sm:text-xs">{d.lowC}</span>
                    </div>
                  </div>
                </div>
                {/* Rainfall */}
                <div className="flex h-16 items-end justify-center border-t border-line">
                  <span className={cn("w-[58%] max-w-5", rainClassName)} style={{ height: `${Math.max(3, (d.rainMm / maxRain) * 100)}%` }} />
                </div>
                <p className="pt-1 text-center font-mono text-[0.625rem] tabular-nums leading-tight text-muted sm:text-xs">{d.rainMm}</p>
                <p className={cn("border-t border-line pb-1 pt-1.5 text-center text-[0.625rem] leading-tight sm:text-xs", best.has(d.month) ? "font-semibold text-fg" : "text-muted")}>
                  <span className="sm:hidden">{monthName(d.month, locale, "narrow")}</span>
                  <span className="hidden sm:inline">{monthName(d.month, locale, "short")}</span>
                </p>
              </div>
            );
          })}
        </div>
      )}
      {table}

      <figcaption className="meta mt-4 flex items-start gap-2 text-muted">
        <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
        {m.climateDemo}
      </figcaption>
    </figure>
  );
}
