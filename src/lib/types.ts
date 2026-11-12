/**
 * AURELIA domain model.
 * Every monetary amount in the dataset is stored in USD (the base currency) and converted for
 * display with the illustrative demo rates in `src/lib/pricing.ts`.
 */

export type Locale = "en" | "ar";

/** A string available in both supported languages. */
export type L = { en: string; ar: string };

export type CurrencyCode = "USD" | "EUR" | "GBP" | "EGP";

export type Continent = "europe" | "asia" | "africa" | "south-america";
export type Climate = "mediterranean" | "tropical" | "desert" | "alpine" | "subarctic" | "temperate";
export type TravelStyle = "luxury" | "slow" | "adventure" | "culture" | "romantic" | "family" | "wellness" | "food";
export type Interest = "nature" | "culture" | "beaches" | "architecture" | "food" | "wellness";
export type Feeling = "stillness" | "adventure" | "culture" | "sun" | "nature";
/** 1 = considered, 2 = premium, 3 = rarefied */
export type BudgetTier = 1 | 2 | 3;
/** 1 = gentle, 2 = active, 3 = demanding */
export type AdventureLevel = 1 | 2 | 3;
/** Editorial grouping used on /destinations. */
export type DestinationGroup = "mediterranean" | "far-east" | "wild" | "desert" | "hidden";
/** Drives the art direction of the destination detail page. */
export type DestinationTheme = "coastal" | "cultural" | "wild" | "desert";

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface ImageAsset {
  /** Path under /public, e.g. /images/destinations/kyoto/cover.webp */
  src: string;
  alt: L;
  caption?: L;
}

export interface Country {
  code: string;
  name: L;
  continent: Continent;
}

export type PoiKind = "landmark" | "nature" | "food" | "culture" | "viewpoint" | "market";

export interface PointOfInterest {
  id: string;
  name: L;
  kind: PoiKind;
  description: L;
  /** Real-world coordinates of a real place (approximate to ~3 decimals). */
  coords: GeoPoint;
}

export interface ClimateMonth {
  /** 1–12 */
  month: number;
  highC: number;
  lowC: number;
  rainMm: number;
}

export interface SuggestedItinerary {
  title: L;
  days: number;
  summary: L;
  /** One line per day (or per phase) of the route. */
  outline: L[];
}

export interface Destination {
  slug: string;
  name: L;
  countryCode: string;
  region: L;
  continent: Continent;
  group: DestinationGroup;
  theme: DestinationTheme;
  climate: Climate;
  styles: TravelStyle[];
  interests: Interest[];
  feelings: Feeling[];
  budgetTier: BudgetTier;
  adventureLevel: AdventureLevel;
  featured: boolean;
  coords: GeoPoint;
  /** Short evocative line, 4–8 words. */
  tagline: L;
  /** One or two sentences for cards and previews. */
  summary: L;
  /** Editorial introduction, 2–3 paragraphs. */
  intro: L[];
  /** Human label, e.g. "April – June · September – October". */
  bestSeasons: L;
  /** Months (1–12) that are best to visit. */
  bestMonths: number[];
  climateNote: L;
  /** 12 entries of typical (demo) monthly averages. */
  climateData: ClimateMonth[];
  /** Estimated demo daily cost per person in USD, low and high. */
  priceFrom: number;
  priceTo: number;
  cover: ImageAsset;
  gallery: ImageAsset[];
  thingsToDo: { title: L; body: L }[];
  highlights: PointOfInterest[];
  suggestedItineraries: SuggestedItinerary[];
  language: L;
  /** IANA timezone, e.g. "Asia/Tokyo". */
  timezone: string;
  /** Recommended length of stay in nights. */
  idealNights: number;
}

export type StayType = "boutique-hotel" | "private-villa" | "design-hotel" | "eco-retreat" | "mountain-lodge" | "beach-resort";

export type Amenity =
  | "pool"
  | "spa"
  | "wifi"
  | "breakfast"
  | "restaurant"
  | "bar"
  | "sea-view"
  | "mountain-view"
  | "private-chef"
  | "airport-transfer"
  | "fireplace"
  | "garden"
  | "beach-access"
  | "hammam"
  | "yoga"
  | "kitchen"
  | "air-conditioning"
  | "hot-tub";

export interface Room {
  id: string;
  name: L;
  description: L;
  sleeps: number;
  beds: L;
  sizeSqm: number;
  /** USD per room per night (demo). */
  pricePerNight: number;
}

export interface Accommodation {
  slug: string;
  name: L;
  destinationSlug: string;
  type: StayType;
  tagline: L;
  /** 2–3 paragraphs. */
  description: L[];
  /** e.g. "Above Praiano, 12 minutes from Positano" */
  locationLabel: L;
  coords: GeoPoint;
  images: ImageAsset[];
  /** Total guests the property can host. */
  maxGuests: number;
  amenities: Amenity[];
  /** Demo editorial score, 4.3–4.9 */
  rating: number;
  ratingLabel: L;
  rooms: Room[];
  featured: boolean;
}

export type ExperienceCategory = "adventure" | "culture" | "culinary" | "nature" | "wellness" | "art-architecture" | "local-discovery";

export interface Experience {
  slug: string;
  title: L;
  destinationSlug: string;
  category: ExperienceCategory;
  summary: L;
  /** 2–3 paragraphs. */
  description: L[];
  durationHours: number;
  groupSizeMax: number;
  /** USD per person (demo). */
  pricePerPerson: number;
  /** First image is the cover. */
  images: ImageAsset[];
  highlights: L[];
  schedule: { time: string; title: L; body: L }[];
  included: L[];
  meetingPoint: { label: L; coords: GeoPoint };
  featured: boolean;
}

export type CollectionAccent = "coral" | "gold" | "sky" | "forest";

export interface Collection {
  slug: string;
  title: L;
  kicker: L;
  description: L;
  /** 2–3 editorial paragraphs. */
  essay: L[];
  cover: ImageAsset;
  accent: CollectionAccent;
  destinationSlugs: string[];
  staySlugs: string[];
  experienceSlugs: string[];
  relatedSlugs: string[];
}

export type ArticleCategory = "travel-stories" | "guides" | "architecture" | "culture" | "food" | "photography" | "inspiration";

export type ArticleBlock =
  | { type: "p"; text: L }
  | { type: "h2"; text: L }
  | { type: "quote"; text: L; cite?: L }
  | { type: "image"; image: ImageAsset };

export interface Article {
  slug: string;
  title: L;
  subtitle: L;
  excerpt: L;
  category: ArticleCategory;
  author: { name: L; role: L };
  /** ISO date, yyyy-mm-dd */
  date: string;
  readingMinutes: number;
  cover: ImageAsset;
  body: ArticleBlock[];
  destinationSlug?: string;
  relatedSlugs: string[];
  featured: boolean;
}

/* ───────────────────────── User state (persisted locally) ───────────────────────── */

export interface Travelers {
  adults: number;
  children: number;
  rooms: number;
}

export type BudgetMode = "per-person" | "total";

export interface JourneyBudget {
  /** USD */
  amount: number;
  mode: BudgetMode;
}

export type ItineraryItemKind = "experience" | "custom";

export interface ItineraryItem {
  id: string;
  kind: ItineraryItemKind;
  /** Set when kind === "experience". */
  experienceSlug?: string;
  /** Set when kind === "custom" (user-entered text, not localised). */
  title?: string;
  /** Optional start time, "HH:mm". */
  time?: string;
  /** Custom items only: USD for the whole party. */
  cost?: number;
  completed: boolean;
}

export interface ItineraryDay {
  id: string;
  destinationSlug: string;
  /** Where the party sleeps that night (ignored on the final day). */
  staySlug: string | null;
  roomId: string | null;
  note: string;
  items: ItineraryItem[];
}

export type JourneyStatus = "draft" | "saved" | "completed";

export interface Journey {
  id: string;
  name: string;
  status: JourneyStatus;
  destinationSlugs: string[];
  /** ISO yyyy-mm-dd */
  startDate: string | null;
  endDate: string | null;
  flexibleDates: boolean;
  travelers: Travelers;
  style: TravelStyle | null;
  budget: JourneyBudget;
  days: ItineraryDay[];
  createdAt: string;
  updatedAt: string;
}

export type FavoriteKind = "destination" | "stay" | "experience";

export interface Favorite {
  kind: FavoriteKind;
  slug: string;
  addedAt: string;
}

export interface PriceLine {
  key: string;
  /** USD */
  amount: number;
  /** Optional detail such as "3 nights × 1 room". Rendered by the UI from `meta`. */
  meta?: { nights?: number; rooms?: number; guests?: number; unit?: number };
}

export interface PriceEstimate {
  lines: PriceLine[];
  subtotal: number;
  taxes: number;
  fees: number;
  total: number;
}

export interface GuestDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes: string;
}

export type BookingKind = "stay" | "experience";

export interface Booking {
  /** Demo reference, e.g. AUR-7K2M9Q */
  reference: string;
  kind: BookingKind;
  slug: string;
  roomId?: string;
  /** Stay: check-in / check-out. Experience: `checkIn` is the activity date. */
  checkIn: string;
  checkOut?: string;
  guests: number;
  rooms: number;
  guest: GuestDetails;
  price: PriceEstimate;
  createdAt: string;
  status: "confirmed-demo" | "cancelled-demo";
}

/** What the user is about to book; written before navigating to /checkout. */
export interface CheckoutIntent {
  kind: BookingKind;
  slug: string;
  roomId?: string;
  checkIn: string;
  checkOut?: string;
  guests: number;
  rooms: number;
}

export interface PlannerDraft {
  destinationSlugs: string[];
  startDate: string | null;
  endDate: string | null;
  flexibleDates: boolean;
  travelers: Travelers;
  style: TravelStyle | null;
  budget: JourneyBudget;
  /** Experiences queued via "Add to journey" before a journey exists. */
  experienceSlugs: string[];
  staySlugs: string[];
}

export interface DemoProfile {
  name: L;
  memberSince: string;
  homeCity: L;
}
