import type { AdventureLevel, BudgetTier, Climate, Continent, Destination, Interest, TravelStyle } from "@/lib/types";

/** Discovery filters for /explore. Any-of within a group, all-of across groups. */
export interface ExploreFilters {
  continents: Continent[];
  climates: Climate[];
  styles: TravelStyle[];
  budgets: BudgetTier[];
  adventure: AdventureLevel[];
  interests: Interest[];
}

export type FilterKey = keyof ExploreFilters;

export const EMPTY_FILTERS: ExploreFilters = { continents: [], climates: [], styles: [], budgets: [], adventure: [], interests: [] };

export const CONTINENTS: Continent[] = ["europe", "asia", "africa", "south-america"];
export const CLIMATES: Climate[] = ["mediterranean", "temperate", "tropical", "desert", "alpine", "subarctic"];
export const STYLES: TravelStyle[] = ["luxury", "slow", "adventure", "culture", "romantic", "family", "wellness", "food"];
export const BUDGETS: BudgetTier[] = [1, 2, 3];
export const ADVENTURE: AdventureLevel[] = [1, 2, 3];
export const INTERESTS: Interest[] = ["nature", "culture", "beaches", "architecture", "food", "wellness"];

export function toggleFilter<K extends FilterKey>(filters: ExploreFilters, key: K, value: ExploreFilters[K][number]): ExploreFilters {
  const current = filters[key] as ExploreFilters[K][number][];
  const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
  return { ...filters, [key]: next };
}

export const countActive = (filters: ExploreFilters): number =>
  filters.continents.length + filters.climates.length + filters.styles.length + filters.budgets.length + filters.adventure.length + filters.interests.length;

const anyOf = <T,>(selected: T[], values: T[]) => selected.length === 0 || selected.some((v) => values.includes(v));

export function matchesFilters(d: Destination, f: ExploreFilters): boolean {
  return (
    anyOf(f.continents, [d.continent]) &&
    anyOf(f.climates, [d.climate]) &&
    anyOf(f.styles, d.styles) &&
    anyOf(f.budgets, [d.budgetTier]) &&
    anyOf(f.adventure, [d.adventureLevel]) &&
    anyOf(f.interests, d.interests)
  );
}
