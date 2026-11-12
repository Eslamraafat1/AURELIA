/** Seed state for the demo profile. "Reset demo data" returns the app to exactly this. */
import type { Booking, DemoProfile, Favorite, Journey, PlannerDraft } from "@/lib/types";

export const DEMO_PROFILE: DemoProfile = {
  name: { en: "Layla Mansour", ar: "ليلى منصور" },
  memberSince: "2024-03-01",
  homeCity: { en: "Cairo, Egypt", ar: "القاهرة، مصر" },
};

export const EMPTY_DRAFT: PlannerDraft = {
  destinationSlugs: [],
  startDate: null,
  endDate: null,
  flexibleDates: false,
  travelers: { adults: 2, children: 0, rooms: 1 },
  style: null,
  budget: { amount: 4000, mode: "per-person" },
  experienceSlugs: [],
  staySlugs: [],
};

const SEED_TIME = "2026-10-20T09:00:00.000Z";

export const SEED_JOURNEYS: Journey[] = [
  {
    id: "jr_amalfi_santorini",
    name: "A Mediterranean fortnight, slowly",
    status: "saved",
    destinationSlugs: ["amalfi-coast", "santorini"],
    startDate: "2027-05-14",
    endDate: "2027-05-22",
    flexibleDates: true,
    travelers: { adults: 2, children: 0, rooms: 1 },
    style: "romantic",
    budget: { amount: 6500, mode: "per-person" },
    days: [
      { id: "day_as1", destinationSlug: "amalfi-coast", staySlug: "villa-celeste", roomId: null, note: "Land in Naples by noon. Driver to Praiano — ask for the coast road, not the tunnel.", items: [{ id: "it_as1a", kind: "custom", title: "Private transfer from Naples", time: "13:00", cost: 180, completed: false }] },
      { id: "day_as2", destinationSlug: "amalfi-coast", staySlug: "villa-celeste", roomId: null, note: "", items: [{ id: "it_as2a", kind: "experience", experienceSlug: "amalfi-path-of-the-gods", time: "08:00", completed: false }] },
      { id: "day_as3", destinationSlug: "amalfi-coast", staySlug: "villa-celeste", roomId: null, note: "Nothing booked before four. Lemon granita at the kiosk by the steps.", items: [{ id: "it_as3a", kind: "experience", experienceSlug: "amalfi-sunset-boat", time: "17:30", completed: false }] },
      { id: "day_as4", destinationSlug: "amalfi-coast", staySlug: "villa-celeste", roomId: null, note: "", items: [{ id: "it_as4a", kind: "custom", title: "Ravello — Villa Cimbrone gardens", time: "10:30", cost: 40, completed: false }] },
      { id: "day_as5", destinationSlug: "santorini", staySlug: "caldera-white", roomId: null, note: "Flight via Athens. Arrive before sunset if we can.", items: [{ id: "it_as5a", kind: "custom", title: "Flights Naples → Santorini", time: "09:15", cost: 520, completed: false }] },
      { id: "day_as6", destinationSlug: "santorini", staySlug: "caldera-white", roomId: null, note: "", items: [{ id: "it_as6a", kind: "experience", experienceSlug: "santorini-vineyard-tasting", time: "16:00", completed: false }] },
      { id: "day_as7", destinationSlug: "santorini", staySlug: "caldera-white", roomId: null, note: "Walk Fira to Oia early, before the heat.", items: [] },
      { id: "day_as8", destinationSlug: "santorini", staySlug: "caldera-white", roomId: null, note: "", items: [] },
      { id: "day_as9", destinationSlug: "santorini", staySlug: null, roomId: null, note: "Late checkout requested. Flight home in the evening.", items: [] },
    ],
    createdAt: SEED_TIME,
    updatedAt: SEED_TIME,
  },
  {
    id: "jr_kyoto_spring",
    name: "Kyoto, the week the maples turned",
    status: "completed",
    destinationSlugs: ["kyoto"],
    startDate: "2025-11-18",
    endDate: "2025-11-23",
    flexibleDates: false,
    travelers: { adults: 2, children: 1, rooms: 1 },
    style: "culture",
    budget: { amount: 9000, mode: "total" },
    days: [
      { id: "day_ky1", destinationSlug: "kyoto", staySlug: "hoshi-an-ryokan", roomId: null, note: "Shinkansen from Tokyo, arrive mid-afternoon.", items: [] },
      { id: "day_ky2", destinationSlug: "kyoto", staySlug: "hoshi-an-ryokan", roomId: null, note: "", items: [{ id: "it_ky2a", kind: "experience", experienceSlug: "kyoto-tea-ceremony", time: "10:00", completed: true }] },
      { id: "day_ky3", destinationSlug: "kyoto", staySlug: "hoshi-an-ryokan", roomId: null, note: "", items: [{ id: "it_ky3a", kind: "experience", experienceSlug: "kyoto-machiya-walk", time: "09:00", completed: true }] },
      { id: "day_ky4", destinationSlug: "kyoto", staySlug: "hoshi-an-ryokan", roomId: null, note: "Day trip to Nara by the Kintetsu line.", items: [{ id: "it_ky4a", kind: "custom", title: "Nara day trip — rail passes", time: "08:30", cost: 60, completed: true }] },
      { id: "day_ky5", destinationSlug: "kyoto", staySlug: "hoshi-an-ryokan", roomId: null, note: "", items: [{ id: "it_ky5a", kind: "custom", title: "Kaiseki dinner in Gion", time: "19:00", cost: 420, completed: true }] },
      { id: "day_ky6", destinationSlug: "kyoto", staySlug: null, roomId: null, note: "", items: [] },
    ],
    createdAt: "2025-09-02T10:00:00.000Z",
    updatedAt: "2025-11-24T10:00:00.000Z",
  },
];

export const SEED_FAVORITES: Favorite[] = [
  { kind: "destination", slug: "siwa-oasis", addedAt: SEED_TIME },
  { kind: "destination", slug: "iceland", addedAt: SEED_TIME },
  { kind: "stay", slug: "riad-dar-safra", addedAt: SEED_TIME },
  { kind: "experience", slug: "alula-desert-stargazing", addedAt: SEED_TIME },
];

export const SEED_BOOKINGS: Booking[] = [];
