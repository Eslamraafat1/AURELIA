"use client";

import { CalendarDays, Plus } from "lucide-react";
import { useId } from "react";
import { PriceBreakdown } from "@/components/checkout/PriceBreakdown";
import { Button } from "@/components/ui/Button";
import { RangeCalendar, demoUnavailable } from "@/components/ui/Calendar";
import { FavoriteButton, Select, Stepper } from "@/components/ui/controls";
import { useI18n, useMessages } from "@/i18n";
import { staysMessages } from "@/i18n/messages/stays";
import type { Accommodation, PriceEstimate, Room } from "@/lib/types";
import { cn } from "@/lib/utils";

export interface BookingPanelProps {
  stay: Accommodation;
  room: Room;
  onRoom: (roomId: string) => void;
  checkIn: string | null;
  checkOut: string | null;
  onDates: (checkIn: string | null, checkOut: string | null) => void;
  guests: number;
  rooms: number;
  onGuests: (guests: number) => void;
  onRooms: (rooms: number) => void;
  /** Null until a valid date range is chosen. */
  estimate: PriceEstimate | null;
  nights: number;
  capacityError: string | null;
  canReserve: boolean;
  onReserve: () => void;
  onAddToJourney: () => void;
  /** "link" points at the calendar on the page; "inline" embeds a one-month calendar (mobile sheet). */
  calendar: "link" | "inline";
  onChooseDates?: () => void;
  className?: string;
}

/** Booking summary: room, dates, party, live price and the demo reserve action. */
export function BookingPanel({
  stay,
  room,
  onRoom,
  checkIn,
  checkOut,
  onDates,
  guests,
  rooms,
  onGuests,
  onRooms,
  estimate,
  nights,
  capacityError,
  canReserve,
  onReserve,
  onAddToJourney,
  calendar,
  onChooseDates,
  className,
}: BookingPanelProps) {
  const { c, tx, money, dateRange, date } = useI18n();
  const m = useMessages(staysMessages).detail;
  const hintId = useId();
  const hasDates = !!checkIn && !!checkOut && nights > 0;

  return (
    <div className={cn("min-w-0", className)}>
      <div className="flex items-end justify-between gap-4">
        <p>
          <span className="font-display text-4xl tabular-nums">{money(room.pricePerNight)}</span>
          <span className="meta ms-2 text-muted">{m.booking.unitNote}</span>
        </p>
        <FavoriteButton kind="stay" slug={stay.slug} name={tx(stay.name)} variant="inline" />
      </div>

      <Select label={m.booking.room} value={room.id} onChange={(event) => onRoom(event.target.value)} className="mt-6">
        {stay.rooms.map((option) => (
          <option key={option.id} value={option.id}>
            {tx(option.name)} — {c.labels.sleeps(option.sleeps)}
          </option>
        ))}
      </Select>

      <div className="mt-6">
        <p className="eyebrow mb-2 text-muted">{m.booking.dates}</p>
        {calendar === "link" ? (
          <div className="flex items-center justify-between gap-3 border border-line-strong px-4 py-3">
            <p className="min-w-0 text-[0.95rem]">
              {hasDates && checkIn && checkOut ? (
                <>
                  <span className="block">{dateRange(checkIn, checkOut)}</span>
                  <span className="meta block text-muted">{c.count.nights(nights)}</span>
                </>
              ) : checkIn ? (
                <>
                  <span className="block">{date(checkIn, "weekday")}</span>
                  <span className="meta block text-muted">{m.availability.pickCheckout}</span>
                </>
              ) : (
                <span className="text-muted">{m.booking.noDates}</span>
              )}
            </p>
            <button type="button" onClick={onChooseDates} className="label-caps inline-flex min-h-11 shrink-0 items-center gap-2 !text-[0.6875rem] hover:text-accent-text">
              <CalendarDays aria-hidden className="size-4" strokeWidth={1.5} />
              {hasDates ? m.booking.changeDates : m.booking.chooseDates}
            </button>
          </div>
        ) : (
          <div className="border border-line-strong p-4 pt-5">
            <RangeCalendar months={1} start={checkIn} end={checkOut} onChange={onDates} isUnavailable={(iso) => demoUnavailable(stay.slug, iso)} />
            <p className="meta mt-4 border-t border-line pt-3 text-muted">{m.availability.caption}</p>
            <p className="mt-2 text-sm" role="status" aria-live="polite">
              {hasDates && checkIn && checkOut ? `${dateRange(checkIn, checkOut)} · ${c.count.nights(nights)}` : checkIn ? m.availability.pickCheckout : m.availability.prompt}
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-5 border-y border-line py-5">
        <Stepper label={m.booking.guests} hint={m.facts.hostsValue(stay.maxGuests)} value={guests} min={1} max={stay.maxGuests} onChange={onGuests} />
        <Stepper label={m.booking.rooms} hint={c.labels.sleeps(room.sleeps * rooms)} value={rooms} min={1} max={Math.max(1, Math.min(6, stay.maxGuests))} onChange={onRooms} />
      </div>

      {capacityError && (
        <p role="alert" className="mt-4 border-s-2 border-accent ps-3 text-sm text-accent-text">
          {capacityError}
        </p>
      )}

      <div className="mt-6" aria-live="polite">
        {estimate ? (
          <PriceBreakdown estimate={estimate} kind="stay" title={tx(room.name)} />
        ) : (
          <p className="meta text-muted">{c.labels.demoPrices}</p>
        )}
      </div>

      <div className="mt-6 grid gap-3">
        <Button size="lg" arrow disabled={!canReserve} aria-describedby={hintId} onClick={onReserve} className="w-full">
          {m.booking.reserve}
        </Button>
        <Button variant="outline" onClick={onAddToJourney} icon={<Plus aria-hidden className="size-4" strokeWidth={1.5} />} className="w-full">
          {m.booking.addToJourney}
        </Button>
      </div>
      <p id={hintId} className="meta mt-4 text-muted">
        {!hasDates && <span className="mb-1 block text-fg">{m.booking.datesHint}</span>}
        {m.booking.reserveNote}
      </p>
    </div>
  );
}
