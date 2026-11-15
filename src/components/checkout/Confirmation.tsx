"use client";

import { motion } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { DemoBadge } from "@/components/ui/controls";
import { useI18n, useMessages } from "@/i18n";
import { checkoutMessages } from "@/i18n/messages/checkout";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import type { Booking } from "@/lib/types";
import { ItemSummary } from "./ItemSummary";
import { PriceBreakdown } from "./PriceBreakdown";
import { CheckoutProgress } from "./Progress";
import { resolveItem } from "./shared";

/** Simulated success state. Reads everything from the booking it is handed, not from the store. */
export function Confirmation({ booking }: { booking: Booking }) {
  const { tx } = useI18n();
  const all = useMessages(checkoutMessages);
  const m = all.checkout.done;
  const item = resolveItem(booking);
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: DURATION.slow, delay, ease: EASE_EXPO },
  });

  return (
    <section className="container-x pb-24 pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+4rem)]">
      <CheckoutProgress current={3} className="mb-12 sm:mb-16" />
      <p className="sr-only" role="status" aria-live="polite">
        {m.announce(booking.reference)}
      </p>

      <div className="grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.svg viewBox="0 0 64 64" aria-hidden className="size-16 text-accent-text sm:size-20" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
            <motion.circle cx="32" cy="32" r="30" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: DURATION.cine, ease: EASE_EXPO }} />
            <motion.path d="M21 33.5l7.5 7.5L44 24" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: DURATION.base, delay: 0.6, ease: EASE_EXPO }} />
          </motion.svg>

          <motion.p className="eyebrow mt-8 text-accent-text" {...rise(0.2)}>
            {m.eyebrow}
          </motion.p>
          <motion.h1 className="display mt-4 max-w-[14ch] text-d2" tabIndex={-1} {...rise(0.3)}>
            {m.title}
          </motion.h1>
          <motion.p className="text-lead mt-6 max-w-xl text-muted" {...rise(0.45)}>
            {m.body}
          </motion.p>

          <motion.div className="mt-10 border-y border-line-strong py-6" {...rise(0.6)}>
            <p className="eyebrow text-muted">{m.reference}</p>
            <p className="mt-3 break-all font-mono text-3xl tracking-[0.18em] sm:text-5xl" dir="ltr" data-latin="mono">
              {booking.reference}
            </p>
          </motion.div>

          <motion.div className="mt-10 flex flex-wrap gap-3" {...rise(0.75)}>
            <ButtonLink href="/bookings" size="lg" arrow>
              {m.viewBookings}
            </ButtonLink>
            <ButtonLink href="/explore" size="lg" variant="outline">
              {m.keepExploring}
            </ButtonLink>
          </motion.div>
        </div>

        <motion.aside aria-label={m.summary} className="lg:col-span-4 lg:col-start-9" {...rise(0.7)}>
          <div className="border border-line-strong bg-elevated p-5 sm:p-8">
            <div className="mb-6 flex items-center justify-between gap-3">
              <p className="eyebrow text-muted">{m.summary}</p>
              <DemoBadge>{all.bookings.status.confirmed}</DemoBadge>
            </div>
            {item && <ItemSummary item={item} checkIn={booking.checkIn} checkOut={booking.checkOut} guests={booking.guests} rooms={booking.rooms} />}
            <p className="mt-6 border-t border-line pt-5 text-sm">
              <span className="eyebrow block text-muted">{all.checkout.confirm.guest}</span>
              <span className="mt-2 block" dir="auto">
                {booking.guest.firstName} {booking.guest.lastName}
              </span>
              <span className="meta block break-all text-muted" dir="ltr" data-latin="mono">
                {booking.guest.email}
              </span>
            </p>
            <PriceBreakdown estimate={booking.price} kind={booking.kind} title={item ? tx(item.detail ?? item.name) : undefined} className="mt-6 border-t border-line pt-6" />
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
