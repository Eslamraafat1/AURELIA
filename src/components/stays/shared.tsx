import {
  Bath,
  Car,
  ChefHat,
  Coffee,
  CookingPot,
  Droplets,
  Flame,
  Flower2,
  Mountain,
  Sailboat,
  Snowflake,
  Sparkles,
  Trees,
  Umbrella,
  UtensilsCrossed,
  Waves,
  Wifi,
  Wine,
  type LucideIcon,
} from "lucide-react";
import { getDestination } from "@/data";
import type { Accommodation, Amenity, ImageAsset, Room, StayType } from "@/lib/types";

export const STAY_TYPES: StayType[] = ["boutique-hotel", "private-villa", "design-hotel", "eco-retreat", "mountain-lodge", "beach-resort"];

export const AMENITIES: Amenity[] = [
  "pool",
  "spa",
  "sea-view",
  "mountain-view",
  "beach-access",
  "breakfast",
  "restaurant",
  "bar",
  "private-chef",
  "kitchen",
  "hammam",
  "hot-tub",
  "yoga",
  "fireplace",
  "garden",
  "airport-transfer",
  "air-conditioning",
  "wifi",
];

export const AMENITY_ICON: Record<Amenity, LucideIcon> = {
  pool: Waves,
  spa: Sparkles,
  wifi: Wifi,
  breakfast: Coffee,
  restaurant: UtensilsCrossed,
  bar: Wine,
  "sea-view": Sailboat,
  "mountain-view": Mountain,
  "private-chef": ChefHat,
  "airport-transfer": Car,
  fireplace: Flame,
  garden: Trees,
  "beach-access": Umbrella,
  hammam: Droplets,
  yoga: Flower2,
  kitchen: CookingPot,
  "air-conditioning": Snowflake,
  "hot-tub": Bath,
};

export const isStayType = (value: unknown): value is StayType => STAY_TYPES.includes(value as StayType);

/** A property's photographs, falling back to its destination cover while the dataset is incomplete. */
export function stayImages(stay: Accommodation): ImageAsset[] {
  if (stay.images.length) return stay.images;
  const cover = getDestination(stay.destinationSlug)?.cover;
  return cover ? [cover] : [];
}

/** The same record, guaranteed to carry a lead image when one can be found (safe for `StayCard`). */
export function withLeadImage(stay: Accommodation): Accommodation | null {
  if (stay.images.length) return stay;
  const images = stayImages(stay);
  return images.length ? { ...stay, images } : null;
}

/** Lowest-priced room that can sleep the party across the given number of rooms (or simply the cheapest). */
export function cheapestRoomFor(stay: Accommodation, guests: number, rooms: number): Room | undefined {
  const byPrice = [...stay.rooms].sort((a, b) => a.pricePerNight - b.pricePerNight);
  return byPrice.find((room) => room.sleeps * Math.max(1, rooms) >= guests) ?? byPrice[0];
}
