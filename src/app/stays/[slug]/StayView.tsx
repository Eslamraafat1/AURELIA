"use client";

import { ArrowLeft, BedDouble, MapPin, Maximize2, Star, Users } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { StayCard } from "@/components/cards";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { LocalMap } from "@/components/map/LocalMap";
import { BookingPanel, type BookingPanelProps } from "@/components/stays/BookingPanel";
import { StayGallery } from "@/components/stays/StayGallery";
import { AMENITY_ICON, stayImages, withLeadImage } from "@/components/stays/shared";
import { Button, ButtonLink } from "@/components/ui/Button";
import { RangeCalendar, demoUnavailable } from "@/components/ui/Calendar";
import { DemoBadge } from "@/components/ui/controls";
import { JsonLd } from "@/components/ui/Hero";
import { Modal } from "@/components/ui/Modal";
import { Picture } from "@/components/ui/Picture";
import { Reveal, SplitText } from "@/components/ui/Reveal";
import { getCountry, getDestination, getRoom, getStay, relatedStays, stayFromPrice } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { staysMessages } from "@/i18n/messages/stays";
import { nightsBetween } from "@/lib/dates";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { stayEstimate } from "@/lib/pricing";
import type { Accommodation } from "@/lib/types";
import { cn, formatCoords, pad2 } from "@/lib/utils";
import { useStore } from "@/store";
import { toast } from "@/store/ui";

export function StayView({ slug }: { slug: string }) {
  const stay = getStay(slug);
  if (!stay || !stay.rooms.length) return <NotFoundView />;
  return <StayDetail key={stay.slug} stay={stay} />;
}

function Block({ index, title, id, children, aside }: { index: string; title: string; id: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-12 sm:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="meta text-accent-text">{index}</p>
          <h2 id={id} tabIndex={-1} className="display mt-3 text-d4 outline-none">
            {title}
          </h2>
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

function StayDetail({ stay }: { stay: Accommodation }) {
  const { c, tx, money, num, dateRange, locale } = useI18n();
  const m = useMessages(staysMessages).detail;
  const router = useRouter();
  const reduceMotion = usePrefersReducedMotion();
  const setCheckoutIntent = useStore((s) => s.setCheckoutIntent);
  const queueStay = useStore((s) => s.queueStay);

  const [roomId, setRoomId] = useState(stay.rooms[0].id);
  const [checkIn, setCheckIn] = useState<string | null>(null);
  const [checkOut, setCheckOut] = useState<string | null>(null);
  const [guests, setGuests] = useState(Math.min(2, stay.maxGuests));
  const [rooms, setRooms] = useState(1);
  const [sheetOpen, setSheetOpen] = useState(false);

  const destination = getDestination(stay.destinationSlug);
  const country = destination ? getCountry(destination.countryCode) : undefined;
  const images = stayImages(stay);
  const room = getRoom(stay, roomId);
  const name = tx(stay.name);
  const related = relatedStays(stay.slug, 3);

  const nights = nightsBetween(checkIn, checkOut);
  const hasDates = !!checkIn && !!checkOut && nights > 0;
  const capacity = room.sleeps * rooms;
  const capacityError = guests > capacity ? m.booking.capacityError(room.sleeps, rooms, capacity) : null;
  const estimate = hasDates && checkIn && checkOut ? stayEstimate(stay, room.id, checkIn, checkOut, rooms) : null;
  const canReserve = hasDates && !capacityError;
  const rating = num(stay.rating, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  const onDates = (start: string | null, end: string | null) => {
    setCheckIn(start);
    setCheckOut(end);
  };

  const reserve = () => {
    if (!canReserve || !checkIn || !checkOut) return;
    setCheckoutIntent({ kind: "stay", slug: stay.slug, roomId: room.id, checkIn, checkOut, guests, rooms });
    router.push("/checkout");
  };

  const addToJourney = () => {
    queueStay(stay.slug);
    toast(m.booking.added(name), { tone: "success", action: { label: m.booking.openPlanner, href: "/plan" } });
  };

  const goToCalendar = () => {
    const heading = document.getElementById("stay-availability");
    heading?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    heading?.focus({ preventScroll: true });
  };

  const panel: Omit<BookingPanelProps, "calendar"> = {
    stay,
    room,
    onRoom: setRoomId,
    checkIn,
    checkOut,
    onDates,
    guests,
    rooms,
    onGuests: setGuests,
    onRooms: setRooms,
    estimate,
    nights,
    capacityError,
    canReserve,
    onReserve: reserve,
    onAddToJourney: addToJourney,
  };

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: stay.name[locale],
    description: `${stay.tagline[locale]}. ${stay.description[0]?.[locale] ?? ""}`.trim(),
    image: images.map((image) => image.src),
    url: `/stays/${stay.slug}`,
    address: { "@type": "PostalAddress", addressLocality: destination?.name[locale], addressCountry: destination?.countryCode },
    geo: { "@type": "GeoCoordinates", latitude: stay.coords.lat, longitude: stay.coords.lng },
    amenityFeature: stay.amenities.map((amenity) => ({ "@type": "LocationFeatureSpecification", name: c.amenity[amenity], value: true })),
    numberOfRooms: stay.rooms.length,
    disambiguatingDescription: c.brand.demoNotice,
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* ── Title ── */}
      <section className="container-x pt-[calc(var(--header-h)+1.5rem)] sm:pt-[calc(var(--header-h)+3rem)]">
        <Link href="/stays" className="label-caps group/back inline-flex min-h-11 items-center gap-2.5 !text-[0.6875rem] text-muted hover:text-fg">
          <ArrowLeft aria-hidden className="flip-rtl size-4 transition-transform duration-500 ease-expo group-hover/back:-translate-x-1" strokeWidth={1.5} />
          {m.back}
        </Link>
        <p className="eyebrow mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
          <span className="text-accent-text">{c.stayType[stay.type]}</span>
          {destination && (
            <>
              <span aria-hidden>·</span>
              <Link href={`/destinations/${destination.slug}`} className="link-line pb-0.5 hover:text-fg">
                {tx(destination.name)}
                {country ? `, ${tx(country.name)}` : ""}
              </Link>
            </>
          )}
        </p>
        <SplitText as="h1" text={name} immediate delay={0.15} className="display mt-5 max-w-[16ch] text-d2" />
        <div className="mt-6 grid gap-6 pb-8 md:grid-cols-12 md:items-end sm:pb-10">
          <p className="text-lead max-w-2xl text-muted md:col-span-8">{tx(stay.tagline)}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:col-span-4 md:justify-end">
            <p className="meta inline-flex items-center gap-2">
              <Star aria-hidden className="size-4 fill-gold text-gold" />
              <span className="sr-only">{c.labels.rating}: </span>
              <span className="text-base tabular-nums">{rating}</span>
              <span className="text-muted">{c.labels.rating}</span>
            </p>
            <DemoBadge />
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <StayGallery images={images} className="container-x" />

      {/* ── Body ── */}
      <div className="container-x mt-10 grid gap-x-10 sm:mt-14 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          {/* Overview */}
          <section aria-labelledby="stay-overview" className="pb-12 sm:pb-16">
            <p className="meta text-accent-text">N° 01</p>
            <h2 id="stay-overview" className="display mt-3 text-d4">
              {m.overview}
            </h2>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-6 sm:grid-cols-4">
              <div>
                <dt className="eyebrow text-muted">{m.facts.type}</dt>
                <dd className="mt-2 text-sm">{c.stayType[stay.type]}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">{m.facts.hosts}</dt>
                <dd className="mt-2 inline-flex items-center gap-2 text-sm">
                  <Users aria-hidden className="size-4 text-muted" strokeWidth={1.5} />
                  {m.facts.hostsValue(stay.maxGuests)}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">{m.facts.score}</dt>
                <dd className="mt-2 text-sm">
                  <span className="tabular-nums">{rating}</span> — {tx(stay.ratingLabel)}
                </dd>
              </div>
              <div>
                <dt className="eyebrow text-muted">{m.facts.from}</dt>
                <dd className="mt-2 text-sm">
                  <span className="tabular-nums">{money(stayFromPrice(stay))}</span> <span className="meta text-muted">{c.labels.perNight}</span>
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-4">
                <dt className="eyebrow text-muted">{m.facts.location}</dt>
                <dd className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                  <span className="inline-flex items-center gap-2">
                    <MapPin aria-hidden className="size-4 text-muted" strokeWidth={1.5} />
                    {tx(stay.locationLabel)}
                  </span>
                  <span className="meta text-muted" dir="ltr" data-latin="mono">
                    {formatCoords(stay.coords.lat, stay.coords.lng)}
                  </span>
                </dd>
              </div>
            </dl>
            <div className="mt-8 grid max-w-2xl gap-5">
              {stay.description.map((paragraph, i) => (
                <Reveal as="p" key={i} className={cn(i === 0 ? "text-lead" : "text-muted")}>
                  {tx(paragraph)}
                </Reveal>
              ))}
            </div>
            <p className="meta mt-8 max-w-2xl border-s-2 border-accent ps-4 text-muted">{m.ratingExplain}</p>
          </section>

          {/* Rooms */}
          <Block index="N° 02" title={m.rooms.heading} id="stay-rooms" aside={<p className="meta max-w-xs text-muted">{m.rooms.lead}</p>}>
            <fieldset>
              <legend className="sr-only">{m.rooms.legend}</legend>
              <div className="grid gap-3">
                {stay.rooms.map((option, i) => {
                  const selected = option.id === room.id;
                  return (
                    <label key={option.id} className="relative block cursor-pointer">
                      <input type="radio" name="stay-room" value={option.id} checked={selected} onChange={() => setRoomId(option.id)} className="peer sr-only" />
                      <span
                        className={cn(
                          "grid gap-5 border p-5 transition-colors duration-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent sm:grid-cols-[1fr_auto] sm:p-6",
                          selected ? "border-fg bg-elevated" : "border-line hover:border-line-strong",
                        )}
                      >
                        <span className="min-w-0">
                          <span className="meta flex items-center gap-3 text-muted">
                            <span>{pad2(i + 1)}</span>
                            <span
                              aria-hidden
                              className={cn("grid size-4 place-items-center rounded-full border", selected ? "border-fg" : "border-line-strong")}
                            >
                              <span className={cn("size-2 rounded-full bg-fg transition-transform duration-300", selected ? "scale-100" : "scale-0")} />
                            </span>
                            <span className={selected ? "text-fg" : undefined}>{selected ? m.rooms.selected : m.rooms.select}</span>
                          </span>
                          <span className="mt-3 block font-display text-2xl leading-tight [html[lang=ar]_&]:leading-normal">{tx(option.name)}</span>
                          <span className="mt-2 block max-w-xl text-sm text-muted">{tx(option.description)}</span>
                          <span className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                            <span className="inline-flex items-center gap-2">
                              <BedDouble aria-hidden className="size-4 text-muted" strokeWidth={1.5} />
                              <span className="sr-only">{m.rooms.beds}: </span>
                              {tx(option.beds)}
                            </span>
                            <span className="inline-flex items-center gap-2">
                              <Maximize2 aria-hidden className="size-4 text-muted" strokeWidth={1.5} />
                              <span className="sr-only">{m.rooms.size}: </span>
                              {c.labels.sqm(option.sizeSqm)}
                            </span>
                            <span className="inline-flex items-center gap-2">
                              <Users aria-hidden className="size-4 text-muted" strokeWidth={1.5} />
                              {c.labels.sleeps(option.sleeps)}
                            </span>
                          </span>
                        </span>
                        <span className="flex items-baseline gap-2 sm:flex-col sm:items-end sm:gap-1 sm:text-end">
                          <span className="font-display text-3xl tabular-nums">{money(option.pricePerNight)}</span>
                          <span className="meta text-muted">{m.rooms.unit}</span>
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </Block>

          {/* Amenities */}
          <Block index="N° 03" title={m.amenities.heading} id="stay-amenities">
            <ul className="grid grid-cols-2 border-s border-t border-line sm:grid-cols-3">
              {stay.amenities.map((amenity) => {
                const Icon = AMENITY_ICON[amenity];
                return (
                  <li key={amenity} className="flex min-h-28 flex-col justify-between gap-4 border-b border-e border-line p-4 sm:p-5">
                    <Icon aria-hidden className="size-6 text-accent-text" strokeWidth={1.25} />
                    <span className="text-sm">{c.amenity[amenity]}</span>
                  </li>
                );
              })}
            </ul>
          </Block>

          {/* Availability */}
          <Block
            index="N° 04"
            title={m.availability.heading}
            id="stay-availability"
            aside={
              (checkIn || checkOut) && (
                <Button variant="ghost" onClick={() => onDates(null, null)} className="min-h-11">
                  {m.availability.clear}
                </Button>
              )
            }
          >
            <p className="mb-8 flex items-start gap-3 border border-line-strong p-4 text-sm">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
              <span>
                {m.availability.caption} <span className="text-muted">{m.availability.legend}</span>
              </span>
            </p>
            <div className="pt-4">
              <RangeCalendar start={checkIn} end={checkOut} onChange={onDates} isUnavailable={(iso) => demoUnavailable(stay.slug, iso)} />
            </div>
            <p className="mt-6 border-t border-line pt-4 text-sm" role="status" aria-live="polite">
              {hasDates && checkIn && checkOut ? (
                <>
                  <span className="font-medium">{dateRange(checkIn, checkOut)}</span> <span className="meta text-muted">· {c.count.nights(nights)}</span>
                </>
              ) : checkIn ? (
                m.availability.pickCheckout
              ) : (
                <span className="text-muted">{m.availability.prompt}</span>
              )}
            </p>
          </Block>

          {/* Map */}
          <Block index="N° 05" title={m.map.heading} id="stay-map" aside={<p className="meta text-muted">{tx(stay.locationLabel)}</p>}>
            <div className="aspect-[4/3] sm:aspect-[16/9]">
              <LocalMap points={[{ id: stay.slug, name, coords: stay.coords }]} center={stay.coords} zoom={12} activeId={stay.slug} label={m.map.label(name)} />
            </div>
            <p className="meta mt-3 text-muted">
              {m.map.note} {c.map.tilesNote}
            </p>
          </Block>
        </div>

        {/* Desktop booking card */}
        <aside aria-label={m.booking.title} className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="no-scrollbar sticky top-[calc(var(--header-h)+1.5rem)] max-h-[calc(100dvh-var(--header-h)-3rem)] overflow-y-auto border border-line-strong bg-elevated p-6 xl:p-8">
            <p className="eyebrow mb-5 text-muted">{m.booking.title}</p>
            <BookingPanel {...panel} calendar="link" onChooseDates={goToCalendar} />
          </div>
        </aside>
      </div>

      {/* ── Destination ── */}
      {destination && (
        <section className="relative mt-8 overflow-hidden bg-forest text-ivory sm:mt-12">
          <div className="container-x grid gap-8 py-14 sm:py-20 md:grid-cols-12 md:items-center">
            <div className="md:col-span-6">
              <p className="eyebrow text-ivory/70">{m.destination.eyebrow}</p>
              <h2 className="display mt-4 text-d3">{tx(destination.name)}</h2>
              <p className="mt-5 max-w-md text-ivory/80">{tx(destination.summary)}</p>
              <ButtonLink href={`/destinations/${destination.slug}`} variant="light" arrow className="mt-8">
                {m.destination.cta(tx(destination.name))}
              </ButtonLink>
            </div>
            <div className="relative aspect-[4/3] md:col-span-5 md:col-start-8 md:aspect-[4/5]">
              <Picture image={destination.cover} sizes="(min-width: 768px) 40vw, 100vw" className="absolute inset-0 bg-forest-2" />
            </div>
          </div>
        </section>
      )}

      {/* ── Related ── */}
      {related.length > 0 && (
        <section aria-labelledby="stay-related" className="container-x section-y">
          <p className="eyebrow text-muted">{m.related.eyebrow}</p>
          <h2 id="stay-related" className="display mt-4 text-d3">
            {m.related.title}
          </h2>
          <ul className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[clamp(1.25rem,4vw,4rem)] px-[clamp(1.25rem,4vw,4rem)] md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
            {related.map((item, i) => {
              const card = withLeadImage(item);
              if (!card) return null;
              return (
                <li key={item.slug} className={cn("w-[78vw] max-w-sm shrink-0 snap-start md:w-auto md:max-w-none", i === 1 && "md:mt-16")}>
                  <StayCard stay={card} aspect={i === 1 ? "aspect-[4/5]" : "aspect-[4/3]"} sizes="(min-width: 768px) 33vw, 78vw" />
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* ── Mobile booking bar + sheet ── */}
      <div aria-hidden className="h-20 lg:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line-strong bg-elevated/95 backdrop-blur lg:hidden">
        <div className="container-x flex items-center justify-between gap-4 py-3">
          <p className="min-w-0">
            {estimate ? (
              <>
                <span className="block font-display text-2xl leading-tight tabular-nums">{money(estimate.total)}</span>
                <span className="meta block truncate text-muted">
                  {c.count.nights(nights)} · {m.booking.barTotal}
                </span>
              </>
            ) : (
              <>
                <span className="block leading-tight">
                  <span className="meta me-1.5 text-muted">{m.booking.barFrom}</span>
                  <span className="font-display text-2xl tabular-nums">{money(room.pricePerNight)}</span>
                </span>
                <span className="meta block truncate text-muted">{m.booking.unitNote}</span>
              </>
            )}
          </p>
          {canReserve ? (
            <div className="flex shrink-0 items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setSheetOpen(true)}>
                {c.actions.edit}
              </Button>
              <Button size="sm" onClick={reserve}>
                {m.booking.reserve}
              </Button>
            </div>
          ) : (
            <Button onClick={() => setSheetOpen(true)}>{m.booking.barOpen}</Button>
          )}
        </div>
      </div>
      <Modal open={sheetOpen} onClose={() => setSheetOpen(false)} label={m.booking.sheetTitle} placement="sheet">
        <div className="px-5 pb-8 pt-16 sm:px-8">
          <p className="eyebrow text-muted">{name}</p>
          <p className="display mb-6 mt-2 text-d4">{m.booking.sheetTitle}</p>
          <BookingPanel {...panel} calendar="inline" />
        </div>
      </Modal>
    </>
  );
}
