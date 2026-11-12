/**
 * Single source of truth for AURELIA's demo dataset, plus the read-only accessors the UI uses.
 * Nothing here talks to a network: every record is local, typed, illustrative data.
 */
import type {
  Accommodation,
  Article,
  ArticleCategory,
  Collection,
  Destination,
  DestinationGroup,
  Experience,
  ExperienceCategory,
  Room,
  StayType,
} from "@/lib/types";
import { destinations } from "./destinations";
import { stays } from "./stays";
import { experiences } from "./experiences";
import { collections } from "./collections";
import { articles } from "./articles";
import { countries, getCountry } from "./countries";

export { destinations, stays, experiences, collections, articles, countries, getCountry };

const index = <T extends { slug: string }>(items: T[]) => new Map(items.map((item) => [item.slug, item]));

const destinationMap = index(destinations);
const stayMap = index(stays);
const experienceMap = index(experiences);
const collectionMap = index(collections);
const articleMap = index(articles);

/* ── Destinations ── */
export const getDestination = (slug: string): Destination | undefined => destinationMap.get(slug);
export const featuredDestinations = (): Destination[] => destinations.filter((d) => d.featured);
export const destinationsByGroup = (group: DestinationGroup): Destination[] => destinations.filter((d) => d.group === group);
/** 1-based editorial number, e.g. 3 → "03". */
export const destinationNumber = (slug: string): number => destinations.findIndex((d) => d.slug === slug) + 1;
export function relatedDestinations(slug: string, limit = 3): Destination[] {
  const origin = destinationMap.get(slug);
  if (!origin) return [];
  const score = (d: Destination) =>
    (d.group === origin.group ? 3 : 0) +
    (d.theme === origin.theme ? 2 : 0) +
    (d.continent === origin.continent ? 1 : 0) +
    d.interests.filter((i) => origin.interests.includes(i)).length * 0.5;
  return destinations
    .filter((d) => d.slug !== slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

/* ── Stays ── */
export const getStay = (slug: string): Accommodation | undefined => stayMap.get(slug);
export const staysForDestination = (destinationSlug: string): Accommodation[] => stays.filter((s) => s.destinationSlug === destinationSlug);
export const staysByType = (type: StayType): Accommodation[] => stays.filter((s) => s.type === type);
export const featuredStays = (): Accommodation[] => stays.filter((s) => s.featured);
/** Lowest nightly room rate in USD. */
export const stayFromPrice = (stay: Accommodation): number => Math.min(...stay.rooms.map((r) => r.pricePerNight));
export const getRoom = (stay: Accommodation, roomId?: string | null): Room => stay.rooms.find((r) => r.id === roomId) ?? stay.rooms[0];
export function relatedStays(slug: string, limit = 3): Accommodation[] {
  const origin = stayMap.get(slug);
  if (!origin) return [];
  const score = (s: Accommodation) => (s.destinationSlug === origin.destinationSlug ? 3 : 0) + (s.type === origin.type ? 2 : 0);
  return stays
    .filter((s) => s.slug !== slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

/* ── Experiences ── */
export const getExperience = (slug: string): Experience | undefined => experienceMap.get(slug);
export const experiencesForDestination = (destinationSlug: string): Experience[] =>
  experiences.filter((e) => e.destinationSlug === destinationSlug);
export const experiencesByCategory = (category: ExperienceCategory): Experience[] => experiences.filter((e) => e.category === category);
export const featuredExperiences = (): Experience[] => experiences.filter((e) => e.featured);
export function relatedExperiences(slug: string, limit = 3): Experience[] {
  const origin = experienceMap.get(slug);
  if (!origin) return [];
  const score = (e: Experience) => (e.destinationSlug === origin.destinationSlug ? 3 : 0) + (e.category === origin.category ? 2 : 0);
  return experiences
    .filter((e) => e.slug !== slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

/* ── Collections ── */
export const getCollection = (slug: string): Collection | undefined => collectionMap.get(slug);
export const collectionsForDestination = (destinationSlug: string): Collection[] =>
  collections.filter((c) => c.destinationSlugs.includes(destinationSlug));

/* ── Journal ── */
export const getArticle = (slug: string): Article | undefined => articleMap.get(slug);
export const articlesByCategory = (category: ArticleCategory): Article[] => articles.filter((a) => a.category === category);
export const featuredArticle = (): Article => articles.find((a) => a.featured) ?? articles[0];
export const articlesNewestFirst = (): Article[] => [...articles].sort((a, b) => b.date.localeCompare(a.date));

/** Resolve a list of slugs to records, silently dropping any that do not exist. */
export function resolve<T>(slugs: string[], getter: (slug: string) => T | undefined): T[] {
  return slugs.map(getter).filter((item): item is T => item !== undefined);
}
