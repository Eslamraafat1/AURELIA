"use client";

import { nightsBetween } from "@/lib/dates";
import { budgetAsTotal, partySize, plannerEstimate } from "@/lib/pricing";
import { useStore } from "@/store";
import { draftDestinations } from "./logic";

/** Everything derived from the draft that more than one planner surface shows. Never stored. */
export function usePlannerFigures() {
  const draft = useStore((s) => s.draft);
  const destinations = draftDestinations(draft);
  const nights = nightsBetween(draft.startDate, draft.endDate);
  const estimate = plannerEstimate(destinations, nights, draft.travelers, draft.style);
  const party = Math.max(1, partySize(draft.travelers));
  const budgetTotal = budgetAsTotal(draft.budget, draft.travelers);
  const budgetPerPerson = draft.budget.mode === "per-person" ? draft.budget.amount : draft.budget.amount / party;
  const hasEstimate = estimate.totalHigh > 0;
  const standing: "under" | "within" | "above" | null = !hasEstimate ? null : budgetTotal < estimate.totalLow ? "under" : budgetTotal > estimate.totalHigh ? "above" : "within";
  return { draft, destinations, nights, days: nights > 0 ? nights + 1 : 0, estimate, party, budgetTotal, budgetPerPerson, hasEstimate, standing };
}
