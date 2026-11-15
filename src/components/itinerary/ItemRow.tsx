"use client";

import { ArrowDown, ArrowUp, Pencil, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { getExperience } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { itineraryMessages } from "@/i18n/messages/itinerary";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import { convert, experienceCost, partySize } from "@/lib/pricing";
import type { ItineraryItem, Travelers } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useStore } from "@/store";
import { toast } from "@/store/ui";
import { IconButton, parseAmount, useToUSD } from "./shared";

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

/* ───────────────────────── Activity form (add custom / edit any item) ───────────────────────── */

export interface ActivityValues {
  title: string;
  time: string | undefined;
  /** USD for the whole party; undefined when the field was left untouched. */
  cost: number | undefined;
}

export function ActivityForm({
  heading,
  initial,
  withTitle = true,
  withCost = true,
  submitLabel,
  onSubmit,
  onCancel,
}: {
  heading?: string;
  initial?: { title?: string; time?: string; costUSD?: number };
  withTitle?: boolean;
  withCost?: boolean;
  submitLabel: string;
  onSubmit: (values: ActivityValues) => void;
  onCancel: () => void;
}) {
  const { c } = useI18n();
  const m = useMessages(itineraryMessages);
  const currency = useStore((s) => s.currency);
  const toUSD = useToUSD();
  const uid = useId();
  const initialCost = initial?.costUSD ? String(Math.round(convert(initial.costUSD, currency))) : "";
  const [title, setTitle] = useState(initial?.title ?? "");
  const [time, setTime] = useState(initial?.time ?? "");
  const [cost, setCost] = useState(initialCost);
  const [submitted, setSubmitted] = useState(false);

  const costAmount = cost.trim() === "" ? 0 : parseAmount(cost);
  const titleError = withTitle && !title.trim();
  const costError = withCost && costAmount === null;

  return (
    <form
      noValidate
      className="mt-3 border border-line bg-elevated p-4"
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
        if (titleError || costError) return;
        onSubmit({
          title: title.trim(),
          time: TIME_PATTERN.test(time) ? time : undefined,
          // An untouched cost keeps its exact stored value (no currency round-trip drift).
          cost: !withCost || cost === initialCost ? undefined : toUSD(costAmount ?? 0),
        });
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.stopPropagation();
          onCancel();
        }
      }}
    >
      {heading && <p className="eyebrow mb-3 text-muted">{heading}</p>}
      <div className="grid gap-3 sm:grid-cols-12">
        {withTitle && (
          <label className="block sm:col-span-12">
            <span className="meta mb-1.5 block text-muted">{m.item.title}</span>
            <input
              type="text"
              dir="auto"
              autoFocus
              maxLength={120}
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              aria-invalid={(submitted && titleError) || undefined}
              aria-describedby={submitted && titleError ? `${uid}-title` : undefined}
              className="field h-12 py-0"
            />
            {submitted && titleError && (
              <span id={`${uid}-title`} role="alert" className="mt-1.5 block text-sm text-accent-text">
                {m.item.errorTitle}
              </span>
            )}
          </label>
        )}
        <label className={cn("block", withCost ? "sm:col-span-5" : "sm:col-span-12")}>
          <span className="meta mb-1.5 block text-muted">{m.item.time}</span>
          <input type="time" autoFocus={!withTitle} value={time} onChange={(event) => setTime(event.target.value)} className="field h-12 py-0" />
        </label>
        {withCost && (
          <label className="block sm:col-span-7">
            <span className="meta mb-1.5 block text-muted">{m.item.cost(currency)}</span>
            <input
              type="text"
              inputMode="decimal"
              dir="ltr"
              autoComplete="off"
              value={cost}
              onChange={(event) => setCost(event.target.value)}
              aria-invalid={(submitted && costError) || undefined}
              aria-describedby={submitted && costError ? `${uid}-cost` : undefined}
              className="field h-12 py-0 text-start tabular-nums"
            />
            {submitted && costError && (
              <span id={`${uid}-cost`} role="alert" className="mt-1.5 block text-sm text-accent-text">
                {m.item.errorCost}
              </span>
            )}
          </label>
        )}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button type="submit" size="sm">
          {submitLabel}
        </Button>
        <Button variant="outline" size="sm" onClick={onCancel}>
          {c.actions.cancel}
        </Button>
      </div>
    </form>
  );
}

/* ───────────────────────── One itinerary item ───────────────────────── */

export function ItemRow({
  journeyId,
  dayId,
  dayLabel,
  item,
  index,
  count,
  travelers,
  otherDays,
  announce,
}: {
  journeyId: string;
  dayId: string;
  dayLabel: string;
  item: ItineraryItem;
  index: number;
  count: number;
  travelers: Travelers;
  otherDays: { id: string; label: string }[];
  announce: (message: string) => void;
}) {
  const { c, tx, money } = useI18n();
  const m = useMessages(itineraryMessages);
  const moveItem = useStore((s) => s.moveItem);
  const removeItem = useStore((s) => s.removeItem);
  const updateItem = useStore((s) => s.updateItem);
  const toggleItemCompleted = useStore((s) => s.toggleItemCompleted);
  const moveItemToDay = useStore((s) => s.moveItemToDay);
  const [editing, setEditing] = useState(false);

  const experience = item.kind === "experience" && item.experienceSlug ? getExperience(item.experienceSlug) : undefined;
  const isCustom = item.kind === "custom";
  const missing = !isCustom && !experience;
  const title = isCustom ? item.title || m.item.custom : experience ? tx(experience.title) : m.item.unavailable;
  const cost = isCustom ? (item.cost ?? 0) : experience ? experienceCost(experience, travelers) : 0;
  const kindLabel = isCustom ? m.item.custom : experience ? c.experienceCategory[experience.category] : c.labels.notFound;

  const move = (direction: -1 | 1) => {
    moveItem(journeyId, dayId, item.id, direction);
    announce(m.item.moved(title, index + 1 + direction, count));
  };

  return (
    <motion.li layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: DURATION.fast, ease: EASE_EXPO }} className="py-3">
      <div className="flex items-start gap-2">
        <label className="-ms-2.5 -mt-1.5 grid size-11 shrink-0 cursor-pointer place-items-center">
          <input
            type="checkbox"
            checked={item.completed}
            onChange={() => {
              toggleItemCompleted(journeyId, dayId, item.id);
              announce(item.completed ? m.item.markedTodo(title) : m.item.markedDone(title));
            }}
            aria-label={m.item.toggle(title)}
            className="size-5 cursor-pointer accent-[var(--accent)]"
          />
        </label>
        {experience?.images[0] && <Picture image={experience.images[0]} sizes="56px" decorative className="hidden size-14 shrink-0 min-[440px]:block" />}
        <div className="min-w-0 flex-1">
          <p className="meta flex flex-wrap gap-x-2 text-muted">
            {item.time && (
              <time dir="ltr" data-latin="mono" className="text-accent-text">
                {item.time}
              </time>
            )}
            <span>{kindLabel}</span>
            {item.completed && <span>· {m.item.done}</span>}
          </p>
          <p dir={isCustom ? "auto" : undefined} className={cn("mt-0.5 break-words font-medium", item.completed && "text-muted line-through", missing && "italic text-muted")}>
            {experience ? (
              <Link href={`/experiences/${experience.slug}`} className="link-line pb-0.5">
                {title}
              </Link>
            ) : (
              title
            )}
          </p>
          {!missing && (
            <p className="mt-1 text-sm tabular-nums">
              {cost > 0 ? (
                <>
                  {money(cost)} <span className="meta text-muted">{m.item.forParty(c.count.travelers(partySize(travelers)))}</span>
                </>
              ) : (
                <span className="meta text-muted">{m.item.noCost}</span>
              )}
            </p>
          )}
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-1.5 ps-[2.125rem]">
        <IconButton label={m.item.moveUp(title)} disabled={index === 0} onClick={() => move(-1)}>
          <ArrowUp className="size-4" strokeWidth={1.5} />
        </IconButton>
        <IconButton label={m.item.moveDown(title)} disabled={index === count - 1} onClick={() => move(1)}>
          <ArrowDown className="size-4" strokeWidth={1.5} />
        </IconButton>
        {!missing && (
          <IconButton label={m.item.edit(title)} aria-expanded={editing} onClick={() => setEditing((v) => !v)}>
            <Pencil className="size-4" strokeWidth={1.5} />
          </IconButton>
        )}
        <IconButton
          label={m.item.remove(title)}
          onClick={() => {
            removeItem(journeyId, dayId, item.id);
            toast(m.item.removed(title, dayLabel));
          }}
        >
          <Trash2 className="size-4" strokeWidth={1.5} />
        </IconButton>
        {otherDays.length > 0 && (
          <select
            aria-label={m.item.moveTo(title)}
            value=""
            onChange={(event) => {
              const target = otherDays.find((d) => d.id === event.target.value);
              if (!target) return;
              moveItemToDay(journeyId, dayId, item.id, target.id);
              toast(m.item.movedTo(title, target.label));
            }}
            className="h-11 max-w-[9.5rem] cursor-pointer rounded-full border border-line bg-transparent px-4 text-[0.8125rem] transition-colors hover:border-fg [&>option]:bg-elevated [&>option]:text-fg"
          >
            <option value="">{m.item.moveToPlaceholder}</option>
            {otherDays.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
        )}
      </div>

      {editing && !missing && (
        <ActivityForm
          initial={{ title: item.title, time: item.time, costUSD: item.cost }}
          withTitle={isCustom}
          withCost={isCustom}
          submitLabel={m.item.save}
          onCancel={() => setEditing(false)}
          onSubmit={(values) => {
            updateItem(journeyId, dayId, item.id, {
              time: values.time,
              ...(isCustom ? { title: values.title } : {}),
              ...(isCustom && values.cost !== undefined ? { cost: values.cost } : {}),
            });
            setEditing(false);
            announce(m.item.updated(isCustom ? values.title : title));
          }}
        />
      )}
    </motion.li>
  );
}
