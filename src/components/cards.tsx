"use client";

/**
 * Shared editorial cards. Every listing in the product uses these so that imagery, type and hover
 * behaviour stay consistent; pages vary the composition around them (aspect, size, offsets).
 */
import { ArrowUpRight, Clock, Star, Users } from "lucide-react";
import Link from "next/link";
import { destinationNumber, getCountry, getDestination, stayFromPrice } from "@/data";
import { useI18n } from "@/i18n";
import type { Accommodation, Article, Collection, Destination, Experience } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";
import { FavoriteButton, Money } from "./ui/controls";
import { Picture } from "./ui/Picture";

const hoverImage = "transition-transform duration-[1.6s] ease-expo group-hover:scale-[1.06]";

/* ───────────────────────── Destination ───────────────────────── */

export function DestinationCard({
  destination,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className,
  priority,
  showPrice = true,
  titleClassName = "text-d4",
}: {
  destination: Destination;
  /** Tailwind aspect class for the image. */
  aspect?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
  showPrice?: boolean;
  titleClassName?: string;
}) {
  const { tx, c } = useI18n();
  const country = getCountry(destination.countryCode);
  const name = tx(destination.name);
  return (
    <article className={cn("group relative", className)}>
      <div className={cn("relative overflow-hidden", aspect)}>
        <Picture image={destination.cover} sizes={sizes} priority={priority} className="absolute inset-0" imgClassName={hoverImage} />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/35 via-transparent to-transparent opacity-80" />
        <span className="meta absolute start-4 top-4 text-ivory">N° {pad2(destinationNumber(destination.slug))}</span>
        <FavoriteButton kind="destination" slug={destination.slug} name={name} className="absolute end-3 top-3 z-10" />
        <span
          aria-hidden
          className="absolute bottom-4 end-4 grid size-12 translate-y-4 place-items-center rounded-full bg-ivory text-ink opacity-0 transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100"
        >
          <ArrowUpRight className="flip-rtl size-5" strokeWidth={1.5} />
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow text-muted">
            {tx(country.name)} · {c.continent[destination.continent]}
          </p>
          <h3 className={cn("display mt-2", titleClassName)}>
            <Link href={`/destinations/${destination.slug}`} className="after:absolute after:inset-0">
              {name}
            </Link>
          </h3>
          <p className="mt-2 max-w-sm text-sm text-muted">{tx(destination.tagline)}</p>
        </div>
        {showPrice && (
          <p className="shrink-0 text-end text-sm">
            <Money usd={destination.priceFrom} from />
            <span className="meta block text-muted">{c.labels.perPersonPerDay}</span>
          </p>
        )}
      </div>
    </article>
  );
}

/** Full-bleed variant: type sits on the photograph. Used for large editorial compositions. */
export function DestinationPoster({
  destination,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  titleClassName = "text-d3",
}: {
  destination: Destination;
  /** Must give the poster a size (aspect ratio or height). */
  className?: string;
  sizes?: string;
  priority?: boolean;
  titleClassName?: string;
}) {
  const { tx, c } = useI18n();
  const country = getCountry(destination.countryCode);
  const name = tx(destination.name);
  return (
    <article className={cn("group relative overflow-hidden text-ivory", className)}>
      <Picture image={destination.cover} sizes={sizes} priority={priority} className="absolute inset-0" imgClassName={hoverImage} />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-ink/30" />
      <span className="meta absolute start-5 top-5">N° {pad2(destinationNumber(destination.slug))}</span>
      <FavoriteButton kind="destination" slug={destination.slug} name={name} className="absolute end-4 top-4 z-10" />
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 sm:inset-x-7 sm:bottom-7">
        <div className="min-w-0">
          <p className="eyebrow text-ivory/75">
            {tx(country.name)} · {tx(destination.region)}
          </p>
          <h3 className={cn("display mt-2", titleClassName)}>
            <Link href={`/destinations/${destination.slug}`} className="after:absolute after:inset-0">
              {name}
            </Link>
          </h3>
          <p className="mt-2 max-w-md text-sm text-ivory/80">{tx(destination.tagline)}</p>
        </div>
        <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full border border-ivory/40 transition-colors duration-500 group-hover:bg-ivory group-hover:text-ink">
          <ArrowUpRight className="flip-rtl size-5" strokeWidth={1.5} />
        </span>
      </div>
      <span className="sr-only">{c.actions.exploreDestination}</span>
    </article>
  );
}

/* ───────────────────────── Stay ───────────────────────── */

export function StayCard({
  stay,
  aspect = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className,
  priority,
}: {
  stay: Accommodation;
  aspect?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const { tx, c, num } = useI18n();
  const destination = getDestination(stay.destinationSlug);
  const name = tx(stay.name);
  return (
    <article className={cn("group relative", className)}>
      <div className={cn("relative overflow-hidden", aspect)}>
        <Picture image={stay.images[0]} sizes={sizes} priority={priority} className="absolute inset-0" imgClassName={hoverImage} />
        <span className="eyebrow absolute start-3 top-3 bg-ivory px-2.5 py-1.5 text-ink">{c.stayType[stay.type]}</span>
        <FavoriteButton kind="stay" slug={stay.slug} name={name} className="absolute end-3 top-3 z-10" />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow text-muted">{destination ? tx(destination.name) : ""}</p>
          <h3 className="display mt-2 text-d4">
            <Link href={`/stays/${stay.slug}`} className="after:absolute after:inset-0">
              {name}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-muted">{tx(stay.locationLabel)}</p>
        </div>
        <div className="shrink-0 text-end text-sm">
          <p className="meta inline-flex items-center gap-1.5" title={tx(stay.ratingLabel)}>
            <Star aria-hidden className="size-3.5 fill-gold text-gold" />
            <span className="sr-only">{c.labels.rating}: </span>
            {num(stay.rating, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
          </p>
          <p className="mt-1">
            <Money usd={stayFromPrice(stay)} from />
          </p>
          <p className="meta text-muted">{c.labels.perNight}</p>
        </div>
      </div>
    </article>
  );
}

/* ───────────────────────── Experience ───────────────────────── */

export function ExperienceCard({
  experience,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  className,
  priority,
}: {
  experience: Experience;
  aspect?: string;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const { tx, c } = useI18n();
  const destination = getDestination(experience.destinationSlug);
  const title = tx(experience.title);
  return (
    <article className={cn("group relative", className)}>
      <div className={cn("relative overflow-hidden", aspect)}>
        <Picture image={experience.images[0]} sizes={sizes} priority={priority} className="absolute inset-0" imgClassName={hoverImage} />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        <FavoriteButton kind="experience" slug={experience.slug} name={title} className="absolute end-3 top-3 z-10" />
        <p className="meta absolute inset-x-4 bottom-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-ivory">
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden className="size-3.5" strokeWidth={1.5} />
            {c.count.hours(experience.durationHours)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Users aria-hidden className="size-3.5" strokeWidth={1.5} />
            {c.labels.upTo(experience.groupSizeMax)}
          </span>
        </p>
      </div>
      <div className="mt-4">
        <p className="eyebrow text-muted">
          <span className="text-accent-text">{c.experienceCategory[experience.category]}</span>
          {destination && <> · {tx(destination.name)}</>}
        </p>
        <h3 className="mt-2 font-display text-2xl leading-tight [html[lang=ar]_&]:leading-normal">
          <Link href={`/experiences/${experience.slug}`} className="after:absolute after:inset-0">
            {title}
          </Link>
        </h3>
        <p className="mt-2 text-sm">
          <Money usd={experience.pricePerPerson} from unit={c.labels.perPerson} />
        </p>
      </div>
    </article>
  );
}

/* ───────────────────────── Collection ───────────────────────── */

const accentText = { coral: "text-coral", gold: "text-gold", sky: "text-sky", forest: "text-sand" } as const;

export function CollectionCard({
  collection,
  index,
  className,
  sizes = "(min-width: 1024px) 40vw, 100vw",
  titleClassName = "text-d3",
}: {
  collection: Collection;
  index?: number;
  /** Must give the card a size (aspect ratio or height). */
  className?: string;
  sizes?: string;
  titleClassName?: string;
}) {
  const { tx, c } = useI18n();
  return (
    <article className={cn("group relative overflow-hidden text-ivory", className)}>
      <Picture image={collection.cover} sizes={sizes} className="absolute inset-0" imgClassName={hoverImage} />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-ink/25" />
      <p className="eyebrow absolute inset-x-5 top-5 flex items-center justify-between sm:inset-x-7 sm:top-7">
        <span className={accentText[collection.accent]}>{tx(collection.kicker)}</span>
        {index !== undefined && <span className="text-ivory/70">{pad2(index + 1)}</span>}
      </p>
      <div className="absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7">
        <h3 className={cn("display", titleClassName)}>
          <Link href={`/collections/${collection.slug}`} className="after:absolute after:inset-0">
            {tx(collection.title)}
          </Link>
        </h3>
        <p className="mt-3 flex items-center justify-between gap-4 border-t border-ivory/25 pt-3 text-sm text-ivory/80">
          <span>{c.count.destinations(collection.destinationSlugs.length)}</span>
          <span className="label-caps inline-flex items-center gap-2 !text-[0.6875rem]">
            {c.actions.viewCollection}
            <ArrowUpRight aria-hidden className="flip-rtl size-4 transition-transform duration-500 ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.5} />
          </span>
        </p>
      </div>
    </article>
  );
}

/* ───────────────────────── Article ───────────────────────── */

export function ArticleCard({
  article,
  aspect = "aspect-[3/2]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className,
  showExcerpt = true,
  titleClassName = "text-2xl sm:text-[1.75rem]",
}: {
  article: Article;
  aspect?: string;
  sizes?: string;
  className?: string;
  showExcerpt?: boolean;
  titleClassName?: string;
}) {
  const { tx, c, date } = useI18n();
  return (
    <article className={cn("group relative", className)}>
      <div className={cn("relative overflow-hidden", aspect)}>
        <Picture image={article.cover} sizes={sizes} className="absolute inset-0" imgClassName={hoverImage} />
      </div>
      <p className="eyebrow mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
        <span className="text-accent-text">{c.articleCategory[article.category]}</span>
        <span aria-hidden>·</span>
        <span>{c.count.minutes(article.readingMinutes)}</span>
      </p>
      <h3 className={cn("mt-3 font-display leading-[1.1] [html[lang=ar]_&]:leading-normal", titleClassName)}>
        <Link href={`/journal/${article.slug}`} className="after:absolute after:inset-0">
          <span className="link-line pb-0.5">{tx(article.title)}</span>
        </Link>
      </h3>
      {showExcerpt && <p className="mt-3 line-clamp-3 text-sm text-muted">{tx(article.excerpt)}</p>}
      <p className="meta mt-4 text-muted">
        {tx(article.author.name)} — <time dateTime={article.date}>{date(article.date, "long")}</time>
      </p>
    </article>
  );
}
