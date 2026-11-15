"use client";

import { CalendarDays, Users } from "lucide-react";
import { Picture } from "@/components/ui/Picture";
import { useI18n, useMessages } from "@/i18n";
import { checkoutMessages } from "@/i18n/messages/checkout";
import { nightsBetween } from "@/lib/dates";
import { cn } from "@/lib/utils";
import type { BookedItem } from "./shared";

/** What is being booked, when and for whom — the compact block reused across checkout steps. */
export function ItemSummary({
  item,
  checkIn,
  checkOut,
  guests,
  rooms,
  size = "md",
  className,
}: {
  item: BookedItem;
  checkIn: string;
  checkOut?: string;
  guests: number;
  rooms: number;
  size?: "md" | "lg";
  className?: string;
}) {
  const { c, tx, date, dateRange } = useI18n();
  const m = useMessages(checkoutMessages).checkout.review;
  const nights = nightsBetween(checkIn, checkOut);
  const when = item.kind === "stay" ? (checkOut && nights > 0 ? `${dateRange(checkIn, checkOut)} · ${c.count.nights(nights)}` : date(checkIn, "long")) : date(checkIn, "long");
  const party = item.kind === "stay" ? `${c.count.guests(guests)} · ${c.count.rooms(rooms)}` : c.count.guests(guests);

  return (
    <div className={cn("grid min-w-0 gap-4", size === "lg" ? "sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6" : "grid-cols-[5.5rem_minmax(0,1fr)]", className)}>
      {item.image ? (
        <Picture image={item.image} sizes={size === "lg" ? "(min-width: 640px) 30vw, 100vw" : "88px"} className={size === "lg" ? "aspect-[16/10] sm:aspect-[4/5]" : "aspect-[4/5]"} />
      ) : (
        <div aria-hidden className={cn("bg-forest", size === "lg" ? "aspect-[16/10] sm:aspect-[4/5]" : "aspect-[4/5]")} />
      )}
      <div className="min-w-0 self-center">
        <p className="eyebrow text-muted">
          <span className="text-accent-text">{item.kind === "stay" ? m.stay : m.experience}</span>
          {item.destination && <> · {tx(item.destination.name)}</>}
        </p>
        <p className={cn("mt-2 font-display leading-tight [html[lang=ar]_&]:leading-normal", size === "lg" ? "text-3xl sm:text-4xl" : "text-xl")}>{tx(item.name)}</p>
        {item.detail && <p className="mt-1 text-sm text-muted">{tx(item.detail)}</p>}
        <ul className={cn("grid gap-1.5 text-sm", size === "lg" ? "mt-5" : "mt-3")}>
          <li className="flex items-start gap-2">
            <CalendarDays aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" strokeWidth={1.5} />
            <span>{when}</span>
          </li>
          <li className="flex items-start gap-2">
            <Users aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" strokeWidth={1.5} />
            <span>{party}</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
