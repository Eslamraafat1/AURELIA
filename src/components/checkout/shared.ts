import { getDestination, getExperience, getRoom, getStay } from "@/data";
import type { Accommodation, BookingKind, Destination, Experience, ImageAsset, L, Room } from "@/lib/types";

/** Everything the checkout and the booking tickets need to know about the thing being booked. */
export interface BookedItem {
  kind: BookingKind;
  name: L;
  /** Room name for stays. */
  detail?: L;
  image: ImageAsset | null;
  href: string;
  destination?: Destination;
  stay?: Accommodation;
  room?: Room;
  experience?: Experience;
}

/** Resolve an intent or a saved booking to its records; null when the listing no longer exists. */
export function resolveItem(ref: { kind: BookingKind; slug: string; roomId?: string }): BookedItem | null {
  if (ref.kind === "stay") {
    const stay = getStay(ref.slug);
    if (!stay || !stay.rooms.length) return null;
    const room = getRoom(stay, ref.roomId);
    const destination = getDestination(stay.destinationSlug);
    return { kind: "stay", name: stay.name, detail: room.name, image: stay.images[0] ?? destination?.cover ?? null, href: `/stays/${stay.slug}`, destination, stay, room };
  }
  const experience = getExperience(ref.slug);
  if (!experience) return null;
  const destination = getDestination(experience.destinationSlug);
  return { kind: "experience", name: experience.title, image: experience.images[0] ?? destination?.cover ?? null, href: `/experiences/${experience.slug}`, destination, experience };
}
