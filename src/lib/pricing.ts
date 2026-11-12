/**
 * All price logic for the demo lives here so every screen computes the same numbers.
 * Base currency is USD. Exchange rates are a fixed, illustrative dataset — not live rates.
 */
import { getDestination, getExperience, getRoom, getStay } from "@/data";
import { INTL_LOCALE, nightsBetween } from "./dates";
import type {
  Accommodation,
  CheckoutIntent,
  CurrencyCode,
  Destination,
  Experience,
  ItineraryDay,
  Journey,
  JourneyBudget,
  Locale,
  PriceEstimate,
  Room,
  TravelStyle,
  Travelers,
} from "./types";

export const CURRENCIES: CurrencyCode[] = ["USD", "EUR", "GBP", "EGP"];

/** Illustrative demo exchange rates: units of currency per 1 USD. Not live market data. */
export const DEMO_RATES: Record<CurrencyCode, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  EGP: 50.5,
};

export const DEMO_RATES_AS_OF = "2026-11-01";

export function convert(usd: number, currency: CurrencyCode): number {
  return usd * DEMO_RATES[currency];
}

export function toUSD(amount: number, currency: CurrencyCode): number {
  return amount / DEMO_RATES[currency];
}

/** Locale-aware currency string, rounded to whole units (rounded to the nearest 10 for EGP). */
export function formatMoney(usd: number, currency: CurrencyCode, locale: Locale): string {
  let value = convert(usd, currency);
  if (currency === "EGP") value = Math.round(value / 10) * 10;
  return new Intl.NumberFormat(INTL_LOCALE[locale], {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  }).format(Math.round(value));
}

/* ───────────────────────── Party maths ───────────────────────── */

/** Children are estimated at half the adult rate for experiences and daily costs. */
export const CHILD_FACTOR = 0.5;

export function partySize(t: Travelers): number {
  return t.adults + t.children;
}

export function payingUnits(t: Travelers): number {
  return t.adults + t.children * CHILD_FACTOR;
}

/** Minimum rooms needed at two guests per room. */
export function minRooms(t: Travelers): number {
  return Math.max(1, Math.ceil(t.adults / 2));
}

/* ───────────────────────── Itinerary costs ───────────────────────── */

export function experienceCost(experience: Experience, travelers: Travelers): number {
  return Math.round(experience.pricePerPerson * payingUnits(travelers));
}

export function roomNightCost(room: Room, travelers: Travelers): number {
  return room.pricePerNight * Math.max(1, travelers.rooms);
}

export interface DayCost {
  stay: number;
  experiences: number;
  extras: number;
  total: number;
}

/** Cost of one itinerary day. The final day of a journey has no overnight stay. */
export function dayCost(day: ItineraryDay, travelers: Travelers, isLastDay: boolean): DayCost {
  let stay = 0;
  if (!isLastDay && day.staySlug) {
    const property = getStay(day.staySlug);
    if (property) stay = roomNightCost(getRoom(property, day.roomId), travelers);
  }
  let experiences = 0;
  let extras = 0;
  for (const item of day.items) {
    if (item.kind === "experience" && item.experienceSlug) {
      const experience = getExperience(item.experienceSlug);
      if (experience) experiences += experienceCost(experience, travelers);
    } else if (item.kind === "custom") {
      extras += item.cost ?? 0;
    }
  }
  return { stay, experiences, extras, total: stay + experiences + extras };
}

export interface JourneyTotals {
  days: DayCost[];
  stay: number;
  experiences: number;
  extras: number;
  /** Sum of everything on the itinerary, USD, whole party. */
  total: number;
  perPerson: number;
  nights: number;
  /** The user's budget expressed as a whole-party total in USD. */
  budgetTotal: number;
  /** total − budgetTotal: positive means over budget. */
  overBudgetBy: number;
}

export function budgetAsTotal(budget: JourneyBudget, travelers: Travelers): number {
  return budget.mode === "per-person" ? budget.amount * partySize(travelers) : budget.amount;
}

export function journeyTotals(journey: Journey): JourneyTotals {
  const last = journey.days.length - 1;
  const days = journey.days.map((day, i) => dayCost(day, journey.travelers, journey.days.length > 1 && i === last));
  const sum = (key: keyof DayCost) => days.reduce((acc, d) => acc + d[key], 0);
  const total = sum("total");
  const budgetTotal = budgetAsTotal(journey.budget, journey.travelers);
  return {
    days,
    stay: sum("stay"),
    experiences: sum("experiences"),
    extras: sum("extras"),
    total,
    perPerson: Math.round(total / Math.max(1, partySize(journey.travelers))),
    nights: Math.max(0, journey.days.length - 1),
    budgetTotal,
    overBudgetBy: total - budgetTotal,
  };
}

/* ───────────────────────── Planner estimate (before an itinerary exists) ───────────────────────── */

/** How a travel style shifts the baseline daily cost. */
export const STYLE_MULTIPLIER: Record<TravelStyle, number> = {
  luxury: 1.45,
  slow: 0.95,
  adventure: 1.1,
  culture: 1,
  romantic: 1.25,
  family: 0.9,
  wellness: 1.2,
  food: 1.1,
};

export interface PlannerEstimate {
  nights: number;
  /** USD per person for the whole trip. */
  perPersonLow: number;
  perPersonHigh: number;
  /** USD for the whole party. */
  totalLow: number;
  totalHigh: number;
}

/**
 * Baseline estimate from destination daily ranges × style × duration × party.
 * Uses the mean daily range across the chosen destinations.
 */
export function plannerEstimate(
  destinations: Destination[],
  nights: number,
  travelers: Travelers,
  style: TravelStyle | null,
): PlannerEstimate {
  if (!destinations.length || nights <= 0) {
    return { nights: Math.max(0, nights), perPersonLow: 0, perPersonHigh: 0, totalLow: 0, totalHigh: 0 };
  }
  const mean = (pick: (d: Destination) => number) => destinations.reduce((acc, d) => acc + pick(d), 0) / destinations.length;
  const k = style ? STYLE_MULTIPLIER[style] : 1;
  const days = nights + 1;
  const round = (n: number) => Math.round(n / 10) * 10;
  const perPersonLow = round(mean((d) => d.priceFrom) * k * days);
  const perPersonHigh = round(mean((d) => d.priceTo) * k * days);
  const units = payingUnits(travelers);
  return {
    nights,
    perPersonLow,
    perPersonHigh,
    totalLow: round(perPersonLow * units),
    totalHigh: round(perPersonHigh * units),
  };
}

/** Convenience for places that hold slugs instead of records. */
export function plannerEstimateFromSlugs(
  slugs: string[],
  start: string | null,
  end: string | null,
  travelers: Travelers,
  style: TravelStyle | null,
): PlannerEstimate {
  const list = slugs.map(getDestination).filter((d): d is Destination => !!d);
  return plannerEstimate(list, nightsBetween(start, end), travelers, style);
}

/* ───────────────────────── Checkout estimates ───────────────────────── */

export const STAY_TAX_RATE = 0.12;
export const STAY_FEE_RATE = 0.04;
export const EXPERIENCE_TAX_RATE = 0.08;
export const EXPERIENCE_FEE_RATE = 0.03;

export function stayEstimate(stay: Accommodation, roomId: string | undefined, checkIn: string, checkOut: string, rooms: number): PriceEstimate {
  const room = getRoom(stay, roomId);
  const nights = Math.max(1, nightsBetween(checkIn, checkOut));
  const roomCount = Math.max(1, rooms);
  const subtotal = room.pricePerNight * nights * roomCount;
  const taxes = Math.round(subtotal * STAY_TAX_RATE);
  const fees = Math.round(subtotal * STAY_FEE_RATE);
  return {
    lines: [{ key: "accommodation", amount: subtotal, meta: { nights, rooms: roomCount, unit: room.pricePerNight } }],
    subtotal,
    taxes,
    fees,
    total: subtotal + taxes + fees,
  };
}

export function experienceEstimate(experience: Experience, guests: number): PriceEstimate {
  const count = Math.max(1, guests);
  const subtotal = experience.pricePerPerson * count;
  const taxes = Math.round(subtotal * EXPERIENCE_TAX_RATE);
  const fees = Math.round(subtotal * EXPERIENCE_FEE_RATE);
  return {
    lines: [{ key: "experience", amount: subtotal, meta: { guests: count, unit: experience.pricePerPerson } }],
    subtotal,
    taxes,
    fees,
    total: subtotal + taxes + fees,
  };
}

export function estimateForIntent(intent: CheckoutIntent): PriceEstimate | null {
  if (intent.kind === "stay") {
    const stay = getStay(intent.slug);
    if (!stay || !intent.checkOut) return null;
    return stayEstimate(stay, intent.roomId, intent.checkIn, intent.checkOut, intent.rooms);
  }
  const experience = getExperience(intent.slug);
  return experience ? experienceEstimate(experience, intent.guests) : null;
}
