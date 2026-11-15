"use client";

import { DestinationCard, DestinationPoster } from "@/components/cards";
import { DemoBadge } from "@/components/ui/controls";
import { Reveal } from "@/components/ui/Reveal";
import { featuredDestinations } from "@/data";
import { useMessages } from "@/i18n";
import { destinationsMessages } from "@/i18n/messages/destinations";
import { cn } from "@/lib/utils";

type Slot = { kind: "poster" | "card"; wrap: string; aspect: string };

/** Ten slots on a 12-column grid: two mirrored movements of five. Below md it becomes a snap rail. */
const SLOTS: Slot[] = [
  { kind: "poster", wrap: "md:col-span-8", aspect: "aspect-[4/5] md:aspect-[16/10]" },
  { kind: "card", wrap: "md:col-span-4 md:mt-28", aspect: "aspect-[4/5] md:aspect-[3/4]" },
  { kind: "card", wrap: "md:col-span-4 md:mt-16", aspect: "aspect-[4/5]" },
  { kind: "card", wrap: "md:col-span-3 md:col-start-6 md:mt-40", aspect: "aspect-[4/5] md:aspect-square" },
  { kind: "card", wrap: "md:col-span-4 md:col-start-9 md:mt-4", aspect: "aspect-[4/5] md:aspect-[3/4]" },
  { kind: "card", wrap: "md:col-span-4 md:mt-44", aspect: "aspect-[4/5] md:aspect-[3/4]" },
  { kind: "poster", wrap: "md:col-span-8 md:mt-24", aspect: "aspect-[4/5] md:aspect-[16/10]" },
  { kind: "card", wrap: "md:col-span-4 md:mt-20", aspect: "aspect-[4/5]" },
  { kind: "card", wrap: "md:col-span-4 md:mt-36", aspect: "aspect-[4/5] md:aspect-[5/4]" },
  { kind: "card", wrap: "md:col-span-3 md:col-start-10 md:mt-6", aspect: "aspect-[4/5] md:aspect-[3/4]" },
];

export function FeaturedComposition() {
  const m = useMessages(destinationsMessages).index;
  const items = featuredDestinations();
  if (!items.length) return null;

  return (
    <section aria-labelledby="featured-title" className="section-y overflow-hidden">
      <div className="container-x">
        <header className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow mb-5 flex items-center gap-4 text-muted">
              <span aria-hidden className="h-px w-10 bg-accent" />
              {m.featured.eyebrow}
            </p>
            <h2 id="featured-title" className="display text-d2">
              {m.featured.title}
            </h2>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-muted">{m.featured.lead}</p>
            <DemoBadge className="mt-4" />
          </div>
        </header>
      </div>

      <div className="container-x">
        <div className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] mt-10 flex snap-x gap-4 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-2 md:mx-0 md:mt-20 md:grid md:grid-cols-12 md:items-start md:gap-x-8 md:gap-y-0 md:overflow-visible md:px-0 md:pb-0">
          {items.map((d, i) => {
            const slot = SLOTS[i % SLOTS.length];
            return (
              <Reveal key={d.slug} delay={(i % 3) * 0.08} className={cn("w-[78vw] shrink-0 snap-start sm:w-[52vw] md:w-auto", slot.wrap)}>
                {slot.kind === "poster" ? (
                  <DestinationPoster destination={d} className={slot.aspect} sizes="(min-width: 768px) 66vw, 78vw" priority={i === 0} titleClassName="text-d2" />
                ) : (
                  <DestinationCard destination={d} aspect={slot.aspect} sizes="(min-width: 768px) 33vw, 78vw" />
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
