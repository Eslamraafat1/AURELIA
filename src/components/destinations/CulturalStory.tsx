"use client";

import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n, useMessages } from "@/i18n";
import { destinationsMessages } from "@/i18n/messages/destinations";
import type { Destination } from "@/lib/types";
import { pad2 } from "@/lib/utils";
import { BestMonths, ClimateChart } from "./Climate";
import { GalleryBlock } from "./GalleryBlock";
import { HighlightsMap } from "./HighlightsMap";
import { Itineraries } from "./Itineraries";
import { SectionNav } from "./SectionNav";
import { ExperiencesBlock, Facts, ImageBreak, PlanCta, RelatedBlock, SectionTitle, StaysBlock, StoryCover, ThingsToDo } from "./sections";

const GOLD = "text-gold-text";

/** One numbered entry in the strict column: a rule, a small heading rail, generous air. */
function Entry({ id, index, eyebrow, title, children }: { id: string; index: number; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="border-t border-line-strong py-16 first:border-t-0 first:pt-0 md:py-28">
      <SectionTitle index={pad2(index)} eyebrow={eyebrow} title={title} accent={GOLD} size="text-d3" />
      <div className="mt-10 md:mt-14">{children}</div>
    </section>
  );
}

/**
 * CULTURAL — quiet and architectural. One strict reading column beside a sticky index, a rule
 * above every numbered entry, lots of white space, gold as the only accent.
 */
export function CulturalStory({ destination }: { destination: Destination }) {
  const { c, tx } = useI18n();
  const m = useMessages(destinationsMessages).detail;
  const [opening, ...rest] = destination.intro;

  const nav = [
    { id: "intro", label: m.sections.intro },
    { id: "location", label: m.sections.location },
    { id: "best-time", label: m.sections.bestTime },
    { id: "climate", label: m.sections.climate },
    { id: "highlights", label: m.sections.highlights },
    { id: "things", label: m.sections.things },
    { id: "itineraries", label: m.sections.itineraries },
    { id: "gallery", label: m.sections.gallery },
    { id: "stays", label: m.sections.stays },
    { id: "experiences", label: m.sections.experiences },
    { id: "related", label: m.sections.related },
  ];

  return (
    <article>
      <StoryCover destination={destination} titleClassName="text-d2" />

      <div className="container-x grid gap-x-8 pb-8 pt-16 md:pt-28 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-[calc(var(--header-h)+2rem)]">
            <SectionNav items={nav} accent={GOLD} />
            <p className="meta mt-6 text-muted" dir="ltr" data-latin="mono">
              {destination.timezone.replace(/_/g, " ")}
            </p>
          </div>
        </aside>

        <div className="min-w-0 lg:col-span-8 lg:col-start-5 lg:border-s lg:border-line lg:ps-12 xl:ps-20">
          <Entry id="intro" index={1} eyebrow={m.sections.intro} title={m.introTitle}>
            {opening && (
              <Reveal as="p" className="font-display text-[clamp(1.45rem,2.1vw,2.1rem)] leading-[1.3] [html[lang=ar]_&]:leading-[1.75]">
                {tx(opening)}
              </Reveal>
            )}
            <div className="mt-10 grid max-w-prose gap-6 text-muted">
              {rest.map((paragraph, i) => (
                <Reveal as="p" key={i} className="text-lead">
                  {tx(paragraph)}
                </Reveal>
              ))}
            </div>
            <ImageBreak destination={destination} index={0} className="mt-14 aspect-[4/5] sm:aspect-[3/2]" sizes="(min-width: 1024px) 60vw, 100vw" />
          </Entry>

          <Entry id="location" index={2} eyebrow={m.sections.location} title={m.locationTitle}>
            <Facts destination={destination} variant="table" accent={GOLD} />
          </Entry>

          <Entry id="best-time" index={3} eyebrow={m.sections.bestTime} title={m.bestTimeTitle}>
            <BestMonths destination={destination} activeClassName="bg-gold text-ink" />
          </Entry>

          <Entry id="climate" index={4} eyebrow={`${m.sections.climate} — ${c.climate[destination.climate]}`} title={m.climateTitle}>
            <p className="max-w-prose text-muted">{tx(destination.climateNote)}</p>
            <ClimateChart destination={destination} tempClassName="bg-gold" rainClassName="bg-fg/35" className="mt-10" />
          </Entry>

          <Entry id="highlights" index={5} eyebrow={m.sections.highlights} title={m.highlightsTitle}>
            <p className="mb-8 max-w-prose text-muted">{m.highlightsLead}</p>
            <HighlightsMap destination={destination} layout="wide" accent={GOLD} activeClassName="border-gold bg-surface/70" />
          </Entry>

          <Entry id="things" index={6} eyebrow={m.sections.things} title={m.thingsTitle}>
            <ThingsToDo destination={destination} variant="numbered" accent={GOLD} />
          </Entry>

          <Entry id="itineraries" index={7} eyebrow={m.sections.itineraries} title={m.itinerariesTitle}>
            <p className="mb-8 max-w-prose text-muted">{m.itinerariesLead}</p>
            <Itineraries destination={destination} variant="accordion" accent={GOLD} />
          </Entry>

          <Entry id="gallery" index={8} eyebrow={`${m.sections.gallery} — ${m.galleryCount(destination.gallery.length)}`} title={m.galleryTitle}>
            <GalleryBlock destination={destination} variant="grid" />
          </Entry>
        </div>
      </div>

      {/* The strict column ends; the practical chapters take the full measure. */}
      <section id="stays" className="border-y border-line bg-elevated">
        <div className="container-x section-y grid gap-10 lg:grid-cols-12">
          <SectionTitle index={pad2(9)} eyebrow={m.sections.stays} title={m.staysTitle} accent={GOLD} className="lg:col-span-4" />
          <StaysBlock destination={destination} aspect="aspect-[4/5]" className="lg:col-span-8" />
        </div>
      </section>

      <section id="experiences" className="container-x section-y grid gap-10 lg:grid-cols-12">
        <SectionTitle index={pad2(10)} eyebrow={m.sections.experiences} title={m.experiencesTitle} accent={GOLD} className="lg:col-span-4" />
        <ExperiencesBlock destination={destination} className="lg:col-span-8 lg:!grid-cols-2" />
      </section>

      <section id="related" className="container-x grid gap-10 border-t border-line-strong py-16 md:py-28 lg:grid-cols-12">
        <SectionTitle index={pad2(11)} eyebrow={m.sections.related} title={m.relatedTitle} accent={GOLD} className="lg:col-span-4" />
        <RelatedBlock destination={destination} variant="list" className="lg:col-span-8" />
      </section>

      <PlanCta destination={destination} accent={GOLD} className="border-t border-line bg-surface" />
    </article>
  );
}
