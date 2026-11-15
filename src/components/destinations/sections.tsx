"use client";

/**
 * Shared building blocks for the destination story. Each block owns its content and behaviour and
 * exposes a few layout variants; the four theme compositions (Coastal / Cultural / Wild / Desert)
 * decide order, grid, colour bands and typography around them. Blocks use semantic tokens only, so
 * they also work inside a `data-theme="dark"` band.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { DestinationCard, DestinationPoster, ExperienceCard, StayCard } from "@/components/cards";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { DemoBadge, FavoriteButton } from "@/components/ui/controls";
import { CoverHero } from "@/components/ui/Hero";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { destinationNumber, experiencesForDestination, getCountry, relatedDestinations, staysForDestination } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { destinationsMessages } from "@/i18n/messages/destinations";
import type { Destination } from "@/lib/types";
import { cn, formatCoords, pad2 } from "@/lib/utils";

/* ───────────────────────── Cover ───────────────────────── */

export function StoryCover({ destination, titleClassName }: { destination: Destination; titleClassName?: string }) {
  const { c, tx } = useI18n();
  const m = useMessages(destinationsMessages).detail;
  const name = tx(destination.name);
  return (
    <CoverHero
      image={destination.cover}
      title={name}
      subtitle={tx(destination.tagline)}
      titleClassName={titleClassName}
      eyebrow={
        <>
          <span>N° {pad2(destinationNumber(destination.slug))}</span>
          <span aria-hidden className="h-px w-8 bg-ivory/50" />
          <span>{m.themeLabel[destination.theme]}</span>
        </>
      }
      meta={
        <>
          <span>
            {tx(getCountry(destination.countryCode).name)} · {tx(destination.region)}
          </span>
          <span dir="ltr" data-latin="mono">
            {formatCoords(destination.coords.lat, destination.coords.lng)}
          </span>
        </>
      }
    >
      <FavoriteButton kind="destination" slug={destination.slug} name={name} />
      <ButtonLink href={`/plan?destination=${destination.slug}`} variant="light" arrow>
        {c.actions.planTrip}
      </ButtonLink>
    </CoverHero>
  );
}

/* ───────────────────────── Section title ───────────────────────── */

export function SectionTitle({
  eyebrow,
  title,
  index,
  accent = "text-accent-text",
  size = "text-d3",
  className,
  children,
}: {
  eyebrow: string;
  title: string;
  index?: string;
  accent?: string;
  size?: string;
  className?: string;
  /** Optional lead paragraph or aside under the title. */
  children?: ReactNode;
}) {
  return (
    <div className={className}>
      <p className="eyebrow flex items-center gap-4 text-muted">
        {index && <span className={accent}>{index}</span>}
        <span aria-hidden className="h-px w-10 bg-line-strong" />
        {eyebrow}
      </p>
      <h2 className={cn("display mt-4", size)}>{title}</h2>
      {children}
    </div>
  );
}

/* ───────────────────────── Location facts ───────────────────────── */

export function Facts({
  destination,
  variant,
  accent = "text-accent-text",
  className,
}: {
  destination: Destination;
  /** strip = horizon line of columns · table = strict rows · stats = oversized values · ledger = boxed rows */
  variant: "strip" | "table" | "stats" | "ledger";
  accent?: string;
  className?: string;
}) {
  const { c, tx, money } = useI18n();
  const m = useMessages(destinationsMessages).detail;
  const items: { label: string; value: string; latin?: boolean; note?: string }[] = [
    { label: c.labels.country, value: tx(getCountry(destination.countryCode).name) },
    { label: c.labels.region, value: tx(destination.region) },
    { label: c.labels.coordinates, value: formatCoords(destination.coords.lat, destination.coords.lng), latin: true },
    { label: c.labels.language, value: tx(destination.language) },
    { label: c.labels.timezone, value: destination.timezone.replace(/_/g, " "), latin: true },
    { label: m.idealLength, value: c.count.nights(destination.idealNights) },
    { label: m.dailyCost, value: `${money(destination.priceFrom)} – ${money(destination.priceTo)}`, note: `${c.labels.perPersonPerDay} · ${c.labels.demo}` },
  ];

  const value = (item: (typeof items)[number], cls: string) => (
    <dd className={cls}>
      <span dir={item.latin ? "ltr" : undefined} data-latin={item.latin ? "mono" : undefined} className={cn(item.latin && "inline-block")}>
        {item.value}
      </span>
      {item.note && <span className="meta mt-1 block text-muted">{item.note}</span>}
    </dd>
  );

  if (variant === "strip") {
    return (
      <dl className={cn("grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line-strong pt-6 md:grid-cols-4 xl:grid-cols-7", className)}>
        {items.map((item) => (
          <div key={item.label} className="min-w-0">
            <dt className={cn("eyebrow", accent)}>{item.label}</dt>
            {value(item, "mt-2 break-words text-[0.95rem]")}
          </div>
        ))}
      </dl>
    );
  }

  if (variant === "stats") {
    return (
      <dl className={cn("grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-3", className)}>
        {items.slice(2).map((item) => (
          <div key={item.label} className="min-w-0 border-t border-line-strong pt-4">
            <dt className={cn("eyebrow", accent)}>{item.label}</dt>
            {value(item, cn("mt-3 break-words", item.latin ? "font-mono text-base sm:text-lg" : "font-display text-3xl leading-tight [html[lang=ar]_&]:leading-normal sm:text-4xl"))}
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className={cn(variant === "ledger" ? "border border-line-strong bg-bg/60 px-5" : "border-t border-line-strong", className)}>
      {items.map((item, i) => (
        <div
          key={item.label}
          className={cn("grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-baseline gap-4 py-3.5", variant === "ledger" ? i > 0 && "border-t border-dashed border-line-strong" : "border-b border-line")}
        >
          <dt className={cn("eyebrow", variant === "ledger" ? accent : "text-muted")}>{item.label}</dt>
          {value(item, "min-w-0 break-words text-[0.95rem]")}
        </div>
      ))}
    </dl>
  );
}

/* ───────────────────────── Things to experience ───────────────────────── */

export function ThingsToDo({
  destination,
  variant,
  accent = "text-accent-text",
  className,
}: {
  destination: Destination;
  /** rows = wide hairline rows · numbered = quiet vertical list · giant = oversized numerals · cards = boxed pairs */
  variant: "rows" | "numbered" | "giant" | "cards";
  accent?: string;
  className?: string;
}) {
  const { tx } = useI18n();
  const items = destination.thingsToDo;

  if (variant === "rows") {
    return (
      <ol className={cn("border-b border-line", className)}>
        {items.map((item, i) => (
          <Reveal as="li" key={i} delay={i * 0.05} className="grid gap-x-8 gap-y-2 border-t border-line py-6 md:grid-cols-12 md:py-8">
            <span className={cn("meta md:col-span-1", accent)}>{pad2(i + 1)}</span>
            <h3 className="display text-d4 md:col-span-5">{tx(item.title)}</h3>
            <p className="text-muted md:col-span-5 md:col-start-8">{tx(item.body)}</p>
          </Reveal>
        ))}
      </ol>
    );
  }

  if (variant === "numbered") {
    return (
      <ol className={cn("grid gap-y-10", className)}>
        {items.map((item, i) => (
          <Reveal as="li" key={i} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-t border-line pt-5">
            <span className={cn("font-display text-2xl", accent)}>{pad2(i + 1)}</span>
            <div>
              <h3 className="font-display text-2xl leading-tight [html[lang=ar]_&]:leading-normal sm:text-[1.75rem]">{tx(item.title)}</h3>
              <p className="mt-3 max-w-prose text-muted">{tx(item.body)}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    );
  }

  if (variant === "giant") {
    return (
      <ol className={cn("grid gap-x-10 gap-y-14 md:grid-cols-2 md:gap-y-24", className)}>
        {items.map((item, i) => (
          <Reveal as="li" key={i} delay={(i % 2) * 0.1} className={cn("relative", i % 2 === 1 && "md:mt-28", i === items.length - 1 && items.length % 2 === 1 && "md:col-start-2")}>
            <span aria-hidden className={cn("display block text-[clamp(4.5rem,11vw,10rem)] opacity-90", accent)}>
              {pad2(i + 1)}
            </span>
            <h3 className="display mt-2 text-d3">{tx(item.title)}</h3>
            <p className="mt-4 max-w-md text-muted">{tx(item.body)}</p>
          </Reveal>
        ))}
      </ol>
    );
  }

  return (
    <ol className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {items.map((item, i) => (
        <Reveal as="li" key={i} delay={(i % 2) * 0.08} className={cn("border border-line-strong bg-bg/55 p-6 sm:p-7", i === 0 && "sm:col-span-2 sm:max-w-[70%]")}>
          <p className={cn("eyebrow flex items-center gap-3", accent)}>
            <span aria-hidden className="size-1.5 rounded-full bg-current" />
            N° {pad2(i + 1)}
          </p>
          <h3 className="mt-4 font-display text-2xl leading-tight [html[lang=ar]_&]:leading-normal sm:text-3xl">{tx(item.title)}</h3>
          <p className="mt-3 text-muted">{tx(item.body)}</p>
        </Reveal>
      ))}
    </ol>
  );
}

/* ───────────────────────── Stays & experiences ───────────────────────── */

function QuietNote({ title, body, href, link, className }: { title: string; body: string; href: string; link: string; className?: string }) {
  return (
    <div className={cn("grid gap-6 border-y border-line-strong py-8 md:grid-cols-12 md:items-center", className)}>
      <p className="display text-d4 md:col-span-5">{title}</p>
      <p className="text-muted md:col-span-4">{body}</p>
      <div className="md:col-span-3 md:justify-self-end">
        <TextLink href={href}>{link}</TextLink>
      </div>
    </div>
  );
}

export function StaysBlock({ destination, aspect = "aspect-[4/3]", className }: { destination: Destination; aspect?: string; className?: string }) {
  const m = useMessages(destinationsMessages).detail;
  const stays = staysForDestination(destination.slug);
  if (!stays.length) return <QuietNote className={className} title={m.staysNoneTitle} body={m.staysNoneBody} href="/stays" link={m.staysNoneLink} />;
  return (
    <div className={className}>
      <div className={cn("grid gap-x-8 gap-y-12", stays.length === 1 ? "md:grid-cols-12" : "sm:grid-cols-2", stays.length > 2 && "lg:grid-cols-3")}>
        {stays.map((stay, i) => (
          <Reveal key={stay.slug} delay={i * 0.08} className={cn(stays.length === 1 && "md:col-span-8", stays.length > 1 && i % 2 === 1 && "sm:mt-16")}>
            <StayCard stay={stay} aspect={stays.length === 1 ? "aspect-[4/3] md:aspect-[16/9]" : aspect} sizes={stays.length === 1 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 640px) 50vw, 100vw"} />
          </Reveal>
        ))}
        {stays.length === 1 && (
          <div className="md:col-span-4 md:self-end">
            <p className="text-sm text-muted">{m.staysLead}</p>
            <DemoBadge className="mt-4" />
          </div>
        )}
      </div>
      {stays.length > 1 && (
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <p className="max-w-md text-sm text-muted">{m.staysLead}</p>
          <DemoBadge />
        </div>
      )}
    </div>
  );
}

export function ExperiencesBlock({ destination, aspect = "aspect-[4/5]", className }: { destination: Destination; aspect?: string; className?: string }) {
  const m = useMessages(destinationsMessages).detail;
  const list = experiencesForDestination(destination.slug);
  if (!list.length) return <QuietNote className={className} title={m.experiencesNoneTitle} body={m.experiencesNoneBody} href="/experiences" link={m.experiencesNoneLink} />;
  return (
    <div className={cn("grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {list.map((experience, i) => (
        <Reveal key={experience.slug} delay={i * 0.08} className={cn(i % 2 === 1 && "sm:mt-20")}>
          <ExperienceCard experience={experience} aspect={aspect} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
        </Reveal>
      ))}
    </div>
  );
}

/* ───────────────────────── Related destinations ───────────────────────── */

export function RelatedBlock({ destination, variant, className }: { destination: Destination; variant: "cards" | "posters" | "list"; className?: string }) {
  const { tx, c } = useI18n();
  const related = relatedDestinations(destination.slug, 3);
  if (!related.length) return null;

  if (variant === "posters") {
    return (
      <div className={cn("grid gap-4 md:grid-cols-12", className)}>
        {related.map((d, i) => (
          <Reveal key={d.slug} delay={i * 0.08} className={cn(i === 0 ? "md:col-span-6" : "md:col-span-3")}>
            <DestinationPoster destination={d} className={cn("aspect-[4/5]", i === 0 ? "md:aspect-auto md:h-full md:min-h-[32rem]" : "md:aspect-[3/5]")} titleClassName={i === 0 ? "text-d3" : "text-d4"} sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"} />
          </Reveal>
        ))}
      </div>
    );
  }

  if (variant === "list") {
    return (
      <ul className={cn("border-b border-line", className)}>
        {related.map((d) => (
          <li key={d.slug} className="group relative grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-5 border-t border-line py-5 sm:grid-cols-[7rem_minmax(0,1fr)_auto]">
            <div className="relative aspect-square overflow-hidden">
              <Picture image={d.cover} decorative sizes="7rem" className="absolute inset-0" imgClassName="transition-transform duration-[1.6s] ease-expo group-hover:scale-110" />
            </div>
            <div className="min-w-0">
              <p className="eyebrow text-muted">
                N° {pad2(destinationNumber(d.slug))} · {tx(getCountry(d.countryCode).name)}
              </p>
              <h3 className="display mt-2 text-d4">
                <Link href={`/destinations/${d.slug}`} className="transition-colors duration-300 after:absolute after:inset-0 hover:text-accent-text">
                  {tx(d.name)}
                </Link>
              </h3>
              <p className="mt-1 text-sm text-muted">{tx(d.tagline)}</p>
            </div>
            <span className="meta hidden text-muted sm:block">{c.climate[d.climate]}</span>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className={cn("grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {related.map((d, i) => (
        <Reveal key={d.slug} delay={i * 0.08} className={cn(i === 1 && "lg:mt-20", i === 2 && "sm:col-span-2 sm:max-w-[50%] lg:col-span-1 lg:max-w-none")}>
          <DestinationCard destination={d} aspect={i === 1 ? "aspect-[3/4]" : "aspect-[4/5]"} />
        </Reveal>
      ))}
    </div>
  );
}

/* ───────────────────────── Plan your trip ───────────────────────── */

export function PlanCta({
  destination,
  image = false,
  align = "start",
  className,
  accent = "text-accent-text",
}: {
  destination: Destination;
  /** Full-bleed photograph behind the call to action. */
  image?: boolean;
  align?: "start" | "center";
  className?: string;
  accent?: string;
}) {
  const { c, tx } = useI18n();
  const m = useMessages(destinationsMessages).detail;
  const name = tx(destination.name);
  const backdrop = destination.gallery[destination.gallery.length - 1] ?? destination.cover;

  const body = (
    <div className={cn("container-x relative", align === "center" && "text-center")}>
      <p className={cn("eyebrow", image ? "text-ivory/80" : accent)}>{m.ctaEyebrow}</p>
      <h2 className={cn("display mt-5 text-d2", align === "center" ? "mx-auto max-w-[16ch]" : "max-w-[14ch]")}>{m.ctaTitle(name)}</h2>
      <p className={cn("mt-6 max-w-xl text-lead", image ? "text-ivory/85" : "text-muted", align === "center" && "mx-auto")}>{m.ctaBody}</p>
      <div className={cn("mt-9 flex flex-wrap items-center gap-4", align === "center" && "justify-center")}>
        <ButtonLink href={`/plan?destination=${destination.slug}`} variant={image ? "light" : "primary"} size="lg" arrow>
          {c.actions.planTrip}
        </ButtonLink>
        <span className="inline-flex items-center gap-3">
          <FavoriteButton kind="destination" slug={destination.slug} name={name} variant={image ? "overlay" : "inline"} />
          <span className={cn("meta", image ? "text-ivory/80" : "text-muted")}>{m.ctaSave}</span>
        </span>
      </div>
      <p className={cn("meta mt-8", image ? "text-ivory/60" : "text-muted")}>{c.brand.demoNotice}</p>
    </div>
  );

  if (image) {
    return (
      <section aria-label={m.ctaTitle(name)} className={cn("relative isolate overflow-hidden bg-ink py-28 text-ivory md:py-44", className)}>
        <Picture image={backdrop} decorative sizes="100vw" className="absolute inset-0 -z-10" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-ink/60" />
        {body}
      </section>
    );
  }
  return (
    <section aria-label={m.ctaTitle(name)} className={cn("section-y", className)}>
      {body}
    </section>
  );
}

/* ───────────────────────── Editorial image break ───────────────────────── */

/** A photograph from the gallery used as a full-width break, with its caption. */
export function ImageBreak({ destination, index, className, sizes = "100vw", caption = true }: { destination: Destination; index: number; className: string; sizes?: string; caption?: boolean }) {
  const { tx } = useI18n();
  const image = destination.gallery[index] ?? destination.gallery[0] ?? destination.cover;
  return (
    <figure>
      <Picture image={image} sizes={sizes} className={className} />
      {caption && image.caption && <figcaption className="meta mt-3 text-muted">{tx(image.caption)}</figcaption>}
    </figure>
  );
}
