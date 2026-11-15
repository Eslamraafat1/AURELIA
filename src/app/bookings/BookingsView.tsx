"use client";

import { CalendarDays, ChevronDown, HardDrive, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useId, useMemo, useState, type ReactNode } from "react";
import { PriceBreakdown } from "@/components/checkout/PriceBreakdown";
import { resolveItem } from "@/components/checkout/shared";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/controls";
import { PageIntro } from "@/components/ui/Hero";
import { Modal } from "@/components/ui/Modal";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n, useMessages } from "@/i18n";
import { checkoutMessages } from "@/i18n/messages/checkout";
import { nightsBetween, todayISO } from "@/lib/dates";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import type { Booking } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useStore } from "@/store";
import { toast, useHydrated } from "@/store/ui";

type TicketState = "confirmed" | "completed" | "cancelled";

const lastDay = (booking: Booking) => booking.checkOut ?? booking.checkIn;

export function BookingsView() {
  const hydrated = useHydrated();
  const { c, tx } = useI18n();
  const m = useMessages(checkoutMessages).bookings;
  const bookings = useStore((s) => s.bookings);
  const cancelBooking = useStore((s) => s.cancelBooking);
  const [today] = useState(() => todayISO());
  const [cancelling, setCancelling] = useState<Booking | null>(null);

  const { upcoming, past } = useMemo(() => {
    const isUpcoming = (b: Booking) => b.status === "confirmed-demo" && lastDay(b) >= today;
    return {
      upcoming: bookings.filter(isUpcoming).sort((a, b) => a.checkIn.localeCompare(b.checkIn)),
      past: bookings.filter((b) => !isUpcoming(b)).sort((a, b) => b.checkIn.localeCompare(a.checkIn)),
    };
  }, [bookings, today]);

  const cancellingItem = cancelling ? resolveItem(cancelling) : null;
  const cancellingName = cancellingItem ? tx(cancellingItem.name) : (cancelling?.slug ?? "");

  const cta = (
    <div className="flex flex-wrap justify-center gap-3">
      <ButtonLink href="/stays" arrow>
        {m.browseStays}
      </ButtonLink>
      <ButtonLink href="/experiences" variant="outline">
        {m.browseExperiences}
      </ButtonLink>
    </div>
  );

  return (
    <>
      <PageIntro
        eyebrow={m.eyebrow}
        title={m.title}
        lead={m.lead}
        titleClassName="text-d2"
        aside={
          <p className="meta inline-flex items-center gap-2 border border-line-strong px-3 py-2 text-muted">
            <HardDrive aria-hidden className="size-4" strokeWidth={1.5} />
            {hydrated ? m.count(bookings.length) : `${c.labels.loading}…`}
          </p>
        }
      />

      <div className="container-x pb-24">
        {!hydrated ? (
          <div aria-busy="true">
            <p className="sr-only" role="status">
              {c.labels.loading}
            </p>
            <div aria-hidden className="grid gap-6 motion-safe:animate-pulse">
              <div className="h-56 bg-surface" />
              <div className="h-56 bg-surface" />
            </div>
          </div>
        ) : bookings.length === 0 ? (
          <EmptyState title={m.emptyTitle} body={m.emptyBody} action={cta} />
        ) : (
          <>
            <Group title={m.upcoming} count={m.count(upcoming.length)} index="N° 01">
              {upcoming.length ? (
                upcoming.map((booking) => <Ticket key={booking.reference} booking={booking} state="confirmed" onCancel={() => setCancelling(booking)} />)
              ) : (
                <EmptyState title={m.noneUpcoming} action={cta} className="py-12" />
              )}
            </Group>
            {past.length > 0 && (
              <Group title={m.past} count={m.count(past.length)} index="N° 02">
                {past.map((booking) => (
                  <Ticket key={booking.reference} booking={booking} state={booking.status === "cancelled-demo" ? "cancelled" : "completed"} />
                ))}
              </Group>
            )}
          </>
        )}
      </div>

      <Modal open={!!cancelling} onClose={() => setCancelling(null)} label={m.cancelTitle}>
        {cancelling && (
          <div className="p-6 pt-14 sm:p-10 sm:pt-14">
            <h2 className="display text-d4">{m.cancelTitle}</h2>
            <p className="mt-4 text-muted">
              {m.cancelBody(cancellingName, cancelling.reference)}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                data-autofocus
                onClick={() => {
                  cancelBooking(cancelling.reference);
                  toast(m.cancelled(cancelling.reference));
                  setCancelling(null);
                }}
              >
                {m.cancelConfirm}
              </Button>
              <Button variant="outline" onClick={() => setCancelling(null)}>
                {m.cancelKeep}
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

function Group({ title, count, index, children }: { title: string; count: string; index: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="border-t border-line py-10 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="meta text-accent-text">{index}</p>
          <h2 id={id} className="display mt-3 text-d4">
            {title}
          </h2>
        </div>
        <p className="meta text-muted">{count}</p>
      </div>
      <div className="grid gap-6">{children}</div>
    </section>
  );
}

function Ticket({ booking, state, onCancel }: { booking: Booking; state: TicketState; onCancel?: () => void }) {
  const { c, tx, money, date, dateRange } = useI18n();
  const m = useMessages(checkoutMessages).bookings;
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const item = resolveItem(booking);
  const nights = nightsBetween(booking.checkIn, booking.checkOut);
  const when = booking.checkOut && nights > 0 ? `${dateRange(booking.checkIn, booking.checkOut)} · ${c.count.nights(nights)}` : date(booking.checkIn, "long");
  const party = booking.kind === "stay" ? `${c.count.guests(booking.guests)} · ${c.count.rooms(Math.max(1, booking.rooms))}` : c.count.guests(booking.guests);
  const name = item ? tx(item.name) : booking.slug;
  const muted = state !== "confirmed";

  return (
    <Reveal as="article" className="grid border border-line-strong bg-elevated md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_minmax(0,14rem)]">
      <div className={cn("relative aspect-[16/9] md:aspect-auto md:min-h-56", muted && "opacity-70 grayscale")}>
        {item?.image ? <Picture image={item.image} sizes="(min-width: 768px) 240px, 100vw" className="absolute inset-0" /> : <div aria-hidden className="absolute inset-0 bg-forest" />}
        <span className="eyebrow absolute start-3 top-3 bg-ivory px-2.5 py-1.5 text-ink">{m.kind[booking.kind]}</span>
      </div>

      <div className="min-w-0 p-5 sm:p-7">
        {item?.destination && <p className="eyebrow text-muted">{tx(item.destination.name)}</p>}
        <h3 className={cn("mt-2 font-display text-3xl leading-tight [html[lang=ar]_&]:leading-normal", state === "cancelled" && "line-through decoration-1")}>
          {item ? (
            <Link href={item.href} className="link-line pb-0.5">
              {name}
            </Link>
          ) : (
            <span dir="ltr">{name}</span>
          )}
        </h3>
        {item?.detail && <p className="mt-1 text-sm text-muted">{tx(item.detail)}</p>}
        {!item && <p className="mt-2 text-sm text-muted">{m.unavailable}</p>}

        <ul className="mt-5 grid gap-2 text-sm">
          <li className="flex items-start gap-2.5">
            <CalendarDays aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" strokeWidth={1.5} />
            {when}
          </li>
          <li className="flex items-start gap-2.5">
            <Users aria-hidden className="mt-0.5 size-4 shrink-0 text-muted" strokeWidth={1.5} />
            <span>
              {party}
              <span className="meta block text-muted" dir="auto">
                {m.guest}: {booking.guest.firstName} {booking.guest.lastName}
              </span>
            </span>
          </li>
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-4">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
            className="label-caps inline-flex min-h-11 items-center gap-2 !text-[0.6875rem] hover:text-accent-text"
          >
            {m.priceDetails}
            <ChevronDown aria-hidden className={cn("size-4 transition-transform duration-300", open && "rotate-180")} strokeWidth={1.5} />
          </button>
          {onCancel && (
            <button type="button" onClick={onCancel} className="label-caps inline-flex min-h-11 items-center !text-[0.6875rem] text-accent-text hover:text-fg">
              {m.cancel}
            </button>
          )}
        </div>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={panelId}
              className="overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: DURATION.base, ease: EASE_EXPO }}
            >
              <PriceBreakdown estimate={booking.price} kind={booking.kind} title={item ? tx(item.detail ?? item.name) : undefined} className="max-w-md pt-4" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Stub */}
      <div className="flex flex-col justify-between gap-5 border-t border-dashed border-line-strong p-5 sm:p-7 md:border-s md:border-t-0">
        <div>
          <p className="eyebrow text-muted">{m.reference}</p>
          <p className="mt-2 font-mono text-xl tracking-[0.14em]" dir="ltr" data-latin="mono">
            {booking.reference}
          </p>
          <p className="meta mt-3 inline-flex items-center gap-2">
            <span aria-hidden className={cn("size-1.5 rounded-full", state === "confirmed" ? "bg-accent" : "bg-line-strong")} />
            {m.status[state]}
          </p>
          <p className="meta mt-1 text-muted">{m.booked(date(booking.createdAt.slice(0, 10), "medium"))}</p>
        </div>
        <div>
          <p className="eyebrow text-muted">{m.total}</p>
          <p className="mt-1 font-display text-3xl tabular-nums">{money(booking.price.total)}</p>
          <p className="meta text-muted">{m.totalNote}</p>
        </div>
      </div>
    </Reveal>
  );
}
