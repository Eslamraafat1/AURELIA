"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { CollectionCard } from "@/components/cards";
import { ACCENTS } from "@/components/collections/accent";
import { CollectionIndex } from "@/components/collections/CollectionIndex";
import { EmptyState } from "@/components/ui/controls";
import { JsonLd, PageIntro } from "@/components/ui/Hero";
import { Picture } from "@/components/ui/Picture";
import { MaskReveal, Reveal, SplitText } from "@/components/ui/Reveal";
import { collections } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { collectionsMessages } from "@/i18n/messages/collections";
import { cn, pad2 } from "@/lib/utils";

/** Asymmetric magazine sequence on the 12-column grid; repeats if the list grows. */
const SEQUENCE: { cell: string; aspect: string; title: string; sizes: string }[] = [
  { cell: "md:col-span-7", aspect: "aspect-[4/5] md:aspect-[16/11]", title: "text-d3", sizes: "(min-width: 768px) 58vw, 100vw" },
  { cell: "md:col-span-5 md:mt-32", aspect: "aspect-[5/6] md:aspect-[4/5]", title: "text-d4", sizes: "(min-width: 768px) 42vw, 100vw" },
  { cell: "md:col-span-4", aspect: "aspect-[4/5] md:aspect-[3/4]", title: "text-d4", sizes: "(min-width: 768px) 33vw, 100vw" },
  { cell: "md:col-span-8 md:mt-24", aspect: "aspect-[5/6] md:aspect-[16/9]", title: "text-d3", sizes: "(min-width: 768px) 66vw, 100vw" },
  { cell: "md:col-span-6 md:col-start-2", aspect: "aspect-[4/5]", title: "text-d3", sizes: "(min-width: 768px) 50vw, 100vw" },
  { cell: "md:col-span-4 md:col-start-9 md:mt-40", aspect: "aspect-[5/6] md:aspect-[3/4]", title: "text-d4", sizes: "(min-width: 768px) 33vw, 100vw" },
  { cell: "md:col-span-5", aspect: "aspect-[4/5]", title: "text-d4", sizes: "(min-width: 768px) 42vw, 100vw" },
  { cell: "md:col-span-7 md:mt-24", aspect: "aspect-[5/6] md:aspect-[16/10]", title: "text-d3", sizes: "(min-width: 768px) 58vw, 100vw" },
];

export function CollectionsView() {
  const { c, tx } = useI18n();
  const m = useMessages(collectionsMessages);
  const [featured, ...rest] = collections;
  const total = pad2(collections.length);

  if (!featured) {
    return (
      <>
        <PageIntro eyebrow={m.eyebrow} title={m.title} lead={m.lead} />
        <div className="container-x pb-32">
          <EmptyState title={m.empty} />
        </div>
      </>
    );
  }

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: m.meta.title,
          numberOfItems: collections.length,
          itemListElement: collections.map((collection, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: tx(collection.title),
            url: `/collections/${collection.slug}`,
          })),
        }}
      />

      {/* ── Masthead ── */}
      <section className="container-x pt-[calc(var(--header-h)+2.5rem)] sm:pt-[calc(var(--header-h)+4rem)]">
        <p className="eyebrow flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line-strong pb-4 text-muted">
          <span className="flex items-center gap-4">
            <span aria-hidden className="h-px w-10 bg-accent" />
            {m.eyebrow}
          </span>
          <span>{m.volume(collections.length)}</span>
        </p>
        <div className="grid gap-8 py-10 sm:py-14 lg:grid-cols-12 lg:items-end">
          <SplitText as="h1" text={m.title} immediate delay={0.3} className="display text-d1 lg:col-span-8" />
          <Reveal delay={0.7} className="lg:col-span-4">
            <p className="text-lead text-muted">{m.lead}</p>
          </Reveal>
        </div>
      </section>

      {/* ── Featured collection ── */}
      <section aria-label={m.featured} className="container-x">
        <article className="group relative text-ivory">
          <MaskReveal immediate delay={0.5} className="relative h-[78svh] min-h-[30rem] bg-ink">
            <Picture
              image={featured.cover}
              sizes="100vw"
              priority
              quality={78}
              className="absolute inset-0 bg-ink"
              imgClassName="transition-transform duration-[1.8s] ease-expo group-hover:scale-[1.04]"
            />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/40" />
          </MaskReveal>
          <p className="eyebrow absolute inset-x-5 top-5 flex items-center justify-between gap-4 sm:inset-x-10 sm:top-9">
            <span>{m.featured}</span>
            <span className="text-ivory/75">
              {pad2(1)} / {total}
            </span>
          </p>
          <div className="absolute inset-x-5 bottom-6 grid gap-6 sm:inset-x-10 sm:bottom-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className={cn("eyebrow mb-4", ACCENTS[featured.accent].onDark)}>{tx(featured.kicker)}</p>
              <h2 className="display text-d2">
                <Link href={`/collections/${featured.slug}`} className="after:absolute after:inset-0">
                  {tx(featured.title)}
                </Link>
              </h2>
            </div>
            <div className="lg:col-span-4">
              <p className="line-clamp-3 text-sm text-ivory/85 sm:text-base">{tx(featured.description)}</p>
              <p className="mt-4 flex items-center justify-between gap-4 border-t border-ivory/30 pt-4 text-sm">
                <span className="meta text-ivory/75">
                  {m.contains(featured.destinationSlugs.length, featured.staySlugs.length, featured.experienceSlugs.length)}
                </span>
                <span className="label-caps inline-flex shrink-0 items-center gap-2 !text-[0.6875rem]">
                  {c.actions.viewCollection}
                  <ArrowUpRight aria-hidden className="flip-rtl size-4" strokeWidth={1.5} />
                </span>
              </p>
            </div>
          </div>
        </article>
      </section>

      {/* ── The edit: asymmetric sequence ── */}
      {rest.length > 0 && (
        <section aria-labelledby="collections-edit" className="container-x section-y">
          <h2 id="collections-edit" className="eyebrow mb-10 flex items-center gap-4 text-muted sm:mb-16">
            <span className="text-accent-text">{m.sequenceTitle}</span>
            <span aria-hidden className="h-px flex-1 bg-line" />
            <span>
              {pad2(2)} — {total}
            </span>
          </h2>
          <ul className="grid gap-x-8 gap-y-8 md:grid-cols-12 md:gap-y-24">
            {rest.map((collection, i) => {
              const slot = SEQUENCE[i % SEQUENCE.length];
              return (
                <Reveal as="li" key={collection.slug} delay={(i % 2) * 0.08} className={slot.cell}>
                  <CollectionCard collection={collection} index={i + 1} className={slot.aspect} titleClassName={slot.title} sizes={slot.sizes} />
                </Reveal>
              );
            })}
          </ul>
        </section>
      )}

      <CollectionIndex collections={collections} />
    </>
  );
}
