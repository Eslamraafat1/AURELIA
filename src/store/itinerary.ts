/** Pure helpers that build and reshape itineraries. No React, no store — easy to reason about. */
import { experiencesForDestination, getExperience, getDestination, staysForDestination, stayFromPrice } from "@/data";
import { nightsBetween } from "@/lib/dates";
import type { ItineraryDay, ItineraryItem, PlannerDraft } from "@/lib/types";
import { uid } from "@/lib/utils";

export const DEFAULT_DAYS = 6;
export const MAX_DAYS = 45;

export function newExperienceItem(experienceSlug: string, time?: string): ItineraryItem {
  return { id: uid("it_"), kind: "experience", experienceSlug, time, completed: false };
}

export function newCustomItem(title: string, cost = 0, time?: string): ItineraryItem {
  return { id: uid("it_"), kind: "custom", title, cost, time, completed: false };
}

/** The most accessible stay in a destination, used as a sensible default. */
export function defaultStayFor(destinationSlug: string, preferred: string[] = []): { staySlug: string | null; roomId: string | null } {
  const options = staysForDestination(destinationSlug);
  if (!options.length) return { staySlug: null, roomId: null };
  const chosen = options.find((s) => preferred.includes(s.slug)) ?? [...options].sort((a, b) => stayFromPrice(a) - stayFromPrice(b))[0];
  const room = [...chosen.rooms].sort((a, b) => a.pricePerNight - b.pricePerNight)[0];
  return { staySlug: chosen.slug, roomId: room.id };
}

export function newDay(destinationSlug: string, preferredStays: string[] = []): ItineraryDay {
  return { id: uid("day_"), destinationSlug, ...defaultStayFor(destinationSlug, preferredStays), note: "", items: [] };
}

/** How many days each destination receives, weighted by its ideal length of stay. */
export function allocateDays(destinationSlugs: string[], totalDays: number): number[] {
  if (!destinationSlugs.length) return [];
  const weights = destinationSlugs.map((slug) => getDestination(slug)?.idealNights ?? 3);
  const weightSum = weights.reduce((a, b) => a + b, 0);
  const counts = weights.map((w) => Math.max(1, Math.floor((w / weightSum) * totalDays)));
  let remaining = totalDays - counts.reduce((a, b) => a + b, 0);
  // Hand out (or claw back) the remainder, longest stays first.
  const order = weights.map((w, i) => [w, i] as const).sort((a, b) => b[0] - a[0]).map(([, i]) => i);
  let cursor = 0;
  while (remaining !== 0 && cursor < 500) {
    const i = order[cursor % order.length];
    if (remaining > 0) {
      counts[i] += 1;
      remaining -= 1;
    } else if (counts[i] > 1) {
      counts[i] -= 1;
      remaining += 1;
    }
    cursor += 1;
  }
  return counts;
}

/**
 * Turn a finished planner draft into a day-by-day itinerary:
 * days are shared between the destinations, each segment gets a default stay, queued experiences
 * are placed on days in their own destination, and each destination receives one signature
 * experience if the traveller has not chosen any there.
 */
export function composeItinerary(draft: Pick<PlannerDraft, "destinationSlugs" | "startDate" | "endDate" | "experienceSlugs" | "staySlugs">): ItineraryDay[] {
  const slugs = draft.destinationSlugs.filter((slug) => getDestination(slug));
  if (!slugs.length) return [];
  const nights = nightsBetween(draft.startDate, draft.endDate);
  const totalDays = Math.min(MAX_DAYS, Math.max(slugs.length, nights > 0 ? nights + 1 : DEFAULT_DAYS));
  const counts = allocateDays(slugs, totalDays);

  const days: ItineraryDay[] = [];
  slugs.forEach((slug, i) => {
    for (let n = 0; n < counts[i]; n++) days.push(newDay(slug, draft.staySlugs));
  });

  const queued = draft.experienceSlugs.map(getExperience).filter((e) => !!e);
  const placed = new Set<string>();

  slugs.forEach((slug) => {
    const segment = days.filter((d) => d.destinationSlug === slug);
    const wanted = queued.filter((e) => e.destinationSlug === slug);
    const chosen = wanted.length ? wanted : experiencesForDestination(slug).slice(0, 1);
    chosen.forEach((experience, n) => {
      // Leave arrival day light when the segment allows it.
      const target = segment[Math.min(segment.length - 1, segment.length > 1 ? n + 1 : n)] ?? segment[0];
      target.items.push(newExperienceItem(experience.slug, "10:00"));
      placed.add(experience.slug);
    });
  });

  // Experiences queued for destinations that are not on the route go on day one, so nothing is lost.
  queued.filter((e) => !placed.has(e.slug)).forEach((e) => days[0].items.push(newExperienceItem(e.slug)));

  return days;
}

/** Grow or shrink an itinerary to a new day count, preserving as much as possible. */
export function resizeDays(days: ItineraryDay[], targetCount: number, fallbackDestination?: string): ItineraryDay[] {
  const target = Math.min(MAX_DAYS, Math.max(1, targetCount));
  if (days.length === target) return days;
  if (days.length > target) return days.slice(0, target);
  const next = [...days];
  while (next.length < target) {
    const last = next[next.length - 1];
    const destinationSlug = last?.destinationSlug ?? fallbackDestination;
    if (!destinationSlug) break;
    next.push({ id: uid("day_"), destinationSlug, staySlug: last?.staySlug ?? null, roomId: last?.roomId ?? null, note: "", items: [] });
  }
  return next;
}

/** Ordered list of distinct destinations as they appear along the route. */
export function routeStops(days: ItineraryDay[]): string[] {
  const stops: string[] = [];
  for (const day of days) if (stops[stops.length - 1] !== day.destinationSlug) stops.push(day.destinationSlug);
  return stops;
}
