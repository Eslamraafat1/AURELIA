"use client";

import { Picture } from "@/components/ui/Picture";
import { MaskReveal, Reveal } from "@/components/ui/Reveal";
import { useI18n, useMessages } from "@/i18n";
import { destinationsMessages } from "@/i18n/messages/destinations";
import type { Destination } from "@/lib/types";
import { BestMonths, ClimateChart } from "./Climate";
import { GalleryBlock } from "./GalleryBlock";
import { Grain } from "./Grain";
import { HighlightsMap } from "./HighlightsMap";
import { Itineraries } from "./Itineraries";
import { ExperiencesBlock, Facts, PlanCta, RelatedBlock, SectionTitle, StaysBlock, StoryCover, ThingsToDo } from "./sections";

const CORAL = "text-accent-text";

/**
 * DESERT — warm and close. Grained sand surfaces, small off-axis crops instead of panoramas,
 * boxed ledgers, coral as the accent, the route (itineraries) told early like a caravan plan.
 */
export function DesertStory({ destination }: { destination: Destination }) {
  const { c, tx } = useI18n();
  const m = useMessages(destinationsMessages).detail;
  const [opening, ...rest] = destination.intro;
  const portrait = destination.gallery[0] ?? destination.cover;
  const detail = destination.gallery[1];

  return (
    <article>
      <StoryCover destination={destination} titleClassName="text-d1" />

      {/* Introduction — two intimate crops beside the text, on sand */}
      <section id="intro" className="relative isolate bg-surface">
        <Grain />
        <div className="container-x section-y grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="relative pb-12 lg:col-span-5 lg:pb-20">
            <MaskReveal className="w-[78%]">
              <Picture image={portrait} sizes="(min-width: 1024px) 32vw, 78vw" className="aspect-[3/4]" />
            </MaskReveal>
            {detail && (
              <MaskReveal delay={0.2} className="absolute bottom-0 end-0 w-[46%] border-[6px] border-surface sm:border-8">
                <Picture image={detail} sizes="(min-width: 1024px) 18vw, 46vw" className="aspect-square" />
              </MaskReveal>
            )}
            {portrait.caption && <p className="meta mt-3 w-[50%] text-muted">{tx(portrait.caption)}</p>}
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className={`eyebrow flex items-center gap-3 ${CORAL}`}>
              <span aria-hidden className="size-1.5 rounded-full bg-coral" />
              {m.sections.intro}
            </p>
            <h2 className="sr-only">{m.introTitle}</h2>
            {opening && (
              <Reveal as="p" className="mt-6 font-display text-[clamp(1.45rem,2.2vw,2.2rem)] leading-[1.3] [html[lang=ar]_&]:leading-[1.75]">
                {tx(opening)}
              </Reveal>
            )}
            <div className="mt-8 grid gap-5 text-muted">
              {rest.map((paragraph, i) => (
                <Reveal as="p" key={i}>
                  {tx(paragraph)}
                </Reveal>
              ))}
            </div>
            <div id="location" className="mt-12 scroll-mt-28">
              <h2 className={`eyebrow mb-4 ${CORAL}`}>{m.locationTitle}</h2>
              <Facts destination={destination} variant="ledger" accent={CORAL} />
            </div>
          </div>
        </div>
      </section>

      {/* When to go + climate — a narrow rail of text, the instruments beside it */}
      <section className="container-x section-y grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionTitle eyebrow={m.sections.bestTime} title={m.bestTimeTitle} accent={CORAL} />
          <p className="mt-6 text-muted">{tx(destination.climateNote)}</p>
          <p className="meta mt-4 text-muted">
            {c.labels.climate}: <span className="text-fg">{c.climate[destination.climate]}</span>
          </p>
        </div>
        <div className="grid gap-14 lg:col-span-7 lg:col-start-6">
          <div id="best-time" className="scroll-mt-28">
            <BestMonths destination={destination} shape="dots" activeClassName="bg-coral text-ink" />
          </div>
          <div id="climate" className="scroll-mt-28 border border-line-strong p-4 sm:p-7">
            <h2 className="mb-6 font-display text-2xl [html[lang=ar]_&]:leading-normal sm:text-3xl">{m.climateTitle}</h2>
            <ClimateChart destination={destination} tempClassName="bg-coral" rainClassName="bg-gold" />
          </div>
        </div>
      </section>

      {/* The route, early */}
      <section id="itineraries" className="relative isolate bg-surface-2">
        <Grain />
        <div className="container-x section-y grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <SectionTitle eyebrow={m.sections.itineraries} title={m.itinerariesTitle} accent={CORAL} />
              <p className="mt-5 text-muted">{m.itinerariesLead}</p>
            </div>
          </div>
          <Itineraries destination={destination} variant="accordion" accent={CORAL} className="lg:col-span-7 lg:col-start-6" />
        </div>
      </section>

      {/* Things to experience — boxed, like pages of a notebook */}
      <section id="things" className="relative isolate bg-surface">
        <Grain />
        <div className="container-x section-y grid gap-10 lg:grid-cols-12 lg:gap-8">
          <SectionTitle eyebrow={m.sections.things} title={m.thingsTitle} accent={CORAL} className="lg:col-span-4" />
          <ThingsToDo destination={destination} variant="cards" accent={CORAL} className="lg:col-span-8" />
        </div>
      </section>

      {/* Highlights — the list leads, the map is a small square */}
      <section id="highlights" className="container-x section-y">
        <SectionTitle eyebrow={m.sections.highlights} title={m.highlightsTitle} accent={CORAL}>
          <p className="mt-4 max-w-xl text-muted">{m.highlightsLead}</p>
        </SectionTitle>
        <HighlightsMap destination={destination} layout="intimate" accent={CORAL} activeClassName="border-coral bg-surface" className="mt-10" />
      </section>

      <section id="stays" className="container-x border-t border-line-strong py-16 md:py-24">
        <SectionTitle eyebrow={m.sections.stays} title={m.staysTitle} accent={CORAL} />
        <StaysBlock destination={destination} aspect="aspect-square" className="mt-12" />
      </section>

      <section id="experiences" className="container-x border-t border-line-strong py-16 md:py-24">
        <SectionTitle eyebrow={m.sections.experiences} title={m.experiencesTitle} accent={CORAL} />
        <ExperiencesBlock destination={destination} aspect="aspect-square" className="mt-12" />
      </section>

      {/* Gallery — small crops, set off-axis */}
      <section id="gallery" className="relative isolate bg-surface">
        <Grain />
        <div className="container-x section-y">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow={m.sections.gallery} title={m.galleryTitle} accent={CORAL} />
            <p className="meta text-muted">{m.galleryCount(destination.gallery.length)}</p>
          </div>
          <GalleryBlock destination={destination} variant="crops" className="mt-12" />
        </div>
      </section>

      <section id="related" className="container-x section-y">
        <SectionTitle eyebrow={m.sections.related} title={m.relatedTitle} accent={CORAL} />
        <RelatedBlock destination={destination} variant="cards" className="mt-12" />
      </section>

      <div className="relative isolate bg-surface-2">
        <Grain />
        <PlanCta destination={destination} accent={CORAL} />
      </div>
    </article>
  );
}
