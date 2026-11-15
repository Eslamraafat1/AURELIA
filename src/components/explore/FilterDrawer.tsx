"use client";

import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/controls";
import { Modal } from "@/components/ui/Modal";
import { useI18n, useMessages } from "@/i18n";
import { exploreMessages } from "@/i18n/messages/explore";
import { ADVENTURE, BUDGETS, CLIMATES, CONTINENTS, INTERESTS, STYLES, countActive, toggleFilter, type ExploreFilters } from "./filters";

function Group<T extends string | number>({
  legend,
  options,
  selected,
  label,
  onToggle,
  counts,
}: {
  legend: string;
  options: T[];
  selected: T[];
  label: (value: T) => string;
  onToggle: (value: T) => void;
  counts: (value: T) => number;
}) {
  return (
    <fieldset className="border-t border-line py-6">
      <legend className="eyebrow float-start mb-4 w-full text-muted">{legend}</legend>
      <div className="clear-both flex flex-wrap gap-2">
        {options.map((option) => (
          <Chip key={String(option)} active={selected.includes(option)} onClick={() => onToggle(option)} count={counts(option)}>
            {label(option)}
          </Chip>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * The full set of discovery filters, in a side sheet. Changes apply live: the globe, the list and
 * the result count behind the sheet update with every chip.
 */
export function FilterDrawer({
  open,
  onClose,
  filters,
  onChange,
  onClear,
  resultCount,
  optionCount,
}: {
  open: boolean;
  onClose: () => void;
  filters: ExploreFilters;
  onChange: (filters: ExploreFilters) => void;
  onClear: () => void;
  resultCount: number;
  /** How many destinations in the whole atlas carry a given option (shown next to each chip). */
  optionCount: (key: keyof ExploreFilters, value: string | number) => number;
}) {
  const { c } = useI18n();
  const m = useMessages(exploreMessages);
  const active = countActive(filters);

  return (
    <Modal open={open} onClose={onClose} label={m.filters.title} placement="sheet" className="flex flex-col">
      <header className="px-6 pb-6 pt-16 sm:px-8">
        <p className="eyebrow mb-3 text-accent-text">{c.labels.filters}</p>
        <h2 className="display text-d4">{m.filters.title}</h2>
        <p className="mt-3 text-sm text-muted">{m.filters.intro}</p>
      </header>

      <div className="flex-1 px-6 sm:px-8">
        <Group
          legend={m.filters.interests}
          options={INTERESTS}
          selected={filters.interests}
          label={(v) => c.interest[v]}
          onToggle={(v) => onChange(toggleFilter(filters, "interests", v))}
          counts={(v) => optionCount("interests", v)}
        />
        <Group
          legend={m.filters.continent}
          options={CONTINENTS}
          selected={filters.continents}
          label={(v) => c.continent[v]}
          onToggle={(v) => onChange(toggleFilter(filters, "continents", v))}
          counts={(v) => optionCount("continents", v)}
        />
        <Group
          legend={m.filters.climate}
          options={CLIMATES}
          selected={filters.climates}
          label={(v) => c.climate[v]}
          onToggle={(v) => onChange(toggleFilter(filters, "climates", v))}
          counts={(v) => optionCount("climates", v)}
        />
        <Group
          legend={m.filters.style}
          options={STYLES}
          selected={filters.styles}
          label={(v) => c.style[v]}
          onToggle={(v) => onChange(toggleFilter(filters, "styles", v))}
          counts={(v) => optionCount("styles", v)}
        />
        <Group
          legend={m.filters.budget}
          options={BUDGETS}
          selected={filters.budgets}
          label={(v) => c.budgetTier[v]}
          onToggle={(v) => onChange(toggleFilter(filters, "budgets", v))}
          counts={(v) => optionCount("budgets", v)}
        />
        <Group
          legend={m.filters.adventure}
          options={ADVENTURE}
          selected={filters.adventure}
          label={(v) => c.adventureLevel[v]}
          onToggle={(v) => onChange(toggleFilter(filters, "adventure", v))}
          counts={(v) => optionCount("adventure", v)}
        />
      </div>

      <footer className="sticky bottom-0 flex flex-wrap items-center justify-between gap-4 border-t border-line bg-elevated px-6 py-4 sm:px-8">
        <div>
          <p className="meta text-muted">{m.filters.active(active)}</p>
          <button type="button" onClick={onClear} disabled={active === 0} className="label-caps mt-1 py-1 text-fg underline-offset-4 hover:underline disabled:opacity-40">
            {c.actions.clearAll}
          </button>
        </div>
        <Button onClick={onClose} disabled={resultCount === 0}>
          {m.filters.show(resultCount)}
        </Button>
      </footer>
    </Modal>
  );
}
