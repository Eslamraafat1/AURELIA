"use client";

import { Check, ChevronDown, Heart, Minus, Plus, Search, X } from "lucide-react";
import { motion } from "motion/react";
import type { ComponentProps, ReactNode } from "react";
import { useI18n } from "@/i18n";
import type { FavoriteKind } from "@/lib/types";
import { cn } from "@/lib/utils";
import { selectIsFavorite, useStore } from "@/store";
import { toast } from "@/store/ui";

/* ───────────────────────── Stepper ───────────────────────── */

export function Stepper({
  label,
  hint,
  value,
  min = 0,
  max = 12,
  onChange,
  className,
}: {
  label: string;
  hint?: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
  className?: string;
}) {
  const { c, num } = useI18n();
  const button = "grid size-11 place-items-center rounded-full border border-line-strong transition-colors hover:border-fg hover:bg-fg hover:text-bg disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-fg";
  return (
    <div className={cn("flex items-center justify-between gap-6", className)} role="group" aria-label={label}>
      <div>
        <p className="text-base font-medium">{label}</p>
        {hint && <p className="meta text-muted">{hint}</p>}
      </div>
      <div className="flex items-center gap-3">
        <button type="button" className={button} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min} aria-label={c.actions.decrease(label)}>
          <Minus className="size-4" strokeWidth={1.5} />
        </button>
        <output className="w-8 text-center font-display text-2xl tabular-nums" aria-live="polite">
          {num(value)}
        </output>
        <button type="button" className={button} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={c.actions.increase(label)}>
          <Plus className="size-4" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}

/* ───────────────────────── Chip (toggle) ───────────────────────── */

export function Chip({
  active,
  onClick,
  children,
  className,
  count,
  tone = "default",
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
  count?: number;
  /** "light" is for chips placed on dark imagery. */
  tone?: "default" | "light";
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[0.8125rem] font-medium transition-colors duration-300",
        tone === "default" &&
          (active ? "border-primary bg-primary text-on-primary" : "border-line-strong text-fg hover:border-fg"),
        tone === "light" && (active ? "border-ivory bg-ivory text-ink" : "border-ivory/40 text-ivory hover:border-ivory"),
        className,
      )}
    >
      {active && <Check aria-hidden className="size-3.5" strokeWidth={2} />}
      {children}
      {count !== undefined && <span className="meta opacity-60">{count}</span>}
    </button>
  );
}

/* ───────────────────────── Select ───────────────────────── */

export function Select({ label, className, children, hideLabel, ...rest }: { label: string; hideLabel?: boolean } & ComponentProps<"select">) {
  return (
    <label className={cn("relative block", className)}>
      <span className={cn("eyebrow mb-2 block text-muted", hideLabel && "sr-only")}>{label}</span>
      <span className="relative block">
        <select
          className="field h-12 appearance-none py-0 pe-10 [&>option]:bg-elevated [&>option]:text-fg"
          {...rest}
        >
          {children}
        </select>
        <ChevronDown aria-hidden className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted" strokeWidth={1.5} />
      </span>
    </label>
  );
}

/* ───────────────────────── Search input ───────────────────────── */

export function SearchInput({
  value,
  onChange,
  label,
  placeholder,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder?: string;
  className?: string;
}) {
  const { c } = useI18n();
  return (
    <label className={cn("relative flex items-center border-b border-line-strong transition-colors focus-within:border-fg", className)}>
      <span className="sr-only">{label}</span>
      <Search aria-hidden className="size-4 shrink-0 text-muted" strokeWidth={1.5} />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder ?? label}
        className="h-12 w-full min-w-0 bg-transparent px-3 text-[0.95rem] outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button type="button" onClick={() => onChange("")} aria-label={c.actions.clear} className="grid size-9 shrink-0 place-items-center text-muted hover:text-fg">
          <X className="size-4" strokeWidth={1.5} />
        </button>
      )}
    </label>
  );
}

/* ───────────────────────── Favourite ───────────────────────── */

export function FavoriteButton({
  kind,
  slug,
  name,
  className,
  variant = "overlay",
}: {
  kind: FavoriteKind;
  slug: string;
  /** Localised name of the item, for the accessible label and toast. */
  name: string;
  className?: string;
  /** "overlay" sits on imagery; "inline" sits on a page surface. */
  variant?: "overlay" | "inline";
}) {
  const { c } = useI18n();
  const active = useStore(selectIsFavorite(kind, slug));
  const toggle = useStore((s) => s.toggleFavorite);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? c.actions.removeFavorite(name) : c.actions.saveFavorite(name)}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        const added = toggle(kind, slug);
        toast(added ? `${c.actions.saved} — ${name}` : `${c.actions.remove} — ${name}`, {
          tone: added ? "success" : "default",
          action: added ? { label: c.nav.myJourneys, href: "/my-journeys" } : undefined,
        });
      }}
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-300",
        variant === "overlay" ? "bg-ink/35 text-ivory backdrop-blur-md hover:bg-ivory hover:text-ink" : "border border-line-strong text-fg hover:border-fg",
        active && (variant === "overlay" ? "bg-ivory text-coral" : "border-accent text-accent-text"),
        className,
      )}
    >
      <motion.span key={String(active)} initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 500, damping: 15 }} className="grid">
        <Heart className="size-[1.125rem]" strokeWidth={1.5} fill={active ? "currentColor" : "none"} />
      </motion.span>
    </button>
  );
}

/* ───────────────────────── Money ───────────────────────── */

/** A USD amount rendered in the visitor's currency, with an optional unit suffix. */
export function Money({ usd, unit, className, from }: { usd: number; unit?: string; className?: string; from?: boolean }) {
  const { money, c } = useI18n();
  return (
    <span className={cn("whitespace-nowrap", className)}>
      {from && <span className="meta me-1.5 text-muted">{c.labels.from}</span>}
      <span className="tabular-nums">{money(usd)}</span>
      {unit && <span className="meta ms-1.5 text-muted">{unit}</span>}
    </span>
  );
}

/* ───────────────────────── Demo badge ───────────────────────── */

export function DemoBadge({ children, className }: { children?: ReactNode; className?: string }) {
  const { c } = useI18n();
  return (
    <span className={cn("meta inline-flex items-center gap-2 border border-line-strong px-2.5 py-1 text-muted", className)}>
      <span aria-hidden className="size-1.5 rounded-full bg-accent" />
      {children ?? c.labels.demoPrices}
    </span>
  );
}

/* ───────────────────────── Section header ───────────────────────── */

/** Standard editorial section opener: index number, eyebrow, display title, optional aside. */
export function SectionHeader({
  index,
  eyebrow,
  title,
  aside,
  className,
  as: Tag = "h2",
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <header className={cn("grid gap-6 md:grid-cols-12 md:items-end", className)}>
      <div className="md:col-span-8">
        <p className="eyebrow mb-5 flex items-center gap-4 text-muted">
          {index && <span className="text-accent-text">{index}</span>}
          <span aria-hidden className="h-px w-10 bg-line-strong" />
          {eyebrow}
        </p>
        <Tag className="display text-d2">{title}</Tag>
      </div>
      {aside && <div className="md:col-span-4 md:justify-self-end md:text-end">{aside}</div>}
    </header>
  );
}

/* ───────────────────────── Empty state ───────────────────────── */

export function EmptyState({ title, body, action, className }: { title: string; body?: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center border border-dashed border-line-strong px-6 py-16 text-center", className)}>
      <p className="display text-d4">{title}</p>
      {body && <p className="mt-3 max-w-md text-muted">{body}</p>}
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}
