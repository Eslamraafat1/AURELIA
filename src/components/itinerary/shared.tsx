"use client";

/**
 * Small building blocks shared by the planner, the itinerary workspace and My Journeys:
 * guarded data lookups, the route → globe mapping, an animated money figure, a currency-aware
 * amount field, icon buttons and the confirm dialog.
 */
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useEffect, useState, type ComponentProps, type ReactNode } from "react";
import type { GlobeMarker } from "@/components/globe";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { getCountry, getDestination } from "@/data";
import { useI18n } from "@/i18n";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { EASE_EXPO } from "@/lib/motion";
import { convert, toUSD } from "@/lib/pricing";
import type { Destination, GeoPoint, L } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useStore } from "@/store";

/** Country name of a destination, or null when the country table does not know the code. */
export function countryNameOf(destination: Destination): L | null {
  try {
    return getCountry(destination.countryCode).name;
  } catch {
    return null;
  }
}

/** Arabic-Indic and Persian digits → Western digits, so amounts typed on any keyboard parse. */
export function toLatinDigits(text: string): string {
  return text
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/٫/g, ".");
}

/** Parse a user-typed amount. Returns null when it is not a non-negative number. */
export function parseAmount(text: string): number | null {
  const clean = toLatinDigits(text).replace(/[^\d.]/g, "");
  if (!clean) return null;
  const value = Number.parseFloat(clean);
  return Number.isFinite(value) && value >= 0 ? value : null;
}

const roundCents = (n: number) => Math.round(n * 100) / 100;

/**
 * Ordered stops → globe props. A destination visited twice gets one marker (numbered by its first
 * visit) while the route line still passes through it each time. Unknown slugs are skipped.
 */
export function buildRoute(stopSlugs: string[], label: (destination: Destination) => string): { markers: GlobeMarker[]; route: GeoPoint[]; stops: Destination[] } {
  const markers: GlobeMarker[] = [];
  const route: GeoPoint[] = [];
  const stops: Destination[] = [];
  const seen = new Set<string>();
  for (const slug of stopSlugs) {
    const destination = getDestination(slug);
    if (!destination) continue;
    route.push(destination.coords);
    stops.push(destination);
    if (seen.has(slug)) continue;
    seen.add(slug);
    markers.push({ id: slug, coords: destination.coords, label: label(destination), badge: String(route.length) });
  }
  return { markers, route, stops };
}

/** A USD amount in the visitor's currency that glides to its new value when it changes. */
export function AnimatedMoney({ usd, className }: { usd: number; className?: string }) {
  const { money } = useI18n();
  const reduce = usePrefersReducedMotion();
  const value = useMotionValue(usd);
  const text = useTransform(value, (v) => money(Math.round(v)));

  useEffect(() => {
    const controls = animate(value, usd, { duration: reduce ? 0 : 0.6, ease: EASE_EXPO });
    return () => controls.stop();
  }, [usd, value, reduce]);

  return (
    <span className={cn("whitespace-nowrap tabular-nums", className)}>
      <span className="sr-only">{money(usd)}</span>
      <motion.span aria-hidden>{text}</motion.span>
    </span>
  );
}

/**
 * Amount field in the visitor's currency, backed by a USD value. While the field is focused it
 * shows exactly what was typed; otherwise it mirrors the stored value (so a currency switch or a
 * slider move updates it without effects).
 */
export function CurrencyAmountInput({
  usd,
  onCommit,
  label,
  hideLabel,
  className,
  invalid,
  describedBy,
}: {
  usd: number;
  onCommit: (usd: number) => void;
  label: string;
  hideLabel?: boolean;
  className?: string;
  invalid?: boolean;
  describedBy?: string;
}) {
  const currency = useStore((s) => s.currency);
  const [typed, setTyped] = useState<string | null>(null);
  const shown = typed ?? String(Math.round(convert(usd, currency)));
  return (
    <label className={cn("block", className)}>
      <span className={cn("eyebrow mb-2 block text-muted", hideLabel && "sr-only")}>{label}</span>
      <span className="relative block">
        <span aria-hidden className="meta pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted" data-latin="mono">
          {currency}
        </span>
        <input
          type="text"
          inputMode="decimal"
          autoComplete="off"
          dir="ltr"
          value={shown}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          onFocus={(event) => {
            setTyped(shown);
            event.currentTarget.select();
          }}
          onChange={(event) => {
            const raw = event.target.value;
            setTyped(raw);
            const amount = parseAmount(raw);
            if (amount !== null) onCommit(roundCents(toUSD(amount, currency)));
          }}
          onBlur={() => setTyped(null)}
          className="field h-12 py-0 ps-16 text-start tabular-nums"
        />
      </span>
    </label>
  );
}

/** Visitor-currency amount → USD, rounded to cents. */
export function useToUSD(): (amount: number) => number {
  const currency = useStore((s) => s.currency);
  return (amount) => roundCents(toUSD(amount, currency));
}

/** Round, 44px icon-only button. `label` is both the accessible name and the tooltip. */
export function IconButton({ label, className, children, ...rest }: { label: string; children: ReactNode } & Omit<ComponentProps<"button">, "children" | "aria-label" | "title">) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full border border-line text-fg transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg disabled:opacity-30 disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-fg",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Two-button confirmation dialog. Focus starts on Cancel so nothing destructive is one keypress away. */
export function ConfirmDialog({
  open,
  onClose,
  title,
  body,
  confirmLabel,
  onConfirm,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  body?: string;
  confirmLabel: string;
  onConfirm: () => void;
}) {
  const { c } = useI18n();
  return (
    <Modal open={open} onClose={onClose} label={title} className="sm:max-w-md">
      <div className="p-6 pt-14 sm:p-8 sm:pt-14">
        <h2 className="display text-d4">{title}</h2>
        {body && <p className="mt-4 text-muted">{body}</p>}
        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <Button variant="outline" onClick={onClose} data-autofocus>
            {c.actions.cancel}
          </Button>
          <Button
            onClick={() => {
              onConfirm();
              onClose();
            }}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

/** Segmented two-or-more option switch with radio semantics (native inputs, arrow keys for free). */
export function Segmented<T extends string>({
  legend,
  name,
  value,
  options,
  onChange,
  className,
}: {
  legend: string;
  name: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <fieldset className={className}>
      <legend className="eyebrow mb-2 text-muted">{legend}</legend>
      <div className="inline-flex max-w-full flex-wrap border border-line-strong">
        {options.map((option) => (
          <label key={option.value} className="relative cursor-pointer">
            <input type="radio" name={name} value={option.value} checked={value === option.value} onChange={() => onChange(option.value)} className="peer sr-only" />
            <span className="label-caps flex h-11 items-center px-4 transition-colors duration-300 peer-checked:bg-primary peer-checked:text-on-primary peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
