"use client";

import Link from "next/link";
import { TextLink } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { getExperience, getStay } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { journeysMessages } from "@/i18n/messages/journeys";
import type { Booking, ImageAsset } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useStore } from "@/store";

/** Compact strip of the latest demo bookings, linking to the full list. */
export function BookingsStrip() {
  const { tx, money, date, dateRange } = useI18n();
  const m = useMessages(journeysMessages);
  const bookings = useStore((s) => s.bookings);
  const recent = bookings.slice(0, 3);

  const describe = (booking: Booking): { name: string; image?: ImageAsset } => {
    if (booking.kind === "stay") {
      const stay = getStay(booking.slug);
      return stay ? { name: tx(stay.name), image: stay.images[0] } : { name: m.bookings.unknown };
    }
    const experience = getExperience(booking.slug);
    return experience ? { name: tx(experience.title), image: experience.images[0] } : { name: m.bookings.unknown };
  };

  return (
    <section aria-labelledby="bookings-heading" className="mt-24 border-t border-line pt-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="bookings-heading" className="display text-d4">
            {m.bookings.heading}
          </h2>
          <p className="mt-2 text-sm text-muted">{m.bookings.lead}</p>
        </div>
        <TextLink href="/bookings">{m.bookings.viewAll}</TextLink>
      </header>

      {recent.length === 0 ? (
        <p className="mt-6 border border-dashed border-line-strong px-5 py-8 text-muted">{m.bookings.empty}</p>
      ) : (
        <ul className="mt-6 grid gap-px border border-line bg-line md:grid-cols-3">
          {recent.map((booking) => {
            const { name, image } = describe(booking);
            const cancelled = booking.status === "cancelled-demo";
            return (
              <li key={booking.reference} className="relative flex items-center gap-4 bg-bg p-4 transition-colors hover:bg-elevated">
                {image && <Picture image={image} sizes="72px" decorative className="size-[4.5rem] shrink-0" />}
                <div className="min-w-0 flex-1">
                  <p className="meta flex flex-wrap gap-x-2 text-muted">
                    <span dir="ltr" data-latin="mono" className="text-accent-text">
                      {booking.reference}
                    </span>
                    <span>· {booking.kind === "stay" ? m.bookings.stay : m.bookings.experience}</span>
                  </p>
                  <p className="mt-1 truncate font-medium">
                    <Link href="/bookings" className="after:absolute after:inset-0">
                      {name}
                    </Link>
                  </p>
                  <p className="meta mt-1 truncate text-muted">{booking.checkOut ? dateRange(booking.checkIn, booking.checkOut) : date(booking.checkIn, "medium")}</p>
                  <p className="mt-1 flex flex-wrap items-baseline gap-x-3 text-sm">
                    <span className="tabular-nums">{money(booking.price.total)}</span>
                    <span className={cn("meta", cancelled ? "text-accent-text" : "text-muted")}>{cancelled ? m.bookings.cancelled : m.bookings.confirmed}</span>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
