"use client";

import { ChevronDown, ShieldOff } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Confirmation } from "@/components/checkout/Confirmation";
import { EMPTY_GUEST, GuestForm } from "@/components/checkout/GuestForm";
import { ItemSummary } from "@/components/checkout/ItemSummary";
import { PriceBreakdown } from "@/components/checkout/PriceBreakdown";
import { CheckoutProgress } from "@/components/checkout/Progress";
import { resolveItem, type BookedItem } from "@/components/checkout/shared";
import { Button, ButtonLink } from "@/components/ui/Button";
import { DateRangeField, demoUnavailable } from "@/components/ui/Calendar";
import { DemoBadge, Select, Stepper } from "@/components/ui/controls";
import { useI18n, useMessages } from "@/i18n";
import { checkoutMessages } from "@/i18n/messages/checkout";
import { nightsBetween, todayISO } from "@/lib/dates";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import { estimateForIntent } from "@/lib/pricing";
import type { Booking, CheckoutIntent, GuestDetails } from "@/lib/types";
import { bookingReference } from "@/lib/utils";
import { useStore } from "@/store";
import { useHydrated } from "@/store/ui";

const shell = "container-x pb-24 pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+4rem)]";

export function CheckoutView() {
  const hydrated = useHydrated();
  const intent = useStore((s) => s.checkoutIntent);
  // The store clears the intent when a booking is added, so the confirmation is held here.
  const [confirmed, setConfirmed] = useState<Booking | null>(null);

  if (!hydrated) return <CheckoutSkeleton />;
  if (confirmed) return <Confirmation booking={confirmed} />;
  const item = intent ? resolveItem(intent) : null;
  if (!intent || !item) return <CheckoutEmpty />;
  return <CheckoutFlow intent={intent} item={item} onConfirmed={setConfirmed} />;
}

function CheckoutSkeleton() {
  const { c } = useI18n();
  return (
    <section className={shell} aria-busy="true">
      <p className="sr-only" role="status">
        {c.labels.loading}
      </p>
      <div aria-hidden className="motion-safe:animate-pulse">
        <div className="h-3 w-40 bg-surface" />
        <div className="mt-6 h-16 w-full max-w-xl bg-surface" />
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="h-96 bg-surface lg:col-span-7" />
          <div className="h-72 bg-surface lg:col-span-4 lg:col-start-9" />
        </div>
      </div>
    </section>
  );
}

function CheckoutEmpty() {
  const m = useMessages(checkoutMessages).checkout.empty;
  return (
    <section className={`${shell} flex min-h-[80dvh] flex-col justify-center`}>
      <p className="eyebrow flex items-center gap-4 text-muted">
        <span aria-hidden className="h-px w-10 bg-accent" />
        {m.eyebrow}
      </p>
      <h1 className="display mt-6 max-w-[14ch] text-d2">{m.title}</h1>
      <p className="text-lead mt-6 max-w-xl text-muted">{m.body}</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <ButtonLink href="/stays" size="lg" arrow>
          {m.stays}
        </ButtonLink>
        <ButtonLink href="/experiences" size="lg" variant="outline">
          {m.experiences}
        </ButtonLink>
      </div>
    </section>
  );
}

function Panel({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="border-t border-line py-6">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="eyebrow text-muted">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

function CheckoutFlow({ intent, item, onConfirmed }: { intent: CheckoutIntent; item: BookedItem; onConfirmed: (booking: Booking) => void }) {
  const { c, tx, money, rtl } = useI18n();
  const all = useMessages(checkoutMessages);
  const m = all.checkout;
  const setCheckoutIntent = useStore((s) => s.setCheckoutIntent);
  const addBooking = useStore((s) => s.addBooking);

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [guest, setGuest] = useState<GuestDetails>(EMPTY_GUEST);
  const [ack, setAck] = useState(false);
  const [ackError, setAckError] = useState(false);
  const [today] = useState(() => todayISO());
  const ackId = useId();
  const dateId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  // Move focus to the step heading whenever the step changes (not on first paint).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    headingRef.current?.focus({ preventScroll: true });
    headingRef.current?.scrollIntoView({ block: "center" });
  }, [step]);

  const go = (next: number) => {
    setDirection(next > step ? 1 : -1);
    setStep(next);
  };
  const update = (change: Partial<CheckoutIntent>) => setCheckoutIntent({ ...intent, ...change });

  /* Derived state and validation of the selection */
  const estimate = estimateForIntent(intent);
  const nights = nightsBetween(intent.checkIn, intent.checkOut);
  let reviewError: string | null = null;
  if (item.kind === "stay" && item.stay && item.room) {
    const capacity = Math.min(item.room.sleeps * Math.max(1, intent.rooms), item.stay.maxGuests);
    if (!intent.checkOut || nights < 1) reviewError = m.review.missingDates;
    else if (intent.guests > capacity) reviewError = m.review.capacityError(capacity);
  } else if (item.experience) {
    if (!intent.checkIn || intent.checkIn < today) reviewError = m.review.pastDate;
    else if (intent.guests > item.experience.groupSizeMax) reviewError = m.review.groupError(item.experience.groupSizeMax);
  }
  const reviewValid = !reviewError && !!estimate;
  const lineTitle = tx(item.detail ?? item.name);

  const confirm = () => {
    if (!ack) {
      setAckError(true);
      document.getElementById(ackId)?.focus();
      return;
    }
    if (!estimate || !reviewValid) return;
    const taken = new Set(useStore.getState().bookings.map((b) => b.reference));
    let reference = bookingReference();
    while (taken.has(reference)) reference = bookingReference();
    const booking: Booking = {
      reference,
      kind: intent.kind,
      slug: intent.slug,
      roomId: item.room?.id,
      checkIn: intent.checkIn,
      checkOut: intent.kind === "stay" ? intent.checkOut : undefined,
      guests: intent.guests,
      rooms: intent.rooms,
      guest,
      price: estimate,
      createdAt: new Date().toISOString(),
      status: "confirmed-demo",
    };
    addBooking(booking);
    onConfirmed(booking);
    window.scrollTo({ top: 0 });
  };

  const headings = [m.review.heading, m.details.heading, m.confirm.heading];
  const summary = <ItemSummary item={item} checkIn={intent.checkIn} checkOut={intent.checkOut} guests={intent.guests} rooms={intent.rooms} />;
  const breakdown = estimate ? <PriceBreakdown estimate={estimate} kind={intent.kind} title={lineTitle} /> : <p className="meta text-muted">{reviewError ?? c.labels.demoPrices}</p>;
  const editButton = (target: number) => (
    <button type="button" onClick={() => go(target)} className="label-caps link-line min-h-11 pb-1 !text-[0.6875rem]">
      {m.confirm.edit}
    </button>
  );

  return (
    <section className={shell}>
      <header className="grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="eyebrow flex items-center gap-4 text-muted">
            <span aria-hidden className="h-px w-10 bg-accent" />
            {m.eyebrow}
          </p>
          <h1 className="display mt-5 text-d3">{m.title}</h1>
        </div>
        <p className="flex items-start gap-3 border border-line-strong p-4 text-sm md:col-span-5">
          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
          {m.demoBanner}
        </p>
      </header>

      <CheckoutProgress current={step} className="mt-10 sm:mt-14" />

      <div className="mt-10 grid gap-x-10 gap-y-8 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          {/* Small screens: the running total stays one tap away on later steps. */}
          {step > 0 && (
            <details className="group mb-8 border border-line-strong bg-elevated lg:hidden">
              <summary className="flex min-h-14 list-none items-center justify-between gap-4 px-4 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0">
                  <span className="eyebrow block text-muted">{m.summary.total}</span>
                  <span className="meta block truncate text-muted">{m.summary.show}</span>
                </span>
                <span className="flex shrink-0 items-center gap-3">
                  <span className="font-display text-2xl tabular-nums">{estimate ? money(estimate.total) : "—"}</span>
                  <ChevronDown aria-hidden className="size-4 transition-transform duration-300 group-open:rotate-180" strokeWidth={1.5} />
                </span>
              </summary>
              <div className="grid gap-6 border-t border-line p-4">
                {summary}
                {breakdown}
              </div>
            </details>
          )}

          <h2 ref={headingRef} tabIndex={-1} className="display text-d4 outline-none">
            <span className="meta me-3 align-middle text-accent-text">N° 0{step + 1}</span>
            {headings[step]}
          </h2>

          <motion.div
            key={step}
            className="mt-8"
            initial={{ opacity: 0, x: 32 * direction * (rtl ? -1 : 1) }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: DURATION.base, ease: EASE_EXPO }}
          >
            {step === 0 && (
              <>
                <ItemSummary item={item} checkIn={intent.checkIn} checkOut={intent.checkOut} guests={intent.guests} rooms={intent.rooms} size="lg" />
                <p className="mt-4">
                  <Link href={item.href} className="label-caps link-line pb-1 !text-[0.6875rem]">
                    {m.review.viewItem}
                  </Link>
                </p>

                <fieldset className="mt-8 border-t border-line pt-6">
                  <legend className="eyebrow float-start mb-6 w-full text-muted">{m.review.edit}</legend>
                  <div className="clear-both grid gap-6">
                    {item.kind === "stay" && item.stay && item.room ? (
                      <>
                        <Select label={m.review.room} value={item.room.id} onChange={(event) => update({ roomId: event.target.value })}>
                          {item.stay.rooms.map((room) => (
                            <option key={room.id} value={room.id}>
                              {tx(room.name)} — {c.labels.sleeps(room.sleeps)} — {money(room.pricePerNight)} {all.price.stayUnit}
                            </option>
                          ))}
                        </Select>
                        <div>
                          <p className="eyebrow mb-2 text-muted">{m.review.dates}</p>
                          <DateRangeField
                            startLabel={c.labels.checkIn}
                            endLabel={c.labels.checkOut}
                            start={intent.checkIn}
                            end={intent.checkOut ?? null}
                            isUnavailable={(iso) => demoUnavailable(intent.slug, iso)}
                            onChange={(start, end) => {
                              if (start) update({ checkIn: start, checkOut: end ?? undefined });
                            }}
                          />
                          <p className="meta mt-2 text-muted">{m.review.calendarNote}</p>
                        </div>
                        <Stepper label={m.review.guests} hint={c.labels.upTo(item.stay.maxGuests)} value={intent.guests} min={1} max={item.stay.maxGuests} onChange={(guests) => update({ guests })} />
                        <Stepper
                          label={m.review.rooms}
                          hint={c.labels.sleeps(item.room.sleeps * Math.max(1, intent.rooms))}
                          value={Math.max(1, intent.rooms)}
                          min={1}
                          max={Math.max(1, Math.min(6, item.stay.maxGuests))}
                          onChange={(rooms) => update({ rooms })}
                        />
                      </>
                    ) : item.experience ? (
                      <>
                        <div>
                          <label htmlFor={dateId} className="eyebrow mb-2 block text-muted">
                            {m.review.date}
                          </label>
                          <input
                            id={dateId}
                            type="date"
                            className="field h-12 py-0"
                            min={today}
                            value={intent.checkIn}
                            aria-invalid={intent.checkIn < today}
                            onChange={(event) => {
                              if (event.target.value) update({ checkIn: event.target.value });
                            }}
                          />
                        </div>
                        <Stepper
                          label={m.review.guests}
                          hint={c.labels.upTo(item.experience.groupSizeMax)}
                          value={intent.guests}
                          min={1}
                          max={item.experience.groupSizeMax}
                          onChange={(guests) => update({ guests })}
                        />
                      </>
                    ) : null}
                  </div>
                </fieldset>

                {reviewError && (
                  <p role="alert" className="mt-6 border-s-2 border-accent ps-3 text-sm text-accent-text">
                    {reviewError}
                  </p>
                )}

                <div className="mt-8 border-t border-line pt-6 lg:hidden" aria-live="polite">
                  <p className="eyebrow mb-4 text-muted">{all.price.heading}</p>
                  {breakdown}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                  <Button variant="ghost" onClick={() => setCheckoutIntent(null)} className="min-h-11">
                    {m.review.remove}
                  </Button>
                  <Button size="lg" arrow disabled={!reviewValid} onClick={() => go(1)}>
                    {c.actions.continue}
                  </Button>
                </div>
              </>
            )}

            {step === 1 && (
              <GuestForm
                defaultValues={guest}
                onBack={() => go(0)}
                onSubmit={(values) => {
                  setGuest(values);
                  go(2);
                }}
              />
            )}

            {step === 2 && (
              <>
                <Panel title={m.confirm.selection} action={editButton(0)}>
                  {summary}
                </Panel>

                <Panel title={m.confirm.guest} action={editButton(1)}>
                  <dl className="grid gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="meta text-muted">
                        {m.details.firstName} · {m.details.lastName}
                      </dt>
                      <dd className="mt-1" dir="auto">
                        {guest.firstName} {guest.lastName}
                      </dd>
                    </div>
                    <div>
                      <dt className="meta text-muted">{m.details.email}</dt>
                      <dd className="mt-1 break-all" dir="ltr" data-latin="mono">
                        {guest.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="meta text-muted">{m.details.phone}</dt>
                      <dd className="mt-1" dir="ltr" data-latin="mono">
                        {guest.phone}
                      </dd>
                    </div>
                    <div>
                      <dt className="meta text-muted">{m.confirm.requests}</dt>
                      <dd className="mt-1 whitespace-pre-line" dir="auto">
                        {guest.notes || m.confirm.none}
                      </dd>
                    </div>
                  </dl>
                </Panel>

                <div className="border-t border-line py-6 lg:hidden">
                  <p className="eyebrow mb-4 text-muted">{all.price.heading}</p>
                  {breakdown}
                </div>

                <Panel title={m.confirm.paymentTitle} action={<DemoBadge>{m.confirm.paymentBadge}</DemoBadge>}>
                  <p className="flex items-start gap-4 bg-surface/60 p-5 text-sm">
                    <ShieldOff aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-text" strokeWidth={1.5} />
                    {m.confirm.paymentBody}
                  </p>
                </Panel>

                <div className="border-t border-line pt-6">
                  <label htmlFor={ackId} className="flex cursor-pointer items-start gap-4">
                    <input
                      id={ackId}
                      type="checkbox"
                      required
                      checked={ack}
                      aria-invalid={ackError && !ack}
                      aria-describedby={ackError && !ack ? `${ackId}-error` : undefined}
                      onChange={(event) => {
                        setAck(event.target.checked);
                        if (event.target.checked) setAckError(false);
                      }}
                      className="mt-0.5 size-6 shrink-0 cursor-pointer accent-[var(--primary)]"
                    />
                    <span>{m.confirm.ack}</span>
                  </label>
                  {ackError && !ack && (
                    <p id={`${ackId}-error`} role="alert" className="mt-3 border-s-2 border-accent ps-3 text-sm text-accent-text">
                      {m.confirm.ackError}
                    </p>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                  <Button variant="ghost" onClick={() => go(1)} className="min-h-11">
                    {c.actions.back}
                  </Button>
                  <Button size="lg" arrow onClick={confirm} disabled={!reviewValid}>
                    {m.confirm.submit}
                  </Button>
                </div>
              </>
            )}
          </motion.div>
        </div>

        <aside aria-label={m.summary.title} className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="sticky top-[calc(var(--header-h)+1.5rem)] border border-line-strong bg-elevated p-6 xl:p-8">
            <p className="eyebrow mb-5 text-muted">{m.summary.title}</p>
            {summary}
            <div className="mt-6 border-t border-line pt-6" aria-live="polite">
              {breakdown}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
