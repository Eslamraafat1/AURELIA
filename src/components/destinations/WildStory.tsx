"use client";

import { Picture } from "@/components/ui/Picture";
import { Parallax, Reveal, SplitText } from "@/components/ui/Reveal";
import { useI18n, useMessages } from "@/i18n";
import { destinationsMessages } from "@/i18n/messages/destinations";
import type { Destination, ImageAsset } from "@/lib/types";
import { BestMonths, ClimateChart } from "./Climate";
import { GalleryBlock } from "./GalleryBlock";
import { HighlightsMap } from "./HighlightsMap";
import { Itineraries } from "./Itineraries";
import { ExperiencesBlock, Facts, PlanCta, RelatedBlock, SectionTitle, StaysBlock, StoryCover, ThingsToDo } from "./sections";

const CORAL = "text-coral";

/** Full-bleed landscape with slow parallax and the caption set into the picture. */
function LandscapeBreak({ image, label }: { image: ImageAsset; label: string }) {
  const { tx } = useI18n();
  return (
    <figure className="relative bg-ink text-ivory">
      <Parallax className="h-[64svh] min-h-[24rem] md:h-[92svh]" amount={14}>
        <Picture image={image} sizes="100vw" className="absolute -inset-y-[8%] inset-x-0" />
      </Parallax>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 to-transparent" />
      {image.caption && (
        <figcaption className="container-x absolute inset-x-0 bottom-6 flex items-end justify-between gap-6 md:bottom-10">
          <span className="max-w-xl font-display text-xl leading-snug [html[lang=ar]_&]:leading-normal md:text-3xl">{tx(image.caption)}</span>
          <span className="meta hidden shrink-0 text-ivory/70 sm:block">{label}</span>
        </figcaption>
      )}
    </figure>
  );
}

/**
 * WILD — dramatic. Ink and forest bands, type at the top of the scale, landscapes that break the
 * grid edge to edge, oversized numerals.
 */
export function WildStory({ destination }: { destination: Destination }) {
  const { c, tx } = useI18n();
  const m = useMessages(destinationsMessages).detail;
  const [first, second] = [destination.gallery[0] ?? destination.cover, destination.gallery[1] ?? destination.gallery[0] ?? destination.cover];

  return (
    <article>
      <StoryCover destination={destination} titleClassName="text-d1" />

      {/* Introduction — a statement on ink */}
      <section id="intro" data-theme="dark" className="bg-ink text-fg">
        <div className="container-x section-y">
          <p className={`eyebrow flex items-center gap-4 ${CORAL}`}>
            <span aria-hidden className="h-px w-12 bg-coral" />
            {m.sections.intro}
          </p>
          <h2 className="sr-only">{m.introTitle}</h2>
          <SplitText as="p" text={tx(destination.summary)} className="display mt-8 max-w-[24ch] text-[clamp(2rem,5.2vw,5.25rem)]" stagger={0.025} />
          <div className="mt-16 grid gap-14 md:mt-28 lg:grid-cols-12 lg:gap-8">
            <div id="location" className="scroll-mt-28 lg:col-span-5">
              <h2 className="sr-only">{m.locationTitle}</h2>
              <Facts destination={destination} variant="stats" accent={CORAL} className="lg:!grid-cols-2" />
            </div>
            <div className="grid gap-6 lg:col-span-6 lg:col-start-7">
              {destination.intro.map((paragraph, i) => (
                <Reveal as="p" key={i} delay={i * 0.08} className={i === 0 ? "text-lead text-fg" : "text-lead text-muted"}>
                  {tx(paragraph)}
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LandscapeBreak image={first} label={`${m.captionLabel} 01`} />

      {/* Things to experience — oversized numerals */}
      <section id="things" className="container-x section-y">
        <SectionTitle eyebrow={m.sections.things} title={m.thingsTitle} size="text-d1" />
        <ThingsToDo destination={destination} variant="giant" accent="text-accent-text" className="mt-16 md:mt-24" />
      </section>

      {/* Highlights — forest band, the map takes the larger half */}
      <section id="highlights" data-theme="dark" className="bg-forest text-fg">
        <div className="container-x section-y">
          <SectionTitle eyebrow={m.sections.highlights} title={m.highlightsTitle} accent={CORAL} size="text-d2">
            <p className="mt-5 max-w-xl text-muted">{m.highlightsLead}</p>
          </SectionTitle>
          <HighlightsMap destination={destination} layout="split" accent="text-gold" activeClassName="border-coral bg-ink/40" className="mt-12" />
        </div>
      </section>

      <LandscapeBreak image={second} label={`${m.captionLabel} 02`} />

      {/* Weather — back on ink */}
      <section data-theme="dark" className="bg-ink text-fg">
        <div className="container-x section-y grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div id="best-time" className="scroll-mt-28 lg:col-span-5">
            <SectionTitle eyebrow={m.sections.bestTime} title={m.bestTimeTitle} accent={CORAL} />
            <BestMonths destination={destination} activeClassName="bg-coral text-ink" className="mt-10" />
          </div>
          <div id="climate" className="scroll-mt-28 lg:col-span-6 lg:col-start-7">
            <SectionTitle eyebrow={`${m.sections.climate} — ${c.climate[destination.climate]}`} title={m.climateTitle} accent={CORAL}>
              <p className="mt-5 max-w-xl text-muted">{tx(destination.climateNote)}</p>
            </SectionTitle>
            <ClimateChart destination={destination} tempClassName="bg-coral" rainClassName="bg-sky/80" className="mt-8" />
          </div>
        </div>
      </section>

      <section id="experiences" className="container-x section-y">
        <SectionTitle eyebrow={m.sections.experiences} title={m.experiencesTitle} size="text-d2" />
        <ExperiencesBlock destination={destination} className="mt-14" />
      </section>

      <section id="stays" className="container-x border-t border-line-strong py-16 md:py-28">
        <SectionTitle eyebrow={m.sections.stays} title={m.staysTitle} size="text-d2" />
        <StaysBlock destination={destination} aspect="aspect-[16/11]" className="mt-14" />
      </section>

      <section id="gallery" className="container-x pb-20 md:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line-strong pt-16 md:pt-28">
          <SectionTitle eyebrow={m.sections.gallery} title={m.galleryTitle} size="text-d2" />
          <p className="meta text-muted">{m.galleryCount(destination.gallery.length)}</p>
        </div>
        <GalleryBlock destination={destination} variant="mosaic" className="mt-12" />
      </section>

      <section id="itineraries" data-theme="dark" className="bg-ink text-fg">
        <div className="container-x section-y">
          <SectionTitle eyebrow={m.sections.itineraries} title={m.itinerariesTitle} accent={CORAL} size="text-d2">
            <p className="mt-5 max-w-xl text-muted">{m.itinerariesLead}</p>
          </SectionTitle>
          <Itineraries destination={destination} variant="tabs" accent={CORAL} className="mt-12" />
        </div>
      </section>

      <section id="related" className="container-x section-y">
        <SectionTitle eyebrow={m.sections.related} title={m.relatedTitle} size="text-d2" />
        <RelatedBlock destination={destination} variant="posters" className="mt-12" />
      </section>

      <PlanCta destination={destination} image />
    </article>
  );
}
