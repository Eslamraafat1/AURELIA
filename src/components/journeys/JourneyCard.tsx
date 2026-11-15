"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { getDestination, resolve } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { journeysMessages } from "@/i18n/messages/journeys";
import { journeyTotals, partySize } from "@/lib/pricing";
import type { Journey, JourneyStatus } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";
import { routeStops } from "@/store/itinerary";

const STATUSES: JourneyStatus[] = ["draft", "saved", "completed"];

export function JourneyCard({
  journey,
  index,
  onRename,
  onDuplicate,
  onDelete,
  onStatus,
}: {
  journey: Journey;
  index: number;
  onRename: (journey: Journey) => void;
  onDuplicate: (journey: Journey) => void;
  onDelete: (journey: Journey) => void;
  onStatus: (journey: Journey, status: JourneyStatus) => void;
}) {
  const { c, tx, money, date, dateRange } = useI18n();
  const m = useMessages(journeysMessages);
  const stops = resolve(routeStops(journey.days), getDestination);
  const cover = stops[0] ?? resolve(journey.destinationSlugs, getDestination)[0];
  const totals = journeyTotals(journey);
  const href = `/itinerary/${journey.id}`;
  const items = journey.days.flatMap((d) => d.items);
  const done = items.filter((it) => it.completed).length;
  const t = journey.travelers;
  const openLabel = journey.status === "draft" ? m.card.continue : journey.status === "completed" ? m.card.view : m.card.open;
  const textAction = "label-caps link-line min-h-11 pb-1 text-muted transition-colors hover:text-fg";

  return (
    <article className="grid gap-5 border-t border-line pt-6 md:grid-cols-12 md:gap-8">
      <Link href={href} tabIndex={-1} aria-hidden className={cn("group relative block overflow-hidden md:col-span-5", index % 2 === 1 && "md:order-2")}>
        {cover ? (
          <Picture
            image={cover.cover}
            sizes="(min-width: 768px) 40vw, 100vw"
            decorative
            className="aspect-[16/10] md:aspect-auto md:h-full md:min-h-72"
            imgClassName="transition-transform duration-[1.6s] ease-expo group-hover:scale-[1.05]"
          />
        ) : (
          <div className="aspect-[16/10] bg-[linear-gradient(135deg,var(--color-forest-2),var(--color-forest)_45%,var(--color-ink))] md:aspect-auto md:h-full md:min-h-72" />
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/25" />
        <span className="meta absolute start-4 top-4 text-ivory">N° {pad2(index + 1)}</span>      </Link>

      <div className="flex min-w-0 flex-col md:col-span-7">
        <p className="eyebrow flex flex-wrap gap-x-3 gap-y-1 text-muted">
          <span className="text-accent-text">{c.journeyStatus[journey.status]}</span>
          <span>· {c.count.days(journey.days.length)}</span>
          {journey.style && <span>· {c.style[journey.style]}</span>}
        </p>
        <h3 className="display mt-3 text-d4">
          <Link href={href} dir="auto" className="link-line break-words pb-1">
            {journey.name}
          </Link>
        </h3>

        <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.95rem]">
          {stops.length === 0 && <span className="text-muted">{m.card.noRoute}</span>}
          {stops.map((d, i) => (
            <Fragment key={`${d.slug}-${i}`}>
              {i > 0 && <ArrowRight aria-hidden className="flip-rtl size-3.5 shrink-0 text-muted" strokeWidth={1.5} />}
              <span>{tx(d.name)}</span>
            </Fragment>
          ))}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-4 sm:grid-cols-3">
          <div className="min-w-0">
            <dt className="eyebrow text-muted">{c.labels.dates}</dt>
            <dd className="mt-1 text-sm">{journey.startDate && journey.endDate ? dateRange(journey.startDate, journey.endDate) : m.card.datesOpen}</dd>
          </div>
          <div className="min-w-0">
            <dt className="eyebrow text-muted">{c.labels.travelers}</dt>
            <dd className="mt-1 text-sm">
              {[c.count.adults(t.adults), t.children > 0 ? c.count.children(t.children) : null].filter(Boolean).join(" · ")}
              <span className="meta block text-muted">{c.count.rooms(t.rooms)}</span>
            </dd>
          </div>
          <div className="col-span-2 min-w-0 sm:col-span-1">
            <dt className="eyebrow text-muted">
              {m.card.estimate} · {c.labels.demo}
            </dt>
            <dd className="mt-1">
              <span className="font-display text-2xl tabular-nums">{money(totals.total)}</span>
              <span className="meta block text-muted">
                {money(totals.perPerson)} {m.card.perPerson} · {c.count.travelers(partySize(t))}
              </span>
            </dd>
          </div>
        </dl>

        <p className="meta mt-4 flex flex-wrap gap-x-4 gap-y-1 text-muted">
          <span>{m.card.updated(date(journey.updatedAt.slice(0, 10), "medium"))}</span>
          {items.length > 0 && <span>{m.card.progress(done, items.length)}</span>}
        </p>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5">
          <ButtonLink href={href} arrow>
            {openLabel}
          </ButtonLink>
          <button type="button" className={textAction} aria-label={m.card.renameNamed(journey.name)} onClick={() => onRename(journey)}>
            {m.card.rename}
          </button>
          <button type="button" className={textAction} aria-label={m.card.duplicateNamed(journey.name)} onClick={() => onDuplicate(journey)}>
            {m.card.duplicate}
          </button>
          <button type="button" className={cn(textAction, "hover:text-accent-text")} aria-label={m.card.deleteNamed(journey.name)} onClick={() => onDelete(journey)}>
            {m.card.delete}
          </button>
          <label className="ms-auto flex items-center gap-2">
            <span className="meta text-muted">{m.card.status}</span>
            <select
              aria-label={m.card.statusFor(journey.name)}
              value={journey.status}
              onChange={(event) => onStatus(journey, event.target.value as JourneyStatus)}
              className="h-11 cursor-pointer border border-line-strong bg-transparent px-3 text-sm transition-colors hover:border-fg [&>option]:bg-elevated [&>option]:text-fg"
            >
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {c.journeyStatus[status]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </article>
  );
}
