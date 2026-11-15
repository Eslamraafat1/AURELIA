"use client";

import Link from "next/link";
import { DestinationCard, DestinationPoster } from "@/components/cards";
import { TextLink } from "@/components/ui/Button";
import { DemoBadge, SectionHeader } from "@/components/ui/controls";
import { Reveal } from "@/components/ui/Reveal";
import { destinationNumber, featuredDestinations, getCountry } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { homeMessages } from "@/i18n/messages/home";
import { cn, pad2 } from "@/lib/utils";
import { RAIL } from "./images";

/**
 * Desktop placement for the gallery after the opening poster: column span/offset, vertical
 * offset, image aspect, and whether the tile is a poster (type on the photograph) or a card.
 */
const LAYOUT: { cell: string; aspect: string; poster?: boolean; sizes: string }[] = [
  { cell: "md:col-span-4 md:col-start-9 md:mt-28", aspect: "aspect-[3/4]", sizes: "(min-width: 768px) 32vw, 74vw" },
  { cell: "md:col-span-4 md:col-start-2 md:-mt-10", aspect: "aspect-[4/5]", sizes: "(min-width: 768px) 32vw, 74vw" },
  { cell: "md:col-span-6 md:col-start-7 md:mt-24", aspect: "aspect-[4/5] md:aspect-[5/4]", poster: true, sizes: "(min-width: 768px) 48vw, 74vw" },
  { cell: "md:col-span-5 md:col-start-1 md:mt-20", aspect: "aspect-[3/4] md:aspect-[4/3]", sizes: "(min-width: 768px) 40vw, 74vw" },
  { cell: "md:col-span-3 md:col-start-7 md:mt-44", aspect: "aspect-[3/4]", sizes: "(min-width: 768px) 24vw, 74vw" },
  { cell: "md:col-span-3 md:col-start-10 md:mt-12", aspect: "aspect-[3/4] md:aspect-[2/3]", sizes: "(min-width: 768px) 24vw, 74vw" },
];

/**
 * C. "Discover the extraordinary" — an asymmetrical gallery of featured destinations. On small
 * screens the lead poster stays full-width and the rest becomes a horizontal snap rail.
 */
export function FeaturedDestinations() {
  const m = useMessages(homeMessages);
  const { tx, c } = useI18n();
  const featured = featuredDestinations();
  if (!featured.length) return null;

  const [lead, ...others] = featured;
  const gallery = others.slice(0, LAYOUT.length);
  const rest = others.slice(LAYOUT.length);

  return (
    <section aria-labelledby="home-discover" className="container-x section-y">
      <SectionHeader
        index={m.discover.index}
        eyebrow={m.discover.eyebrow}
        title={<span id="home-discover">{m.discover.title}</span>}
        aside={
          <div className="flex flex-col gap-4 md:items-end">
            <p className="max-w-xs text-muted">{m.discover.lead}</p>
            <TextLink href="/destinations">{m.discover.all}</TextLink>
          </div>
        }
      />

      <div className="mt-10 md:mt-16 md:grid md:grid-cols-12 md:items-start md:gap-x-6 lg:gap-x-8">
        <Reveal className="md:col-span-7">
          <DestinationPoster
            destination={lead}
            sizes="(min-width: 768px) 58vw, 100vw"
            className="aspect-[4/5] sm:aspect-[16/11]"
            titleClassName="text-d2"
          />
        </Reveal>

        <div className={cn(RAIL, "mt-4 md:m-0 md:contents md:p-0")}>
          {gallery.map((destination, i) => {
            const layout = LAYOUT[i];
            return (
              <Reveal key={destination.slug} delay={(i % 2) * 0.08} className={cn("w-[74vw] shrink-0 snap-start sm:w-[46vw] md:w-auto", layout.cell)}>
                {layout.poster ? (
                  <DestinationPoster destination={destination} sizes={layout.sizes} className={layout.aspect} />
                ) : (
                  <DestinationCard destination={destination} aspect={layout.aspect} sizes={layout.sizes} />
                )}
              </Reveal>
            );
          })}
        </div>
      </div>

      {rest.length > 0 && (
        <Reveal className="mt-14 border-t border-line pt-6 md:mt-24">
          <p className="eyebrow text-muted">{m.discover.more}</p>
          <ul className="mt-2 grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
            {rest.map((destination) => (
              <li key={destination.slug} className="border-b border-line">
                <Link href={`/destinations/${destination.slug}`} className="group flex min-h-14 items-baseline gap-4 py-3">
                  <span className="meta w-10 shrink-0 text-muted">N° {pad2(destinationNumber(destination.slug))}</span>
                  <span className="font-display text-2xl leading-tight transition-colors duration-300 group-hover:text-accent-text [html[lang=ar]_&]:leading-normal">
                    {tx(destination.name)}
                  </span>
                  <span className="meta ms-auto text-muted">{tx(getCountry(destination.countryCode).name)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <DemoBadge />
        <p className="meta text-muted">{c.count.destinations(featured.length)}</p>
      </div>
    </section>
  );
}
