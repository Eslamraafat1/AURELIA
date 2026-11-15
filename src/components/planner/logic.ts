/** Pure planner rules: step order, per-step validation and how far the visitor may jump ahead. */
import { getDestination, resolve } from "@/data";
import { nightsBetween } from "@/lib/dates";
import type { PlannerMessages } from "@/i18n/messages/planner";
import type { Destination, PlannerDraft } from "@/lib/types";
import { MAX_DAYS } from "@/store/itinerary";

export const STEP_IDS = ["destination", "dates", "travelers", "style", "budget", "review", "save"] as const;
export type StepId = (typeof STEP_IDS)[number];
export const STEP_COUNT = STEP_IDS.length;
export const LAST_STEP = STEP_COUNT - 1;

/** Longest journey in nights (the itinerary holds at most MAX_DAYS days). */
export const MAX_NIGHTS = MAX_DAYS - 1;

export type PlannerError =
  | "destination-min"
  | "date-start"
  | "date-end"
  | "date-past"
  | "date-max"
  | "adults-min"
  | "rooms-range"
  | "style-required"
  | "budget-min";

/** Destinations of the draft that still exist in the dataset, in route order. */
export function draftDestinations(draft: PlannerDraft): Destination[] {
  return resolve(draft.destinationSlugs, getDestination);
}

export function validateStep(step: number, draft: PlannerDraft, today: string): PlannerError[] {
  const errors: PlannerError[] = [];
  switch (STEP_IDS[step]) {
    case "destination":
      if (draftDestinations(draft).length < 1) errors.push("destination-min");
      break;
    case "dates":
      if (!draft.startDate) errors.push("date-start");
      else if (draft.startDate < today) errors.push("date-past");
      if (draft.startDate && (!draft.endDate || draft.endDate <= draft.startDate)) errors.push("date-end");
      else if (draft.startDate && draft.endDate && nightsBetween(draft.startDate, draft.endDate) > MAX_NIGHTS) errors.push("date-max");
      break;
    case "travelers":
      if (draft.travelers.adults < 1) errors.push("adults-min");
      if (draft.travelers.rooms < 1 || draft.travelers.rooms > Math.max(1, draft.travelers.adults)) errors.push("rooms-range");
      break;
    case "style":
      if (!draft.style) errors.push("style-required");
      break;
    case "budget":
      if (!(draft.budget.amount > 0)) errors.push("budget-min");
      break;
    default:
      break;
  }
  return errors;
}

/** The furthest step the visitor may open: the first one that is not valid yet (or the last step). */
export function furthestStep(draft: PlannerDraft, today: string): number {
  for (let step = 0; step < LAST_STEP; step++) if (validateStep(step, draft, today).length) return step;
  return LAST_STEP;
}

export function errorText(error: PlannerError, m: PlannerMessages): string {
  switch (error) {
    case "destination-min":
      return m.destination.errorMin;
    case "date-start":
      return m.dates.errorStart;
    case "date-end":
      return m.dates.errorEnd;
    case "date-past":
      return m.dates.errorPast;
    case "date-max":
      return m.dates.errorMax;
    case "adults-min":
      return m.travelers.errorAdults;
    case "rooms-range":
      return m.travelers.errorRooms;
    case "style-required":
      return m.style.errorRequired;
    case "budget-min":
      return m.budget.errorMin;
  }
}
