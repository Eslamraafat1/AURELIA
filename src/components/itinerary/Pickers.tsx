"use client";

import { Check, Star } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { DemoBadge, SearchInput } from "@/components/ui/controls";
import { Modal } from "@/components/ui/Modal";
import { Picture } from "@/components/ui/Picture";
import { experiences, getDestination, staysForDestination } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { itineraryMessages } from "@/i18n/messages/itinerary";
import { roomNightCost } from "@/lib/pricing";
import type { Experience, ItineraryDay, Journey } from "@/lib/types";
import { cn, normalize } from "@/lib/utils";
import { useStore } from "@/store";
import { toast } from "@/store/ui";

interface PickerProps {
  journey: Journey;
  /** The day being edited; null closes the dialog. */
  dayId: string | null;
  onClose: () => void;
}

const findDay = (journey: Journey, dayId: string | null) => {
  const index = journey.days.findIndex((d) => d.id === dayId);
  return index < 0 ? null : { day: journey.days[index], index };
};

/* ───────────────────────── Accommodation ───────────────────────── */

export function StayModal({ journey, dayId, onClose }: PickerProps) {
  const { tx } = useI18n();
  const m = useMessages(itineraryMessages);
  const found = findDay(journey, dayId);
  const destination = found ? getDestination(found.day.destinationSlug) : undefined;
  const label = found ? m.stay.modalTitle(m.day.label(found.index + 1), destination ? tx(destination.name) : m.day.unknownDestination) : m.stay.heading;
  return (
    <Modal open={!!found} onClose={onClose} label={label} className="sm:max-w-2xl">
      {found && <StayPicker journey={journey} day={found.day} title={label} onClose={onClose} />}
    </Modal>
  );
}

const NONE = "none";
const keyOf = (staySlug: string, roomId: string) => `${staySlug}::${roomId}`;

function StayPicker({ journey, day, title, onClose }: { journey: Journey; day: ItineraryDay; title: string; onClose: () => void }) {
  const { c, tx, money, num } = useI18n();
  const m = useMessages(itineraryMessages);
  const setDayStay = useStore((s) => s.setDayStay);
  const options = staysForDestination(day.destinationSlug).filter((s) => s.rooms.length > 0);

  const [choice, setChoice] = useState<string>(() => {
    const current = options.find((s) => s.slug === day.staySlug);
    if (!current) return NONE;
    return keyOf(current.slug, (current.rooms.find((r) => r.id === day.roomId) ?? current.rooms[0]).id);
  });
  const [applyAll, setApplyAll] = useState(true);

  const apply = () => {
    if (choice === NONE) {
      setDayStay(journey.id, day.id, null, null, applyAll);
      toast(m.stay.cleared);
    } else {
      const [staySlug, roomId] = choice.split("::");
      const stay = options.find((s) => s.slug === staySlug);
      setDayStay(journey.id, day.id, staySlug, roomId, applyAll);
      if (stay) toast(m.stay.updated(tx(stay.name)), { tone: "success" });
    }
    onClose();
  };

  const radio = (value: string, body: ReactNode) => {
    const checked = choice === value;
    return (
      <label className="relative block cursor-pointer">
        <input type="radio" name="stay-choice" value={value} checked={checked} onChange={() => setChoice(value)} className="peer sr-only" data-autofocus={checked ? "" : undefined} />
        <span
          className={cn(
            "flex items-center gap-3 border px-4 py-3 transition-colors duration-300 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
            checked ? "border-primary bg-surface" : "border-line hover:border-line-strong",
          )}
        >
          <span aria-hidden className={cn("grid size-5 shrink-0 place-items-center rounded-full border", checked ? "border-primary bg-primary text-on-primary" : "border-line-strong")}>
            {checked && <Check className="size-3" strokeWidth={2.5} />}
          </span>
          {body}
        </span>
      </label>
    );
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        apply();
      }}
    >
      <div className="p-5 pe-14 pt-6 sm:p-8 sm:pe-16">
        <h2 dir="auto" className="display text-d4">
          {title}
        </h2>
        <p className="mt-3 text-sm text-muted">{m.stay.modalLead}</p>
      </div>

      <div className="space-y-7 px-5 pb-6 sm:px-8">
        {options.length === 0 && (
          <div className="border border-dashed border-line-strong p-5">
            <p className="text-muted">{m.stay.noStays}</p>
            <ButtonLink href="/stays" variant="outline" size="sm" className="mt-4" arrow>
              {m.stay.browse}
            </ButtonLink>
          </div>
        )}

        {options.map((stay) => (
          <fieldset key={stay.slug}>
            <legend className="sr-only">{m.stay.rooms(tx(stay.name))}</legend>
            <div className="flex items-center gap-4">
              {stay.images[0] && <Picture image={stay.images[0]} sizes="96px" decorative className="size-20 shrink-0 sm:size-24" />}
              <div className="min-w-0">
                <p className="eyebrow text-muted">{c.stayType[stay.type]}</p>
                <p className="mt-1 font-display text-2xl leading-tight [html[lang=ar]_&]:leading-normal">{tx(stay.name)}</p>
                <p className="meta mt-1 inline-flex items-center gap-1.5 text-muted">
                  <Star aria-hidden className="size-3.5 fill-gold text-gold" />
                  <span className="sr-only">{c.labels.rating}: </span>
                  {num(stay.rating, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
                  <span aria-hidden>·</span>
                  <span className="truncate">{tx(stay.locationLabel)}</span>
                </p>
              </div>
            </div>
            <div className="mt-3 space-y-2">
              {stay.rooms.map((room) => (
                <div key={room.id}>
                  {radio(
                    keyOf(stay.slug, room.id),
                    <>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{tx(room.name)}</span>
                        <span className="meta block text-muted">
                          {tx(room.beds)} · {c.labels.sleeps(room.sleeps)}
                        </span>
                      </span>
                      <span className="shrink-0 text-end">
                        <span className="block tabular-nums">{money(roomNightCost(room, journey.travelers))}</span>
                        <span className="meta block text-muted">{m.stay.perNight(journey.travelers.rooms)}</span>
                      </span>
                    </>,
                  )}
                </div>
              ))}
            </div>
          </fieldset>
        ))}

        {radio(
          NONE,
          <span className="min-w-0 flex-1">
            <span className="block font-medium">{m.stay.noneOption}</span>
            <span className="meta block text-muted">{m.stay.noneOptionHint}</span>
          </span>,
        )}
      </div>

      <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-4 border-t border-line bg-elevated px-5 py-4 sm:px-8">
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
          <input type="checkbox" checked={applyAll} onChange={(event) => setApplyAll(event.target.checked)} className="size-5 accent-[var(--accent)]" />
          {m.stay.applyAll}
        </label>
        <div className="flex items-center gap-3">
          <DemoBadge className="hidden sm:inline-flex">{c.labels.demo}</DemoBadge>
          <Button type="submit">{m.stay.apply}</Button>
        </div>
      </div>
    </form>
  );
}

/* ───────────────────────── Experiences ───────────────────────── */

export function ExperienceModal({ journey, dayId, onClose }: PickerProps) {
  const m = useMessages(itineraryMessages);
  const found = findDay(journey, dayId);
  const label = found ? m.add.modalTitle(m.day.label(found.index + 1)) : m.add.experience;
  return (
    <Modal open={!!found} onClose={onClose} label={label} className="sm:max-w-2xl">
      {found && <ExperiencePicker journey={journey} day={found.day} dayLabel={m.day.label(found.index + 1)} title={label} onClose={onClose} />}
    </Modal>
  );
}

function ExperiencePicker({ journey, day, dayLabel, title, onClose }: { journey: Journey; day: ItineraryDay; dayLabel: string; title: string; onClose: () => void }) {
  const { c, tx, money } = useI18n();
  const m = useMessages(itineraryMessages);
  const addExperienceToDay = useStore((s) => s.addExperienceToDay);
  const [query, setQuery] = useState("");

  const index = useMemo(
    () =>
      experiences.map((experience) => {
        const place = getDestination(experience.destinationSlug);
        return {
          experience,
          text: normalize([experience.title.en, experience.title.ar, place?.name.en ?? "", place?.name.ar ?? "", experience.category, c.experienceCategory[experience.category]].join(" ")),
        };
      }),
    [c],
  );
  const needle = normalize(query);
  const matches = index.filter((x) => !needle || x.text.includes(needle)).map((x) => x.experience);
  const here = matches.filter((e) => e.destinationSlug === day.destinationSlug);
  const elsewhere = matches.filter((e) => e.destinationSlug !== day.destinationSlug);
  const inDay = new Set(day.items.map((it) => it.experienceSlug).filter(Boolean));
  const destination = getDestination(day.destinationSlug);

  const add = (experience: Experience) => {
    addExperienceToDay(journey.id, day.id, experience.slug);
    toast(m.add.added(tx(experience.title), dayLabel), { tone: "success" });
    onClose();
  };

  const group = (heading: string, list: Experience[]) =>
    list.length > 0 && (
      <section>
        <h3 className="eyebrow sticky top-0 z-[1] bg-elevated py-2 text-muted">{heading}</h3>
        <ul className="divide-y divide-line">
          {list.map((experience) => {
            const name = tx(experience.title);
            const place = getDestination(experience.destinationSlug);
            return (
              <li key={experience.slug} className="flex items-center gap-3 py-3">
                {experience.images[0] && <Picture image={experience.images[0]} sizes="64px" decorative className="size-16 shrink-0" />}
                <div className="min-w-0 flex-1">
                  <p className="meta truncate text-muted">
                    <span className="text-accent-text">{c.experienceCategory[experience.category]}</span>
                    {place && ` · ${tx(place.name)}`} · {c.count.hours(experience.durationHours)}
                  </p>
                  <p className="mt-0.5 font-medium leading-snug">{name}</p>
                  <p className="mt-0.5 text-sm tabular-nums">
                    {money(experience.pricePerPerson)} <span className="meta text-muted">{c.labels.perPerson}</span>
                    {inDay.has(experience.slug) && <span className="meta ms-2 text-accent-text">· {m.add.already}</span>}
                  </p>
                </div>
                <Button variant="outline" size="sm" aria-label={m.add.addNamed(name)} onClick={() => add(experience)}>
                  {m.add.add}
                </Button>
              </li>
            );
          })}
        </ul>
      </section>
    );

  return (
    <div className="p-5 pt-6 sm:p-8">
      <h2 className="display pe-10 text-d4">{title}</h2>
      <div className="mt-5">
        <SearchInput value={query} onChange={setQuery} label={m.add.search} placeholder={m.add.searchPlaceholder} />
        <p className="meta mt-2 text-muted" role="status" aria-live="polite">
          {m.add.results(matches.length)}
        </p>
      </div>
      <div className="mt-4 space-y-6">
        {matches.length === 0 && (
          <p className="border border-dashed border-line-strong p-5 text-muted">
            {c.labels.noResults}. {c.labels.noResultsHint}
          </p>
        )}
        {group(m.add.inDestination(destination ? tx(destination.name) : m.day.unknownDestination), here)}
        {group(m.add.elsewhere, elsewhere)}
      </div>
      <DemoBadge className="mt-6" />
    </div>
  );
}
