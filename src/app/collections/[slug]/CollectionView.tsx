"use client";

import { ArrowLeft, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { CollectionCard, DestinationPoster, ExperienceCard, StayCard } from "@/components/cards";
import { ACCENTS } from "@/components/collections/accent";
import { Rail, RailItem } from "@/components/collections/Rail";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { Button, ButtonLink, TextLink } from "@/components/ui/Button";
import { CoverHero, JsonLd } from "@/components/ui/Hero";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { collections, getCollection, getDestination, getExperience, getStay, resolve } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { collectionsMessages } from "@/i18n/messages/collections";
import type { Collection, Destination } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";
import { useStore } from "@/store";
import { toast } from "@/store/ui";

/** Poster rhythm for the destination selection (12-column grid, repeats every four). */
const POSTERS: { cell: string; aspect: string; title: string }[] = [
  { cell: "md:col-span-7", aspect: "aspect-[4/5] md:aspect-[16/11]", title: "text-d3" },
  { cell: "md:col-span-5 md:mt-28", aspect: "aspect-[4/5]", title: "text-d4" },
  { cell: "md:col-span-5", aspect: "aspect-[4/5] md:aspect-[5/6]", title: "text-d4" },
  { cell: "md:col-span-7 md:mt-20", aspect: "aspect-[4/5] md:aspect-[16/10]", title: "text-d3" },
];

const gridFor = (count: number) => (count >= 4 ? "md:grid-cols-2 lg:grid-cols-4" : "md:grid-cols-3");

export function CollectionView({ slug }: { slug: string }) {
  const { c, tx, locale } = useI18n();
  const all = useMessages(collectionsMessages);
  const m = all.detail;
  const collection = getCollection(slug);
  if (!collection) return <NotFoundView />;

  const accent = ACCENTS[collection.accent];
  const position = collections.findIndex((item) => item.slug === slug) + 1;
  const places = resolve(collection.destinationSlugs, getDestination);
  const houses = resolve(collection.staySlugs, getStay);
  const hours = resolve(collection.experienceSlugs, getExperience);
  const related = resolve(collection.relatedSlugs, getCollection);
  const [opening, ...essay] = collection.essay;
  const latin = locale === "en";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: tx(collection.title),
          description: tx(collection.description),
          inLanguage: locale,
          numberOfItems: places.length,
          itemListElement: places.map((place, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "TouristDestination", name: tx(place.name), url: `/destinations/${place.slug}` },
          })),
        }}
      />

      <CoverHero
        image={collection.cover}
        eyebrow={
          <>
            <span className={accent.onDark}>{tx(collection.kicker)}</span>
            <span aria-hidden className="h-px w-8 bg-ivory/50" />
            <span>{all.number(pad2(position), pad2(collections.length))}</span>
          </>
        }
        title={tx(collection.title)}
        meta={<span>{all.contains(places.length, houses.length, hours.length)}</span>}
      />

      {/* ── Accent band: the premise ── */}
      <section className={accent.band}>
        <div className="container-x grid gap-8 py-14 sm:py-20 lg:grid-cols-12 lg:gap-x-10">
          <div className="flex items-start justify-between gap-6 lg:col-span-3 lg:flex-col">
            <p aria-hidden className="display text-d1 opacity-90" data-latin>
              {pad2(position)}
            </p>
            <TextLink href="/collections" arrow={false} className="shrink-0">
              <span className="inline-flex items-center gap-2.5">
                <ArrowLeft aria-hidden className="flip-rtl size-4" strokeWidth={1.5} />
                {m.allCollections}
              </span>
            </TextLink>
          </div>
          <Reveal className="lg:col-span-8 lg:col-start-5">
            <p className="font-display text-[clamp(1.6rem,3.1vw,3rem)] leading-[1.18] [html[lang=ar]_&]:leading-[1.65]">{tx(collection.description)}</p>
            <p className={cn("meta mt-8 flex flex-wrap gap-x-6 gap-y-1 border-t pt-4", accent.bandRule, accent.bandMuted)}>
              {places.map((place) => (
                <span key={place.slug}>{tx(place.name)}</span>
              ))}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── The essay: magazine spread ── */}
      {opening && (
        <section aria-labelledby="collection-essay" className="container-x section-y">
          <div className="grid gap-y-10 lg:grid-cols-12 lg:gap-x-10">
            <header className="lg:col-span-3">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
                <span aria-hidden className={cn("mb-5 block h-1 w-14", accent.rule)} />
                <h2 id="collection-essay" className="eyebrow">
                  {m.essay}
                </h2>
                <p className="meta mt-2 text-muted">{m.essayBy}</p>
              </div>
            </header>

            <div className="lg:col-span-7 lg:col-start-5">
              <p
                className={cn(
                  "text-[clamp(1.2rem,1.6vw,1.45rem)] leading-[1.6] [html[lang=ar]_&]:leading-[2]",
                  latin &&
                    "first-letter:float-start first-letter:me-3 first-letter:mt-1.5 first-letter:font-display first-letter:text-[4.6em] first-letter:leading-[0.72]",
                  latin && accent.firstLetter,
                )}
              >
                {tx(opening)}
              </p>

              <Reveal as="div" className="my-12 sm:my-16 lg:-ms-[22%]">
                <figure className={cn("border-s-4 ps-6 sm:ps-10", accent.border)}>
                  <blockquote className={cn("display text-d3", accent.text)}>
                    <p>{tx(collection.kicker)}</p>
                  </blockquote>
                  <figcaption className="meta mt-4 text-muted">
                    {tx(collection.title)} — {all.number(pad2(position), pad2(collections.length))}
                  </figcaption>
                </figure>
              </Reveal>

              <div className="max-w-[64ch] space-y-6 text-[1.0625rem] leading-[1.8] text-fg/90 [html[lang=ar]_&]:text-[1.125rem] [html[lang=ar]_&]:leading-[2.1]">
                {essay.map((paragraph, i) => (
                  <p key={i}>{tx(paragraph)}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Destinations ── */}
      {places.length > 0 && (
        <section aria-labelledby="collection-places" className="container-x pb-20 sm:pb-32">
          <SectionOpener id="collection-places" eyebrow={m.destinations} title={m.destinationsTitle} count={c.count.destinations(places.length)} rule={accent.rule} />
          <Rail className="mt-10 sm:mt-14 md:grid-cols-12">
            {places.map((place, i) => {
              const slot = POSTERS[i % POSTERS.length];
              return (
                <RailItem key={place.slug} className={slot.cell}>
                  <p className="meta mb-3 flex items-center gap-3 text-muted">
                    <span className={accent.text}>{m.stop(pad2(i + 1), pad2(places.length))}</span>
                    <span aria-hidden className="h-px flex-1 bg-line" />
                  </p>
                  <DestinationPoster destination={place} className={slot.aspect} titleClassName={slot.title} sizes="(min-width: 768px) 58vw, 78vw" />
                </RailItem>
              );
            })}
          </Rail>
        </section>
      )}

      {/* ── Stays ── */}
      {houses.length > 0 && (
        <section aria-labelledby="collection-stays" className="bg-surface">
          <div className="container-x section-y">
            <SectionOpener id="collection-stays" eyebrow={m.stays} title={m.staysTitle} count={c.count.stays(houses.length)} rule={accent.rule} />
            <Rail className={cn("mt-10 sm:mt-14", gridFor(houses.length))}>
              {houses.map((stay, i) => (
                <RailItem key={stay.slug} className={i % 2 === 1 ? "lg:mt-14" : undefined}>
                  <StayCard stay={stay} aspect={i % 2 === 1 ? "aspect-[4/5]" : "aspect-[4/3] md:aspect-[5/6]"} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 78vw" />
                </RailItem>
              ))}
            </Rail>
          </div>
        </section>
      )}

      {/* ── Experiences ── */}
      {hours.length > 0 && (
        <section aria-labelledby="collection-experiences" className="container-x section-y">
          <SectionOpener id="collection-experiences" eyebrow={m.experiences} title={m.experiencesTitle} count={c.count.experiences(hours.length)} rule={accent.rule} />
          <Rail className={cn("mt-10 sm:mt-14", gridFor(hours.length))}>
            {hours.map((experience, i) => (
              <RailItem key={experience.slug} className={i % 2 === 0 ? "lg:mt-14" : undefined}>
                <ExperienceCard experience={experience} sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 78vw" />
              </RailItem>
            ))}
          </Rail>
        </section>
      )}

      {places.length > 0 && <PlanBand collection={collection} places={places} />}

      {/* ── Related ── */}
      {related.length > 0 && (
        <section aria-labelledby="collection-related" className="container-x section-y">
          <SectionOpener id="collection-related" eyebrow={m.related} title={m.relatedTitle} rule={accent.rule} />
          <Rail className="mt-10 sm:mt-14 md:grid-cols-3">
            {related.map((item, i) => (
              <RailItem key={item.slug} className={i === 1 ? "md:mt-16" : undefined}>
                <CollectionCard
                  collection={item}
                  index={collections.findIndex((entry) => entry.slug === item.slug)}
                  className="aspect-[4/5]"
                  titleClassName="text-d4"
                  sizes="(min-width: 768px) 33vw, 78vw"
                />
              </RailItem>
            ))}
          </Rail>
        </section>
      )}
    </>
  );
}

function SectionOpener({ id, eyebrow, title, count, rule }: { id: string; eyebrow: string; title: string; count?: string; rule: string }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
      <div>
        <p className="eyebrow mb-5 flex items-center gap-4 text-muted">
          <span aria-hidden className={cn("h-1 w-10", rule)} />
          {eyebrow}
        </p>
        <h2 id={id} className="display text-d2">
          {title}
        </h2>
      </div>
      {count && <p className="meta text-muted">{count}</p>}
    </header>
  );
}

/** CTA band: hand the collection's destinations to the planner. */
function PlanBand({ collection, places }: { collection: Collection; places: Destination[] }) {
  const { tx } = useI18n();
  const m = useMessages(collectionsMessages).detail;
  const router = useRouter();
  const patchDraft = useStore((s) => s.patchDraft);
  const accent = ACCENTS[collection.accent];
  const first = places[0];

  const addAll = () => {
    const current = useStore.getState().draft.destinationSlugs;
    const slugs = places.map((place) => place.slug);
    patchDraft({ destinationSlugs: [...current, ...slugs.filter((slug) => !current.includes(slug))] });
    toast(m.addedAll(slugs.length), { tone: "success" });
    router.push("/plan");
  };

  return (
    <section aria-labelledby="collection-plan" className="relative overflow-hidden bg-ink text-ivory">
      <Picture image={collection.cover} decorative sizes="100vw" quality={60} className="absolute inset-0 bg-ink" />
      <div aria-hidden className="absolute inset-0 bg-ink/75" />
      <div className="container-x relative grid gap-10 py-20 sm:py-28 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className={cn("eyebrow mb-5 flex items-center gap-4", accent.onDark)}>
            <span aria-hidden className={cn("h-1 w-10", accent.rule)} />
            {m.ctaEyebrow}
          </p>
          <h2 id="collection-plan" className="display text-d2">
            {m.ctaTitle}
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p className="text-lead text-ivory/85">{m.ctaBody}</p>
          <ol className="meta mt-6 flex flex-wrap gap-x-5 gap-y-1 border-y border-ivory/25 py-4 text-ivory/80">
            {places.map((place, i) => (
              <li key={place.slug}>
                <span className={accent.onDark}>{pad2(i + 1)}</span> {tx(place.name)}
              </li>
            ))}
          </ol>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ButtonLink href={`/plan?destination=${first.slug}`} variant="light" size="lg" arrow>
              {m.planFirst}
            </ButtonLink>
            {places.length > 1 && (
              <Button variant="light-outline" size="lg" onClick={addAll} icon={<Plus aria-hidden className="size-4" strokeWidth={1.5} />}>
                {m.addAll(places.length)}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
