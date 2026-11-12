"use client";

/**
 * AURELIA's single client store. Everything the visitor creates — journeys, favourites, demo
 * bookings, planner progress, currency — lives here and is persisted to localStorage.
 *
 * The store is created with `skipHydration`, so the server render and the first client render both
 * use the seed state; <StoreHydrator /> then loads the saved state. Use `useHydrated()` when a
 * component must wait for the visitor's real data before rendering it.
 */
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { getExperience, getStay } from "@/data";
import { diffDays, addDays } from "@/lib/dates";
import type {
  Booking,
  CheckoutIntent,
  CurrencyCode,
  Favorite,
  FavoriteKind,
  ItineraryDay,
  ItineraryItem,
  Journey,
  JourneyStatus,
  PlannerDraft,
  Travelers,
} from "@/lib/types";
import { arrayMove, uid } from "@/lib/utils";
import { composeItinerary, newCustomItem, newDay, newExperienceItem, resizeDays, routeStops, MAX_DAYS } from "./itinerary";
import { EMPTY_DRAFT, SEED_BOOKINGS, SEED_FAVORITES, SEED_JOURNEYS } from "./seed";

const MAX_RECENT = 6;

interface DataState {
  currency: CurrencyCode;
  journeys: Journey[];
  favorites: Favorite[];
  bookings: Booking[];
  recentSearches: string[];
  draft: PlannerDraft;
  /** Highest planner step the visitor has reached (0-based), so progress survives a reload. */
  draftStep: number;
  checkoutIntent: CheckoutIntent | null;
}

interface Actions {
  setCurrency: (currency: CurrencyCode) => void;

  /* Favourites */
  toggleFavorite: (kind: FavoriteKind, slug: string) => boolean;
  removeFavorite: (kind: FavoriteKind, slug: string) => void;

  /* Planner draft */
  patchDraft: (patch: Partial<PlannerDraft>) => void;
  toggleDraftDestination: (slug: string) => void;
  setDraftStep: (step: number) => void;
  resetDraft: () => void;
  /** Queue an experience for the next journey created in the planner. */
  queueExperience: (slug: string) => void;
  queueStay: (slug: string) => void;

  /* Journeys */
  /** Create a journey from the current planner draft. Returns the new id. */
  createJourneyFromDraft: (name: string, status?: JourneyStatus) => string;
  /** Create an empty draft journey (from My Journeys). Returns the new id. */
  createBlankJourney: (name: string, destinationSlug: string) => string;
  renameJourney: (id: string, name: string) => void;
  duplicateJourney: (id: string, name: string) => string | null;
  deleteJourney: (id: string) => void;
  setJourneyStatus: (id: string, status: JourneyStatus) => void;
  /** Changing dates reshapes the itinerary to the new number of days. */
  setJourneyDates: (id: string, startDate: string | null, endDate: string | null) => void;
  setJourneyTravelers: (id: string, travelers: Travelers) => void;
  setJourneyBudget: (id: string, budget: Journey["budget"]) => void;

  /* Itinerary */
  addDay: (journeyId: string, afterDayId?: string) => void;
  removeDay: (journeyId: string, dayId: string) => void;
  moveDay: (journeyId: string, dayId: string, direction: -1 | 1) => void;
  setDayDestination: (journeyId: string, dayId: string, destinationSlug: string) => void;
  setDayStay: (journeyId: string, dayId: string, staySlug: string | null, roomId?: string | null, applyToSegment?: boolean) => void;
  setDayNote: (journeyId: string, dayId: string, note: string) => void;
  addExperienceToDay: (journeyId: string, dayId: string, experienceSlug: string) => void;
  /** Adds the experience on the best-matching day. Returns the 0-based day index, or -1. */
  addExperienceToJourney: (journeyId: string, experienceSlug: string) => number;
  addCustomItem: (journeyId: string, dayId: string, title: string, cost?: number, time?: string) => void;
  updateItem: (journeyId: string, dayId: string, itemId: string, patch: Partial<Pick<ItineraryItem, "title" | "time" | "cost">>) => void;
  removeItem: (journeyId: string, dayId: string, itemId: string) => void;
  toggleItemCompleted: (journeyId: string, dayId: string, itemId: string) => void;
  moveItem: (journeyId: string, dayId: string, itemId: string, direction: -1 | 1) => void;
  reorderItems: (journeyId: string, dayId: string, orderedIds: string[]) => void;
  moveItemToDay: (journeyId: string, fromDayId: string, itemId: string, toDayId: string) => void;

  /* Checkout & bookings */
  setCheckoutIntent: (intent: CheckoutIntent | null) => void;
  addBooking: (booking: Booking) => void;
  cancelBooking: (reference: string) => void;

  /* Search */
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;

  resetDemoData: () => void;
}

export type AureliaState = DataState & Actions;

const seedState = (): DataState => ({
  currency: "USD",
  journeys: structuredClone(SEED_JOURNEYS),
  favorites: structuredClone(SEED_FAVORITES),
  bookings: structuredClone(SEED_BOOKINGS),
  recentSearches: [],
  draft: structuredClone(EMPTY_DRAFT),
  draftStep: 0,
  checkoutIntent: null,
});

const now = () => new Date().toISOString();

export const useStore = create<AureliaState>()(
  persist(
    (set, get) => {
      /** Apply a change to one journey and stamp it. */
      const patchJourney = (id: string, change: (journey: Journey) => Partial<Journey>) =>
        set((state) => ({
          journeys: state.journeys.map((j) => (j.id === id ? { ...j, ...change(j), updatedAt: now() } : j)),
        }));

      /** Apply a change to the days of one journey, keeping destinationSlugs and endDate in sync. */
      const patchDays = (id: string, change: (days: ItineraryDay[], journey: Journey) => ItineraryDay[]) =>
        patchJourney(id, (journey) => {
          const days = change(journey.days, journey);
          const patch: Partial<Journey> = { days, destinationSlugs: routeStops(days).filter((s, i, a) => a.indexOf(s) === i) };
          if (journey.startDate && days.length !== journey.days.length) patch.endDate = addDays(journey.startDate, Math.max(0, days.length - 1));
          return patch;
        });

      const patchDay = (journeyId: string, dayId: string, change: (day: ItineraryDay) => ItineraryDay) =>
        patchDays(journeyId, (days) => days.map((d) => (d.id === dayId ? change(d) : d)));

      return {
        ...seedState(),

        setCurrency: (currency) => set({ currency }),

        toggleFavorite: (kind, slug) => {
          const exists = get().favorites.some((f) => f.kind === kind && f.slug === slug);
          set((state) => ({
            favorites: exists
              ? state.favorites.filter((f) => !(f.kind === kind && f.slug === slug))
              : [{ kind, slug, addedAt: now() }, ...state.favorites],
          }));
          return !exists;
        },
        removeFavorite: (kind, slug) => set((state) => ({ favorites: state.favorites.filter((f) => !(f.kind === kind && f.slug === slug)) })),

        patchDraft: (patch) => set((state) => ({ draft: { ...state.draft, ...patch } })),
        toggleDraftDestination: (slug) =>
          set((state) => {
            const has = state.draft.destinationSlugs.includes(slug);
            return {
              draft: {
                ...state.draft,
                destinationSlugs: has ? state.draft.destinationSlugs.filter((s) => s !== slug) : [...state.draft.destinationSlugs, slug],
              },
            };
          }),
        setDraftStep: (draftStep) => set({ draftStep }),
        resetDraft: () => set({ draft: structuredClone(EMPTY_DRAFT), draftStep: 0 }),
        queueExperience: (slug) =>
          set((state) => {
            const experience = getExperience(slug);
            if (!experience) return state;
            const draft = state.draft;
            return {
              draft: {
                ...draft,
                experienceSlugs: draft.experienceSlugs.includes(slug) ? draft.experienceSlugs : [...draft.experienceSlugs, slug],
                destinationSlugs: draft.destinationSlugs.includes(experience.destinationSlug)
                  ? draft.destinationSlugs
                  : [...draft.destinationSlugs, experience.destinationSlug],
              },
            };
          }),
        queueStay: (slug) =>
          set((state) => {
            const stay = getStay(slug);
            if (!stay) return state;
            const draft = state.draft;
            return {
              draft: {
                ...draft,
                staySlugs: draft.staySlugs.includes(slug) ? draft.staySlugs : [...draft.staySlugs, slug],
                destinationSlugs: draft.destinationSlugs.includes(stay.destinationSlug)
                  ? draft.destinationSlugs
                  : [...draft.destinationSlugs, stay.destinationSlug],
              },
            };
          }),

        createJourneyFromDraft: (name, status = "saved") => {
          const { draft } = get();
          const id = uid("jr_");
          const stamp = now();
          const journey: Journey = {
            id,
            name: name.trim() || "Untitled journey",
            status,
            destinationSlugs: [...draft.destinationSlugs],
            startDate: draft.startDate,
            endDate: draft.endDate,
            flexibleDates: draft.flexibleDates,
            travelers: { ...draft.travelers },
            style: draft.style,
            budget: { ...draft.budget },
            days: composeItinerary(draft),
            createdAt: stamp,
            updatedAt: stamp,
          };
          set((state) => ({ journeys: [journey, ...state.journeys], draft: structuredClone(EMPTY_DRAFT), draftStep: 0 }));
          return id;
        },

        createBlankJourney: (name, destinationSlug) => {
          const id = uid("jr_");
          const stamp = now();
          const journey: Journey = {
            id,
            name: name.trim() || "Untitled journey",
            status: "draft",
            destinationSlugs: [destinationSlug],
            startDate: null,
            endDate: null,
            flexibleDates: true,
            travelers: { adults: 2, children: 0, rooms: 1 },
            style: null,
            budget: { amount: 4000, mode: "per-person" },
            days: [newDay(destinationSlug), newDay(destinationSlug), newDay(destinationSlug)],
            createdAt: stamp,
            updatedAt: stamp,
          };
          set((state) => ({ journeys: [journey, ...state.journeys] }));
          return id;
        },

        renameJourney: (id, name) => {
          const trimmed = name.trim();
          if (trimmed) patchJourney(id, () => ({ name: trimmed }));
        },

        duplicateJourney: (id, name) => {
          const source = get().journeys.find((j) => j.id === id);
          if (!source) return null;
          const newId = uid("jr_");
          const stamp = now();
          const copy: Journey = {
            ...structuredClone(source),
            id: newId,
            name,
            status: "draft",
            days: source.days.map((day) => ({
              ...structuredClone(day),
              id: uid("day_"),
              items: day.items.map((item) => ({ ...item, id: uid("it_"), completed: false })),
            })),
            createdAt: stamp,
            updatedAt: stamp,
          };
          set((state) => ({ journeys: [copy, ...state.journeys] }));
          return newId;
        },

        deleteJourney: (id) => set((state) => ({ journeys: state.journeys.filter((j) => j.id !== id) })),
        setJourneyStatus: (id, status) => patchJourney(id, () => ({ status })),

        setJourneyDates: (id, startDate, endDate) =>
          patchJourney(id, (journey) => {
            if (!startDate || !endDate || endDate < startDate) return { startDate, endDate: startDate && endDate && endDate < startDate ? startDate : endDate };
            const count = Math.min(MAX_DAYS, diffDays(startDate, endDate) + 1);
            const days = resizeDays(journey.days, count, journey.destinationSlugs[0]);
            return {
              startDate,
              endDate: addDays(startDate, days.length - 1),
              days,
              destinationSlugs: routeStops(days).filter((s, i, a) => a.indexOf(s) === i),
            };
          }),

        setJourneyTravelers: (id, travelers) =>
          patchJourney(id, () => ({
            travelers: {
              adults: Math.max(1, travelers.adults),
              children: Math.max(0, travelers.children),
              rooms: Math.max(1, Math.min(travelers.rooms, Math.max(1, travelers.adults))),
            },
          })),
        setJourneyBudget: (id, budget) => patchJourney(id, () => ({ budget })),

        addDay: (journeyId, afterDayId) =>
          patchDays(journeyId, (days, journey) => {
            if (days.length >= MAX_DAYS) return days;
            const at = afterDayId ? days.findIndex((d) => d.id === afterDayId) : days.length - 1;
            const anchor = days[at] ?? days[days.length - 1];
            const destinationSlug = anchor?.destinationSlug ?? journey.destinationSlugs[0];
            if (!destinationSlug) return days;
            const fresh: ItineraryDay = {
              id: uid("day_"),
              destinationSlug,
              staySlug: anchor?.staySlug ?? null,
              roomId: anchor?.roomId ?? null,
              note: "",
              items: [],
            };
            // When appending after the last day, that day gains an overnight stay if it had none.
            const next = [...days];
            if (anchor && at === days.length - 1 && !anchor.staySlug) {
              const previous = days[at - 1];
              next[at] = { ...anchor, staySlug: previous?.staySlug ?? null, roomId: previous?.roomId ?? null };
              fresh.staySlug = next[at].staySlug;
              fresh.roomId = next[at].roomId;
            }
            next.splice(at + 1, 0, fresh);
            return next;
          }),

        removeDay: (journeyId, dayId) => patchDays(journeyId, (days) => (days.length <= 1 ? days : days.filter((d) => d.id !== dayId))),

        moveDay: (journeyId, dayId, direction) =>
          patchDays(journeyId, (days) => {
            const from = days.findIndex((d) => d.id === dayId);
            return arrayMove(days, from, from + direction);
          }),

        setDayDestination: (journeyId, dayId, destinationSlug) =>
          patchDay(journeyId, dayId, (day) => (day.destinationSlug === destinationSlug ? day : { ...newDay(destinationSlug), id: day.id, note: day.note, items: day.items })),

        setDayStay: (journeyId, dayId, staySlug, roomId = null, applyToSegment = false) =>
          patchDays(journeyId, (days) => {
            const index = days.findIndex((d) => d.id === dayId);
            if (index < 0) return days;
            const origin = days[index];
            // A "segment" is the run of consecutive days in the same destination.
            let start = index;
            let end = index;
            if (applyToSegment) {
              while (start > 0 && days[start - 1].destinationSlug === origin.destinationSlug) start--;
              while (end < days.length - 1 && days[end + 1].destinationSlug === origin.destinationSlug) end++;
            }
            return days.map((d, i) => (i >= start && i <= end ? { ...d, staySlug, roomId: staySlug ? roomId : null } : d));
          }),

        setDayNote: (journeyId, dayId, note) => patchDay(journeyId, dayId, (day) => ({ ...day, note })),

        addExperienceToDay: (journeyId, dayId, experienceSlug) => {
          if (!getExperience(experienceSlug)) return;
          patchDay(journeyId, dayId, (day) => ({ ...day, items: [...day.items, newExperienceItem(experienceSlug)] }));
        },

        addExperienceToJourney: (journeyId, experienceSlug) => {
          const journey = get().journeys.find((j) => j.id === journeyId);
          const experience = getExperience(experienceSlug);
          if (!journey || !experience || !journey.days.length) return -1;
          const candidates = journey.days
            .map((day, index) => ({ day, index }))
            .filter(({ day }) => day.destinationSlug === experience.destinationSlug);
          const pool = candidates.length ? candidates : journey.days.map((day, index) => ({ day, index }));
          const target = [...pool].sort((a, b) => a.day.items.length - b.day.items.length || a.index - b.index)[0];
          patchDay(journeyId, target.day.id, (day) => ({ ...day, items: [...day.items, newExperienceItem(experienceSlug)] }));
          return target.index;
        },

        addCustomItem: (journeyId, dayId, title, cost = 0, time) => {
          const trimmed = title.trim();
          if (!trimmed) return;
          patchDay(journeyId, dayId, (day) => ({ ...day, items: [...day.items, newCustomItem(trimmed, Math.max(0, cost), time)] }));
        },

        updateItem: (journeyId, dayId, itemId, patch) =>
          patchDay(journeyId, dayId, (day) => ({ ...day, items: day.items.map((it) => (it.id === itemId ? { ...it, ...patch } : it)) })),

        removeItem: (journeyId, dayId, itemId) =>
          patchDay(journeyId, dayId, (day) => ({ ...day, items: day.items.filter((it) => it.id !== itemId) })),

        toggleItemCompleted: (journeyId, dayId, itemId) =>
          patchDay(journeyId, dayId, (day) => ({
            ...day,
            items: day.items.map((it) => (it.id === itemId ? { ...it, completed: !it.completed } : it)),
          })),

        moveItem: (journeyId, dayId, itemId, direction) =>
          patchDay(journeyId, dayId, (day) => {
            const from = day.items.findIndex((it) => it.id === itemId);
            return { ...day, items: arrayMove(day.items, from, from + direction) };
          }),

        reorderItems: (journeyId, dayId, orderedIds) =>
          patchDay(journeyId, dayId, (day) => {
            const byId = new Map(day.items.map((it) => [it.id, it]));
            const ordered = orderedIds.map((id) => byId.get(id)).filter((it): it is ItineraryItem => !!it);
            return ordered.length === day.items.length ? { ...day, items: ordered } : day;
          }),

        moveItemToDay: (journeyId, fromDayId, itemId, toDayId) =>
          patchDays(journeyId, (days) => {
            const item = days.find((d) => d.id === fromDayId)?.items.find((it) => it.id === itemId);
            if (!item || fromDayId === toDayId) return days;
            return days.map((d) => {
              if (d.id === fromDayId) return { ...d, items: d.items.filter((it) => it.id !== itemId) };
              if (d.id === toDayId) return { ...d, items: [...d.items, item] };
              return d;
            });
          }),

        setCheckoutIntent: (checkoutIntent) => set({ checkoutIntent }),
        addBooking: (booking) => set((state) => ({ bookings: [booking, ...state.bookings], checkoutIntent: null })),
        cancelBooking: (reference) =>
          set((state) => ({
            bookings: state.bookings.map((b) => (b.reference === reference ? { ...b, status: "cancelled-demo" as const } : b)),
          })),

        addRecentSearch: (query) => {
          const trimmed = query.trim();
          if (trimmed.length < 2) return;
          set((state) => ({
            recentSearches: [trimmed, ...state.recentSearches.filter((q) => q.toLowerCase() !== trimmed.toLowerCase())].slice(0, MAX_RECENT),
          }));
        },
        clearRecentSearches: () => set({ recentSearches: [] }),

        resetDemoData: () => set(seedState()),
      };
    },
    {
      name: "aurelia-demo-v1",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state): DataState => ({
        currency: state.currency,
        journeys: state.journeys,
        favorites: state.favorites,
        bookings: state.bookings,
        recentSearches: state.recentSearches,
        draft: state.draft,
        draftStep: state.draftStep,
        checkoutIntent: state.checkoutIntent,
      }),
    },
  ),
);

/* ───────────────────────── Selectors ───────────────────────── */

export const selectIsFavorite = (kind: FavoriteKind, slug: string) => (state: AureliaState) =>
  state.favorites.some((f) => f.kind === kind && f.slug === slug);

export const selectJourney = (id: string) => (state: AureliaState) => state.journeys.find((j) => j.id === id);

export const selectSavedCount = (state: AureliaState) => state.favorites.length + state.journeys.filter((j) => j.status !== "completed").length;
