"use client";

import type { ReactNode } from "react";
import { Chip } from "@/components/ui/controls";
import { useI18n, useMessages } from "@/i18n";
import { staysMessages } from "@/i18n/messages/stays";
import type { Amenity, Continent, StayType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { RangeSlider } from "./RangeSlider";
import { STAY_TYPES } from "./shared";

export type StaySort = "recommended" | "price-asc" | "price-desc" | "rating";

export interface StayFilterState {
  /** Destination slug, or "" for anywhere. */
  destination: string;
  checkIn: string | null;
  checkOut: string | null;
  guests: number;
  rooms: number;
  /** USD per night, compared with each property's lowest room rate. */
  minPrice: number;
  maxPrice: number;
  types: StayType[];
  /** 0 = any score. */
  minRating: number;
  amenities: Amenity[];
  /** Minimum total guests the property hosts; 0 = any. */
  capacity: number;
  continents: Continent[];
  sort: StaySort;
}

export const RATING_OPTIONS = [0, 4.5, 4.7, 4.8];
export const CAPACITY_OPTIONS = [0, 4, 6, 8];

export const toggleIn = <T,>(list: T[], item: T): T[] => (list.includes(item) ? list.filter((entry) => entry !== item) : [...list, item]);

function Group({ legend, note, children, className }: { legend: string; note?: string; children: ReactNode; className?: string }) {
  return (
    <fieldset className={cn("min-w-0 border-t border-line py-6", className)}>
      <legend className="eyebrow float-start mb-4 w-full text-fg">{legend}</legend>
      <div className="clear-both">{children}</div>
      {note && <p className="meta mt-3 text-muted">{note}</p>}
    </fieldset>
  );
}

/** The refinement controls, shared by the desktop sidebar and the mobile sheet. */
export function StayFilters({
  state,
  patch,
  priceMin,
  priceMax,
  priceStep,
  amenityOptions,
  continentOptions,
  className,
}: {
  state: StayFilterState;
  patch: (change: Partial<StayFilterState>) => void;
  priceMin: number;
  priceMax: number;
  priceStep: number;
  amenityOptions: Amenity[];
  continentOptions: Continent[];
  className?: string;
}) {
  const { c, money, num } = useI18n();
  const m = useMessages(staysMessages).index.filters;
  const score = (value: number) => num(value, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <div className={className}>
      <Group legend={m.price} note={m.priceNote}>
        <div className="grid gap-2">
          <RangeSlider
            label={m.min}
            value={state.minPrice}
            min={priceMin}
            max={priceMax}
            step={priceStep}
            valueText={money(state.minPrice)}
            onChange={(value) => patch({ minPrice: Math.min(value, state.maxPrice - priceStep) })}
          />
          <RangeSlider
            label={m.max}
            value={state.maxPrice}
            min={priceMin}
            max={priceMax}
            step={priceStep}
            valueText={money(state.maxPrice)}
            onChange={(value) => patch({ maxPrice: Math.max(value, state.minPrice + priceStep) })}
          />
        </div>
      </Group>

      <Group legend={m.type}>
        <div className="flex flex-wrap gap-2">
          {STAY_TYPES.map((type) => (
            <Chip key={type} active={state.types.includes(type)} onClick={() => patch({ types: toggleIn(state.types, type) })}>
              {c.stayType[type]}
            </Chip>
          ))}
        </div>
      </Group>

      <Group legend={m.rating} note={m.ratingNote}>
        <div className="flex flex-wrap gap-2">
          {RATING_OPTIONS.map((value) => (
            <Chip key={value} active={state.minRating === value} onClick={() => patch({ minRating: value })}>
              {value === 0 ? m.ratingAny : m.ratingAtLeast(score(value))}
            </Chip>
          ))}
        </div>
      </Group>

      <Group legend={m.amenities}>
        <div className="flex flex-wrap gap-2">
          {amenityOptions.map((amenity) => (
            <Chip key={amenity} active={state.amenities.includes(amenity)} onClick={() => patch({ amenities: toggleIn(state.amenities, amenity) })}>
              {c.amenity[amenity]}
            </Chip>
          ))}
        </div>
      </Group>

      <Group legend={m.capacity}>
        <div className="flex flex-wrap gap-2">
          {CAPACITY_OPTIONS.map((value) => (
            <Chip key={value} active={state.capacity === value} onClick={() => patch({ capacity: value })}>
              {value === 0 ? m.capacityAny : m.capacityAtLeast(value)}
            </Chip>
          ))}
        </div>
      </Group>

      {continentOptions.length > 1 && (
        <Group legend={m.region}>
          <div className="flex flex-wrap gap-2">
            {continentOptions.map((continent) => (
              <Chip key={continent} active={state.continents.includes(continent)} onClick={() => patch({ continents: toggleIn(state.continents, continent) })}>
                {c.continent[continent]}
              </Chip>
            ))}
          </div>
        </Group>
      )}
    </div>
  );
}
