"use client";

import { Check, Clock, MapPin, Users } from "lucide-react";
import { DestinationPoster, ExperienceCard } from "@/components/cards";
import { Rail, RailItem } from "@/components/collections/Rail";
import { ReservePanel } from "@/components/experiences/ReservePanel";
import { Timeline } from "@/components/experiences/Timeline";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { LocalMap } from "@/components/map/LocalMap";
import { ButtonLink, TextLink } from "@/components/ui/Button";
import { FavoriteButton, SectionHeader } from "@/components/ui/controls";
import { CoverHero, JsonLd } from "@/components/ui/Hero";
import { Gallery } from "@/components/ui/Lightbox";
import { Reveal } from "@/components/ui/Reveal";
import { getCountry, getDestination, getExperience, relatedExperiences } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { experiencesMessages } from "@/i18n/messages/experiences";
import { formatCoords, pad2 } from "@/lib/utils";

export function ExperienceView({ slug }: { slug: string }) {
  const { c, tx, money, locale } = useI18n();
  const bundle = useMessages(experiencesMessages);
  const m = bundle.detail;
  const experience = getExperience(slug);
  if (!experience) return <NotFoundView />;

  const destination = getDestination(experience.destinationSlug);
  const country = destination ? getCountry(destination.countryCode) : undefined;
  const related = relatedExperiences(slug, 3);
  const title = tx(experience.title);
  const meeting = experience.meetingPoint;
  const coords = formatCoords(meeting.coords.lat, meeting.coords.lng);
  const [lead, ...paragraphs] = experience.description;

  const facts = [
    { label: c.labels.duration, value: bundle.duration(experience.durationHours) },
    { label: c.labels.groupSize, value: c.labels.upTo(experience.groupSizeMax) },
    { label: m.category, value: c.experienceCategory[experience.category] },
    ...(destination ? [{ label: c.labels.destination, value: tx(destination.name) }] : []),
  ];

  return (
    <div className="relative">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: title,
          description: tx(experience.summary),
          inLanguage: locale,
          image: experience.images.map((image) => image.src),
          touristType: c.experienceCategory[experience.category],
          disambiguatingDescription: c.brand.demoNotice,
          itinerary: {
            "@type": "ItemList",
            itemListElement: experience.schedule.map((stop, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: tx(stop.title),
              description: tx(stop.body),
            })),
          },
          ...(destination && {
            subjectOf: { "@type": "TouristDestination", name: tx(destination.name), url: `/destinations/${destination.slug}` },
          }),
        }}
      />

      <CoverHero
        image={experience.images[0]}
        height="tall"
        titleClassName="text-d2"
        eyebrow={
          <>
            <span className="text-coral">{c.experienceCategory[experience.category]}</span>
            {destination && (
              <>
                <span aria-hidden className="h-px w-8 bg-ivory/50" />
                <span>
                  {tx(destination.name)}
                  {country && <> · {tx(country.name)}</>}
                </span>
              </>
            )}
          </>
        }
        title={title}
        subtitle={tx(experience.summary)}
        meta={
          <>
            <span className="inline-flex items-center gap-2">
              <Clock aria-hidden className="size-3.5" strokeWidth={1.5} />
              {bundle.duration(experience.durationHours)}
            </span>
            <span className="inline-flex items-center gap-2">
              <Users aria-hidden className="size-3.5" strokeWidth={1.5} />
              {c.labels.upTo(experience.groupSizeMax)}
            </span>
            <span dir="ltr" data-latin="mono">
              {coords}
            </span>
          </>
        }
      >
        <FavoriteButton kind="experience" slug={experience.slug} name={title} />
      </CoverHero>

      <div className="container-x grid gap-y-16 py-16 sm:py-24 lg:grid-cols-12 lg:gap-x-10">
        <div className="min-w-0 lg:col-span-7">
          {/* About */}
          <section aria-labelledby="exp-about">
            <h2 id="exp-about" className="eyebrow mb-6 flex items-center gap-4 text-muted">
              <span aria-hidden className="h-px w-10 bg-accent" />
              {m.about}
            </h2>
            {lead && <p className="font-display text-[clamp(1.5rem,2.4vw,2.15rem)] leading-[1.25] [html[lang=ar]_&]:leading-[1.7]">{tx(lead)}</p>}
            <div className="mt-8 max-w-[62ch] space-y-5 text-[1.0625rem] leading-[1.75] text-muted [html[lang=ar]_&]:leading-[2]">
              {paragraphs.map((paragraph, i) => (
                <p key={i}>{tx(paragraph)}</p>
              ))}
            </div>
          </section>

          {/* Facts */}
          <section aria-label={m.facts} className="mt-14">
            <dl className="grid grid-cols-2 border-t border-line-strong sm:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.label} className="border-b border-line py-5 pe-4">
                  <dt className="eyebrow text-muted">{fact.label}</dt>
                  <dd className="mt-2 font-display text-xl leading-snug [html[lang=ar]_&]:leading-normal">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Highlights */}
          {experience.highlights.length > 0 && (
            <section aria-labelledby="exp-highlights" className="mt-20">
              <h2 id="exp-highlights" className="display text-d3">
                {m.highlights}
              </h2>
              <ol className="mt-8 border-t border-line-strong">
                {experience.highlights.map((highlight, i) => (
                  <Reveal as="li" key={i} delay={i * 0.05} y={16} className="flex gap-6 border-b border-line py-5">
                    <span aria-hidden className="meta w-8 shrink-0 pt-1 text-accent-text">
                      {pad2(i + 1)}
                    </span>
                    <span className="text-lead">{tx(highlight)}</span>
                  </Reveal>
                ))}
              </ol>
            </section>
          )}

          {/* Schedule */}
          {experience.schedule.length > 0 && (
            <section aria-labelledby="exp-schedule" className="mt-20">
              <h2 id="exp-schedule" className="display text-d3">
                {m.schedule}
              </h2>
              <p className="meta mb-10 mt-3 text-muted">{m.scheduleNote}</p>
              <Timeline schedule={experience.schedule} />
            </section>
          )}

          {/* Included */}
          {experience.included.length > 0 && (
            <section aria-labelledby="exp-included" className="mt-20 bg-surface p-6 sm:p-10">
              <h2 id="exp-included" className="display text-d4">
                {m.included}
              </h2>
              <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {experience.included.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent-text" strokeWidth={1.75} />
                    <span>{tx(item)}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Meeting point */}
          <section aria-labelledby="exp-meeting" className="mt-20">
            <h2 id="exp-meeting" className="display text-d3">
              {m.meetingPoint}
            </h2>
            <div className="mt-6 flex flex-wrap items-start justify-between gap-x-8 gap-y-2">
              <p className="flex items-start gap-3 text-lead">
                <MapPin aria-hidden className="mt-1.5 size-5 shrink-0 text-accent-text" strokeWidth={1.5} />
                {tx(meeting.label)}
              </p>
              <p className="meta text-muted">
                <span className="sr-only">{c.labels.coordinates}: </span>
                <span dir="ltr" data-latin="mono">
                  {coords}
                </span>
              </p>
            </div>
            <div className="mt-6 aspect-[4/3] w-full overflow-hidden border border-line sm:aspect-[16/10]">
              <LocalMap
                points={[{ id: experience.slug, name: tx(meeting.label), coords: meeting.coords }]}
                center={meeting.coords}
                zoom={14}
                activeId={experience.slug}
                label={`${m.meetingPoint}: ${tx(meeting.label)}`}
                className="size-full"
              />
            </div>
            <p className="meta mt-3 text-muted">{c.map.approx}</p>
          </section>
        </div>

        <aside id="estimate" className="scroll-mt-[calc(var(--header-h)+1rem)] lg:col-span-4 lg:col-start-9">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
            <ReservePanel experience={experience} />
          </div>
        </aside>
      </div>

      {/* Photographs */}
      {experience.images.length > 1 && (
        <section aria-labelledby="exp-gallery" className="container-x pb-20 sm:pb-28">
          <h2 id="exp-gallery" className="eyebrow mb-6 flex items-center gap-4 text-muted">
            <span aria-hidden className="h-px w-10 bg-accent" />
            {m.gallery}
          </h2>
          <Gallery images={experience.images} />
        </section>
      )}

      {/* Destination */}
      {destination && (
        <section aria-labelledby="exp-destination" className="bg-forest text-ivory">
          <div className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="eyebrow mb-5 flex items-center gap-4 text-ivory/70">
                <span aria-hidden className="h-px w-10 bg-coral" />
                {m.destinationEyebrow}
              </p>
              <h2 id="exp-destination" className="display text-d2">
                {tx(destination.name)}
              </h2>
              <p className="text-lead mt-6 max-w-md text-ivory/80">{tx(destination.summary)}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={`/destinations/${destination.slug}`} variant="light" arrow>
                  {c.actions.exploreDestination}
                </ButtonLink>
                <ButtonLink href={`/experiences?destination=${destination.slug}`} variant="light-outline">
                  {m.allExperiences}
                </ButtonLink>
              </div>
            </div>
            <DestinationPoster destination={destination} className="aspect-[4/5] sm:aspect-[16/10] lg:col-span-6 lg:col-start-7" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="container-x section-y">
          <SectionHeader eyebrow={m.relatedEyebrow} title={m.related} aside={<TextLink href="/experiences">{m.allExperiences}</TextLink>} />
          <Rail className="mt-12 md:grid-cols-3">
            {related.map((item, i) => (
              <RailItem key={item.slug} className={i === 1 ? "md:mt-16" : undefined}>
                <ExperienceCard experience={item} sizes="(min-width: 768px) 33vw, 78vw" />
              </RailItem>
            ))}
          </Rail>
        </section>
      )}

      {/* Mobile: sticky summary bar that releases before the footer */}
      <div className="sticky bottom-0 z-30 border-t border-line-strong bg-elevated/95 backdrop-blur lg:hidden">
        <div className="container-x flex items-center justify-between gap-4 py-3">
          <p className="min-w-0 text-sm">
            <span className="meta block text-muted">
              {c.labels.from} · {c.labels.demoPrice}
            </span>
            <span className="font-display text-2xl tabular-nums leading-tight">{money(experience.pricePerPerson)}</span>{" "}
            <span className="meta text-muted">{c.labels.perPerson}</span>
          </p>
          <ButtonLink href="#estimate" size="md" className="px-5">
            {m.seeEstimate}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
