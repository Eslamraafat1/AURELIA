"use client";

import { Check } from "lucide-react";
import { useMemo } from "react";
import { Stepper } from "@/components/ui/controls";
import { Picture } from "@/components/ui/Picture";
import { destinations } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { plannerMessages } from "@/i18n/messages/planner";
import { minRooms, STYLE_MULTIPLIER } from "@/lib/pricing";
import type { Destination, TravelStyle, Travelers } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";
import { useStore } from "@/store";
import { StepHeading, type StepProps } from "./StepHeading";

/* ───────────────────────── Step 3 — travellers ───────────────────────── */

export function TravelersStep({ focusHeading }: StepProps) {
  const { c } = useI18n();
  const m = useMessages(plannerMessages);
  const travelers = useStore((s) => s.draft.travelers);
  const patchDraft = useStore((s) => s.patchDraft);

  const update = (patch: Partial<Travelers>) => {
    const next = { ...travelers, ...patch };
    next.adults = Math.max(1, next.adults);
    next.children = Math.max(0, next.children);
    next.rooms = Math.max(1, Math.min(next.rooms, next.adults));
    patchDraft({ travelers: next });
  };

  const suggested = minRooms(travelers);
  const summary = [c.count.adults(travelers.adults), travelers.children > 0 ? c.count.children(travelers.children) : null, c.count.rooms(travelers.rooms)].filter(Boolean).join(" · ");

  return (
    <div>
      <StepHeading index={2} title={m.travelers.heading} lead={m.travelers.lead} focus={focusHeading} />
      <div className="max-w-xl divide-y divide-line border-y border-line">
        <Stepper className="py-5" label={c.labels.adults} hint={c.labels.adultsHint} value={travelers.adults} min={1} max={12} onChange={(adults) => update({ adults })} />
        <Stepper className="py-5" label={c.labels.children} hint={c.labels.childrenHint} value={travelers.children} min={0} max={8} onChange={(children) => update({ children })} />
        <Stepper className="py-5" label={c.labels.rooms} hint={c.labels.perRoom} value={travelers.rooms} min={1} max={Math.max(1, travelers.adults)} onChange={(rooms) => update({ rooms })} />
      </div>
      <div className="mt-5 max-w-xl space-y-3 text-sm" aria-live="polite">
        {travelers.rooms < suggested && <p className="border-s-2 border-gold bg-surface px-4 py-3">{m.travelers.roomsHint(suggested)}</p>}
        {travelers.rooms >= travelers.adults && travelers.adults > 1 && <p className="text-muted">{m.travelers.roomsMax}</p>}
      </div>
      <p className="mt-8 max-w-xl border-t border-line pt-4">
        <span className="eyebrow block text-muted">{m.travelers.party}</span>
        <span className="mt-1 block font-display text-2xl [html[lang=ar]_&]:leading-normal">{summary}</span>
      </p>
    </div>
  );
}

/* ───────────────────────── Step 4 — travel style ───────────────────────── */

export const STYLES: TravelStyle[] = ["luxury", "slow", "adventure", "culture", "romantic", "family", "wellness", "food"];

/** One distinct destination cover per style: the first destination tagged with it that is still free. */
function styleImagery(): Partial<Record<TravelStyle, Destination>> {
  const used = new Set<string>();
  const out: Partial<Record<TravelStyle, Destination>> = {};
  STYLES.forEach((style, i) => {
    const pick =
      destinations.find((d) => d.styles.includes(style) && !used.has(d.slug)) ??
      destinations.find((d) => !used.has(d.slug)) ??
      destinations[destinations.length ? i % destinations.length : 0];
    if (pick) {
      used.add(pick.slug);
      out[style] = pick;
    }
  });
  return out;
}

export function StyleStep({ focusHeading }: StepProps) {
  const { c } = useI18n();
  const m = useMessages(plannerMessages);
  const style = useStore((s) => s.draft.style);
  const patchDraft = useStore((s) => s.patchDraft);
  const imagery = useMemo(() => styleImagery(), []);

  return (
    <div>
      <StepHeading index={3} title={m.style.heading} lead={m.style.lead} focus={focusHeading} />
      <fieldset>
        <legend className="sr-only">{m.style.legend}</legend>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          {STYLES.map((value, i) => {
            const checked = style === value;
            const source = imagery[value];
            const k = STYLE_MULTIPLIER[value];
            const shift = k > 1 ? m.style.estimateShift.higher : k < 1 ? m.style.estimateShift.lower : m.style.estimateShift.neutral;
            return (
              <label key={value} className={cn("group relative block cursor-pointer", i % 2 === 1 && "sm:mt-8")}>
                <input type="radio" name="planner-style" value={value} checked={checked} onChange={() => patchDraft({ style: value })} className="peer sr-only" />
                <span
                  className={cn(
                    "relative block aspect-[3/4] overflow-hidden bg-forest text-ivory outline outline-2 -outline-offset-2 transition-[outline-color] duration-300 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent",
                    checked ? "outline-coral" : "outline-transparent",
                  )}
                >
                  {source && (
                    <Picture
                      image={source.cover}
                      sizes="(min-width: 1280px) 16vw, (min-width: 1024px) 30vw, 46vw"
                      decorative
                      className="absolute inset-0"
                      imgClassName="transition-transform duration-[1.6s] ease-expo group-hover:scale-[1.06]"
                    />
                  )}
                  <span aria-hidden className={cn("absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/30 transition-opacity duration-500", checked ? "opacity-100" : "opacity-85")} />
                  <span className="meta absolute start-3 top-3 text-ivory/80" aria-hidden>
                    N° {pad2(i + 1)}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "absolute end-3 top-3 grid size-8 place-items-center rounded-full border transition-all duration-500 ease-expo",
                      checked ? "border-coral bg-coral text-ink" : "border-ivory/50 text-transparent",
                    )}
                  >
                    <Check className="size-4" strokeWidth={2} />
                  </span>
                  <span className="absolute inset-x-3 bottom-3 sm:inset-x-4 sm:bottom-4">
                    <span className="block font-display text-xl leading-tight sm:text-2xl [html[lang=ar]_&]:leading-normal">{c.style[value]}</span>
                    <span className="mt-1.5 block text-[0.8125rem] leading-snug text-ivory/80">{c.styleLine[value]}</span>
                    <span className="meta mt-2 block text-ivory/60">{shift}</span>
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
