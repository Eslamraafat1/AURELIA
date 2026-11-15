"use client";

import Link from "next/link";
import { FavoriteButton } from "@/components/ui/controls";
import { Picture } from "@/components/ui/Picture";
import { destinationNumber, getCountry } from "@/data";
import { useI18n } from "@/i18n";
import type { Destination } from "@/lib/types";
import { cn, formatCoords, pad2 } from "@/lib/utils";

/**
 * Editorial destination tile used by the chapters on /destinations. Unlike the shared card it is
 * built to be art-directed: any crop, any title scale, optional summary, and an accent colour that
 * each chapter sets. Uses semantic tokens, so it also works inside a `data-theme="dark"` band.
 */
export function DestinationTile({
  destination,
  aspect = "aspect-[4/5]",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className,
  titleClassName = "text-d4",
  accentClassName = "text-accent-text",
  lineClassName = "bg-accent",
  summary = false,
  coords = true,
}: {
  destination: Destination;
  aspect?: string;
  sizes?: string;
  className?: string;
  titleClassName?: string;
  /** Colour of the country label and number. */
  accentClassName?: string;
  /** Colour of the hairline that draws across on hover. */
  lineClassName?: string;
  /** Show the longer summary instead of the tagline. */
  summary?: boolean;
  coords?: boolean;
}) {
  const { tx } = useI18n();
  const name = tx(destination.name);
  return (
    <article className={cn("group relative min-w-0", className)}>
      <div className={cn("relative overflow-hidden", aspect)}>
        <Picture
          image={destination.cover}
          sizes={sizes}
          className="absolute inset-0"
          imgClassName="transition-transform duration-[1.8s] ease-expo group-hover:scale-[1.07] group-focus-within:scale-[1.07]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink/10" />
        <span className="meta absolute start-3 top-3 text-ivory sm:start-4 sm:top-4">N° {pad2(destinationNumber(destination.slug))}</span>
        <FavoriteButton kind="destination" slug={destination.slug} name={name} className="absolute end-2 top-2 z-10 sm:end-3 sm:top-3" />
        {coords && (
          <span
            className="meta absolute bottom-3 start-3 hidden translate-y-3 bg-ink/70 px-2 py-1 text-ivory opacity-0 backdrop-blur-sm transition-all duration-500 ease-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 sm:block"
            dir="ltr"
            data-latin="mono"
          >
            {formatCoords(destination.coords.lat, destination.coords.lng)}
          </span>
        )}
      </div>
      <div aria-hidden className="relative mt-4 h-px bg-line">
        <span
          className={cn(
            "absolute inset-0 origin-left scale-x-0 transition-transform duration-700 ease-expo group-hover:scale-x-100 group-focus-within:scale-x-100 rtl:origin-right",
            lineClassName,
          )}
        />
      </div>
      <p className={cn("eyebrow mt-4", accentClassName)}>
        {tx(getCountry(destination.countryCode).name)}
        <span className="text-muted"> · {tx(destination.region)}</span>
      </p>
      <h3 className={cn("display mt-2", titleClassName)}>
        <Link href={`/destinations/${destination.slug}`} className="after:absolute after:inset-0">
          {name}
        </Link>
      </h3>
      <p className="mt-2 max-w-md text-sm text-muted">{tx(summary ? destination.summary : destination.tagline)}</p>
    </article>
  );
}
