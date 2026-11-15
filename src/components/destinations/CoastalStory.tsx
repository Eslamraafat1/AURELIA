"use client";

import { MaskReveal, Reveal } from "@/components/ui/Reveal";
import { useI18n, useMessages } from "@/i18n";
import { destinationsMessages } from "@/i18n/messages/destinations";
import type { Destination } from "@/lib/types";
import { BestMonths, ClimateChart } from "./Climate";
import { GalleryBlock } from "./GalleryBlock";
import { HighlightsMap } from "./HighlightsMap";
import { Itineraries } from "./Itineraries";
import { ExperiencesBlock, Facts, ImageBreak, PlanCta, RelatedBlock, SectionTitle, StaysBlock, StoryCover, ThingsToDo } from "./sections";

const SKY = "text-sky-text";

/**
 * COASTAL — airy and horizontal. Centred opening, a horizon-wide photograph, hairlines that run
 * the full measure like a waterline, sky and sand bands, a filmstrip gallery.
 */
export function CoastalStory({ destination }: { destination: Destination }) {
  const { c, tx } = useI18n();
  const m = useMessages(destinationsMessages).detail;
  const [opening, ...rest] = destination.intro;

  return (
    <article>
      <StoryCover destination={destination} titleClassName="text-d1" />

      {/* Introduction — centred, wide margins, sky hairline */}
      <section id="intro" className="container-x section-y">
        <Reveal className="mx-auto max-w-5xl text-center">
          <p className={`eyebrow flex items-center justify-center gap-4 ${SKY}`}>
            <span aria-hidden className="h-px w-12 bg-sky" />
            {m.sections.intro}
            <span aria-hidden className="h-px w-12 bg-sky" />
          </p>
          <h2 className="sr-only">{m.introTitle}</h2>
          {opening && <p className="mt-8 font-display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-[1.25] [html[lang=ar]_&]:leading-[1.7]">{tx(opening)}</p>}
        </Reveal>
        {rest.length > 0 && (
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 text-muted md:mt-16 md:grid-cols-2 md:gap-12">
            {rest.map((paragraph, i) => (
              <Reveal as="p" key={i} delay={i * 0.1} className="text-lead">
                {tx(paragraph)}
              </Reveal>
            ))}
          </div>
        )}
        <div id="location" className="mt-16 scroll-mt-28 md:mt-24">
          <h2 className="sr-only">{m.locationTitle}</h2>
          <Facts destination={destination} variant="strip" accent={SKY} />
        </div>
      </section>

      {/* The horizon */}
      <MaskReveal>
        <ImageBreak destination={destination} index={0} className="aspect-[4/5] sm:aspect-[16/9] lg:aspect-[21/9]" caption={false} />
      </MaskReveal>
      {destination.gallery[0]?.caption && (
        <p className="container-x meta mt-3 flex items-center gap-4 text-muted">
          <span aria-hidden className="h-px w-10 bg-sky" />
          {tx(destination.gallery[0].caption)}
        </p>
      )}

      {/* When to go + climate, side by side on a pale band */}
      <section className="mt-16 border-y border-line bg-elevated md:mt-24">
        <div className="container-x section-y grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div id="best-time" className="scroll-mt-28 lg:col-span-5">
            <SectionTitle eyebrow={m.sections.bestTime} title={m.bestTimeTitle} accent={SKY} />
            <BestMonths destination={destination} activeClassName="bg-sky text-ink" className="mt-10" />
          </div>
          <div id="climate" className="scroll-mt-28 lg:col-span-6 lg:col-start-7">
            <SectionTitle eyebrow={`${m.sections.climate} — ${c.climate[destination.climate]}`} title={m.climateTitle} accent={SKY}>
              <p className="mt-5 max-w-xl text-muted">{tx(destination.climateNote)}</p>
            </SectionTitle>
            <ClimateChart destination={destination} tempClassName="bg-coral" rainClassName="bg-sky" className="mt-8" />
          </div>
        </div>
      </section>

      {/* Things to experience — long rows */}
      <section id="things" className="container-x section-y">
        <SectionTitle eyebrow={m.sections.things} title={m.thingsTitle} accent={SKY} size="text-d2" />
        <ThingsToDo destination={destination} variant="rows" accent={SKY} className="mt-12" />
      </section>

      {/* Gallery — a filmstrip that runs off the page */}
      <section id="gallery" className="pb-20 md:pb-32">
        <div className="container-x flex flex-wrap items-end justify-between gap-4">
          <SectionTitle eyebrow={m.sections.gallery} title={m.galleryTitle} accent={SKY} />
          <p className="meta text-muted">{m.galleryCount(destination.gallery.length)}</p>
        </div>
        <GalleryBlock destination={destination} variant="filmstrip" className="mt-10" />
      </section>

      {/* Stays on sand */}
      <section id="stays" className="bg-surface">
        <div className="container-x section-y">
          <SectionTitle eyebrow={m.sections.stays} title={m.staysTitle} accent={SKY} />
          <StaysBlock destination={destination} className="mt-12" />
        </div>
      </section>

      <section id="experiences" className="container-x section-y">
        <SectionTitle eyebrow={m.sections.experiences} title={m.experiencesTitle} accent={SKY} />
        <ExperiencesBlock destination={destination} className="mt-12" />
      </section>

      {/* Highlights — panoramic map */}
      <section id="highlights" className="container-x pb-20 md:pb-32">
        <SectionTitle eyebrow={m.sections.highlights} title={m.highlightsTitle} accent={SKY}>
          <p className="mt-4 max-w-xl text-muted">{m.highlightsLead}</p>
        </SectionTitle>
        <HighlightsMap destination={destination} layout="wide" accent={SKY} activeClassName="border-sky bg-surface" className="mt-10" />
      </section>

      <section id="itineraries" className="border-t border-line">
        <div className="container-x section-y">
          <SectionTitle eyebrow={m.sections.itineraries} title={m.itinerariesTitle} accent={SKY}>
            <p className="mt-4 max-w-xl text-muted">{m.itinerariesLead}</p>
          </SectionTitle>
          <Itineraries destination={destination} variant="tabs" accent={SKY} className="mt-10" />
        </div>
      </section>

      <section id="related" className="container-x section-y border-t border-line">
        <SectionTitle eyebrow={m.sections.related} title={m.relatedTitle} accent={SKY} />
        <RelatedBlock destination={destination} variant="cards" className="mt-12" />
      </section>

      <PlanCta destination={destination} align="center" accent={SKY} className="bg-sky/25 dark:bg-sky/10" />
    </article>
  );
}
