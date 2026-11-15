"use client";

import { ChevronDown, MapPin, Users, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Button } from "@/components/ui/Button";
import { DateRangeField } from "@/components/ui/Calendar";
import { Stepper } from "@/components/ui/controls";
import { destinations, getCountry, getDestination } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { homeMessages } from "@/i18n/messages/home";
import { useEscape, useOutside } from "@/lib/hooks";
import type { PlannerDraft, Travelers } from "@/lib/types";
import { cn, normalize, pad2 } from "@/lib/utils";
import { useStore } from "@/store";

/**
 * B. Quick journey search. Overlaps the hero's bottom edge as one composite bar on desktop and
 * becomes a stacked, sheet-like panel on small screens. Submitting hands the choices to the
 * planner draft (other draft fields are kept) and opens /plan.
 */
export function QuickSearch() {
  const m = useMessages(homeMessages);
  const { c } = useI18n();
  const router = useRouter();
  const patchDraft = useStore((s) => s.patchDraft);

  const [slug, setSlug] = useState<string | null>(null);
  const [start, setStart] = useState<string | null>(null);
  const [end, setEnd] = useState<string | null>(null);
  const [travelers, setTravelers] = useState<Travelers>({ adults: 2, children: 0, rooms: 1 });

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const patch: Partial<PlannerDraft> = { travelers };
    if (slug && getDestination(slug)) patch.destinationSlugs = [slug];
    if (start && end) {
      patch.startDate = start;
      patch.endDate = end;
    }
    patchDraft(patch);
    router.push("/plan");
  };

  return (
    <section aria-label={m.search.label} className="container-x relative z-20 -mt-14 sm:-mt-12">
      <form
        onSubmit={submit}
        className="grid border border-line bg-elevated text-fg shadow-lift md:grid-cols-2 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1.5fr)_minmax(0,1fr)_auto]"
      >
        <DestinationCombobox value={slug} onChange={setSlug} className="border-b border-line md:col-span-2 lg:col-span-1 lg:border-b-0 lg:border-e" />

        <div role="group" aria-label={m.search.dates} className="border-b border-line md:col-span-2 lg:col-span-1 lg:border-b-0 lg:border-e">
          {/* Padding lives on the field itself so its calendar popover aligns with the panel edge (fits 360px). */}
          <DateRangeField
            className="px-5 py-4 lg:px-6 lg:py-5"
            variant="plain"
            startLabel={c.labels.departure}
            endLabel={c.labels.return}
            start={start}
            end={end}
            onChange={(s, e) => {
              setStart(s);
              setEnd(e);
            }}
          />
        </div>

        <TravelersField value={travelers} onChange={setTravelers} className="border-b border-line md:border-b-0 md:border-e" />

        <div className="flex items-stretch p-3 lg:p-2.5">
          <Button type="submit" size="lg" arrow className="h-14 w-full lg:h-full lg:min-h-16" aria-describedby="quick-search-note">
            {m.search.submit}
          </Button>
          <span id="quick-search-note" className="sr-only">
            {m.search.note}
          </span>
        </div>
      </form>
    </section>
  );
}

/* ───────────────────────── Where to? ───────────────────────── */

function DestinationCombobox({ value, onChange, className }: { value: string | null; onChange: (slug: string | null) => void; className?: string }) {
  const m = useMessages(homeMessages);
  const { tx, locale } = useI18n();
  const id = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  useOutside(wrapRef, () => setOpen(false), open);

  const selected = value ? getDestination(value) : undefined;

  const options = useMemo(() => {
    const q = selected ? "" : normalize(query);
    const list = destinations.map((destination) => {
      const country = getCountry(destination.countryCode);
      return { destination, country, haystack: normalize(`${destination.name.en} ${destination.name.ar} ${country?.name.en ?? ""} ${country?.name.ar ?? ""} ${destination.region.en} ${destination.region.ar}`) };
    });
    const filtered = q ? list.filter((item) => item.haystack.includes(q)) : list;
    return [...filtered].sort((a, b) => a.destination.name[locale].localeCompare(b.destination.name[locale], locale));
  }, [query, selected, locale]);

  const activeIndex = Math.min(active, Math.max(0, options.length - 1));
  const optionId = (index: number) => `${id}-option-${index}`;

  const scrollTo = (index: number) => {
    requestAnimationFrame(() => listRef.current?.querySelector(`[data-index="${index}"]`)?.scrollIntoView({ block: "nearest" }));
  };

  const choose = (slug: string) => {
    onChange(slug);
    setQuery("");
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setOpen(true);
        return;
      }
      if (!options.length) return;
      const next = (activeIndex + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
      setActive(next);
      scrollTo(next);
    } else if (event.key === "Home" && open) {
      event.preventDefault();
      setActive(0);
      scrollTo(0);
    } else if (event.key === "End" && open) {
      event.preventDefault();
      setActive(options.length - 1);
      scrollTo(options.length - 1);
    } else if (event.key === "Enter" && open && options[activeIndex]) {
      event.preventDefault();
      choose(options[activeIndex].destination.slug);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
    }
  };

  return (
    <div ref={wrapRef} className={cn("relative", className)}>
      <div className="flex items-center gap-3 px-5 py-4 lg:px-6 lg:py-5">
        <MapPin aria-hidden className="size-5 shrink-0 text-accent-text" strokeWidth={1.5} />
        <div className="min-w-0 flex-1">
          <label htmlFor={`${id}-input`} className="eyebrow block text-muted">
            {m.search.where}
          </label>
          <input
            ref={inputRef}
            id={`${id}-input`}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-controls={`${id}-list`}
            aria-autocomplete="list"
            aria-activedescendant={open && options[activeIndex] ? optionId(activeIndex) : undefined}
            aria-describedby={`${id}-help`}
            autoComplete="off"
            spellCheck={false}
            placeholder={m.search.wherePlaceholder}
            value={selected ? tx(selected.name) : query}
            onChange={(event) => {
              if (selected) onChange(null);
              setQuery(event.target.value);
              setActive(0);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onClick={() => setOpen(true)}
            onKeyDown={onKeyDown}
            className="mt-1 h-7 w-full min-w-0 truncate bg-transparent text-[0.95rem] outline-none placeholder:text-muted"
          />
          <span id={`${id}-help`} className="sr-only">
            {m.search.whereHelp}
          </span>
        </div>
        {selected ? (
          <button
            type="button"
            aria-label={m.search.clear}
            onClick={() => {
              onChange(null);
              setQuery("");
              inputRef.current?.focus();
            }}
            className="grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors hover:text-fg"
          >
            <X className="size-4" strokeWidth={1.5} />
          </button>
        ) : (
          <ChevronDown aria-hidden className={cn("size-4 shrink-0 text-muted transition-transform duration-300", open && "rotate-180")} strokeWidth={1.5} />
        )}
      </div>

      <div
        className={cn(
          "absolute inset-x-0 top-full z-40 -mx-px mt-px border border-line bg-elevated shadow-lift lg:end-auto lg:w-[26rem] lg:max-w-[90vw]",
          !open && "hidden",
        )}
      >
        <ul ref={listRef} id={`${id}-list`} role="listbox" aria-label={m.search.options} className="max-h-[min(19rem,50vh)] overflow-y-auto overscroll-contain py-1">
          {options.map(({ destination, country }, index) => {
            const isActive = index === activeIndex;
            const isSelected = destination.slug === value;
            return (
              <li
                key={destination.slug}
                id={optionId(index)}
                data-index={index}
                role="option"
                aria-selected={isSelected}
                // Keep focus in the input so the popover does not close before the click lands.
                onPointerDown={(event) => event.preventDefault()}
                onClick={() => choose(destination.slug)}
                onPointerMove={() => setActive(index)}
                className={cn("flex min-h-12 cursor-pointer items-baseline gap-4 px-5 py-2.5 transition-colors", isActive && "bg-surface")}
              >
                <span className="meta w-6 shrink-0 text-muted">{pad2(destinations.indexOf(destination) + 1)}</span>
                <span className="min-w-0 flex-1">
                  <span className="font-display text-xl leading-tight [html[lang=ar]_&]:leading-normal">{tx(destination.name)}</span>
                  {country && <span className="meta ms-3 text-muted">{tx(country.name)}</span>}
                </span>
                {isSelected && <span aria-hidden className="size-1.5 shrink-0 self-center rounded-full bg-accent" />}
              </li>
            );
          })}
        </ul>
        {options.length === 0 && <p className="px-5 py-4 text-sm text-muted">{m.search.noMatch}</p>}
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {open ? (options.length === 0 ? m.search.noMatch : "") : ""}
      </span>
    </div>
  );
}

/* ───────────────────────── Travellers ───────────────────────── */

function TravelersField({ value, onChange, className }: { value: Travelers; onChange: (value: Travelers) => void; className?: string }) {
  const m = useMessages(homeMessages);
  const { c } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  useOutside(ref, () => setOpen(false), open);
  useEscape(() => setOpen(false), open);

  const summary = [c.count.adults(value.adults), value.children > 0 ? c.count.children(value.children) : null, c.count.rooms(value.rooms)].filter(Boolean).join(" · ");

  return (
    <div ref={ref} className={cn("relative", className)}>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-full w-full items-center gap-3 px-5 py-4 text-start lg:px-6 lg:py-5"
      >
        <Users aria-hidden className="size-5 shrink-0 text-accent-text" strokeWidth={1.5} />
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="eyebrow text-muted">{m.search.travellers}</span>
          <span className="truncate text-[0.95rem]">{summary}</span>
        </span>
        <ChevronDown aria-hidden className={cn("size-4 shrink-0 text-muted transition-transform duration-300", open && "rotate-180")} strokeWidth={1.5} />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={m.search.travellersDialog}
          className="absolute inset-x-0 top-full z-40 -mx-px mt-px border border-line bg-elevated p-5 shadow-lift md:start-auto md:w-[22rem]"
        >
          <div className="grid gap-5">
            <Stepper
              label={c.labels.adults}
              hint={c.labels.adultsHint}
              value={value.adults}
              min={1}
              max={10}
              onChange={(adults) => onChange({ ...value, adults, rooms: Math.min(value.rooms, adults) })}
            />
            <Stepper label={c.labels.children} hint={c.labels.childrenHint} value={value.children} min={0} max={8} onChange={(children) => onChange({ ...value, children })} />
            <Stepper label={c.labels.rooms} value={value.rooms} min={1} max={Math.max(1, value.adults)} onChange={(rooms) => onChange({ ...value, rooms })} />
          </div>
          <Button variant="outline" size="sm" className="mt-6 w-full" onClick={() => setOpen(false)}>
            {c.actions.done}
          </Button>
        </div>
      )}
    </div>
  );
}
