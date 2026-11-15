"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { ArticleCard } from "@/components/cards";
import { Rail, RailItem } from "@/components/collections/Rail";
import { ArticleBody } from "@/components/journal/ArticleBody";
import { ReadingBar, ReadingRail } from "@/components/journal/ReadingProgress";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { TextLink } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/Hero";
import { Picture } from "@/components/ui/Picture";
import { MaskReveal, Reveal, SplitText } from "@/components/ui/Reveal";
import { articlesNewestFirst, getArticle, getCountry, getDestination, resolve } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { journalMessages } from "@/i18n/messages/journal";

export function ArticleView({ slug }: { slug: string }) {
  const { c, tx, date, locale } = useI18n();
  const all = useMessages(journalMessages);
  const m = all.article;
  const bodyRef = useRef<HTMLDivElement>(null);
  const article = getArticle(slug);
  if (!article) return <NotFoundView />;

  const destination = article.destinationSlug ? getDestination(article.destinationSlug) : undefined;
  const country = destination ? getCountry(destination.countryCode) : undefined;
  const related = resolve(article.relatedSlugs, getArticle)
    .filter((item) => item.slug !== slug)
    .slice(0, 3);
  const ordered = articlesNewestFirst();
  const position = ordered.findIndex((item) => item.slug === slug);
  const next = ordered.length > 1 ? ordered[(position + 1) % ordered.length] : undefined;
  const title = tx(article.title);

  return (
    <article>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          alternativeHeadline: tx(article.subtitle),
          description: tx(article.excerpt),
          image: [article.cover.src],
          datePublished: article.date,
          inLanguage: locale,
          articleSection: c.articleCategory[article.category],
          timeRequired: `PT${article.readingMinutes}M`,
          author: { "@type": "Person", name: tx(article.author.name), jobTitle: tx(article.author.role), description: m.bylineNote },
          publisher: { "@type": "Organization", name: c.brand.name, description: c.brand.demoNotice },
          mainEntityOfPage: `/journal/${article.slug}`,
        }}
      />

      {/* ── Title block ── */}
      <header className="container-x pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+3.5rem)]">
        <p className="eyebrow flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line-strong pb-4 text-muted">
          <Link href="/journal" className="inline-flex min-h-11 items-center gap-2.5 text-fg">
            <ArrowLeft aria-hidden className="flip-rtl size-4" strokeWidth={1.5} />
            <span className="link-line pb-0.5">{m.backLabel}</span>
          </Link>
          <Link href={`/journal?category=${article.category}`} className="inline-flex min-h-11 items-center text-accent-text">
            <span className="link-line pb-0.5">{c.articleCategory[article.category]}</span>
          </Link>
        </p>
        <div className="grid gap-8 py-10 sm:py-16 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <div className="lg:col-span-8">
            <SplitText as="h1" text={title} immediate delay={0.25} className="display max-w-[18ch] text-d2" />
            <Reveal delay={0.55}>
              <p className="mt-6 max-w-2xl font-display text-[clamp(1.3rem,2.1vw,1.9rem)] leading-[1.3] text-muted [html[lang=ar]_&]:leading-[1.75]">
                {tx(article.subtitle)}
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.7} className="lg:col-span-4">
            <dl className="border-t border-line-strong text-sm">
              <div className="flex items-baseline justify-between gap-6 border-b border-line py-3">
                <dt className="eyebrow text-muted">{m.words}</dt>
                <dd className="text-end">
                  <span className="block font-medium">{tx(article.author.name)}</span>
                  <span className="meta block text-muted">{tx(article.author.role)}</span>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-line py-3">
                <dt className="eyebrow text-muted">{m.published}</dt>
                <dd>
                  <time dateTime={article.date}>{date(article.date, "long")}</time>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-line py-3">
                <dt className="eyebrow text-muted">{c.labels.duration}</dt>
                <dd>{c.count.minutes(article.readingMinutes)}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </header>

      {/* ── Cover ── */}
      <figure className="container-x">
        <MaskReveal immediate delay={0.5} className="relative aspect-[4/5] sm:aspect-[16/9]">
          <Picture image={article.cover} sizes="100vw" priority quality={78} className="absolute inset-0" />
        </MaskReveal>
        {article.cover.caption && <figcaption className="meta mt-3 text-muted">{tx(article.cover.caption)}</figcaption>}
      </figure>

      {/* ── Body with reading progress ── */}
      <div className="relative">
        <div className="container-x grid pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-x-10">
          <aside className="hidden lg:col-span-2 lg:block">
            <ReadingRail target={bodyRef} />
          </aside>
          <div ref={bodyRef} className="min-w-0 lg:col-span-8">
            <ArticleBody blocks={article.body} />
            <p className="mx-auto mt-14 flex max-w-[66ch] items-center gap-4 text-muted">
              <span aria-hidden className="h-px flex-1 bg-line-strong" />
              <span className="eyebrow">{m.endMark}</span>
              <span aria-hidden className="size-1.5 rotate-45 bg-accent" />
            </p>
          </div>
        </div>
        <ReadingBar target={bodyRef} />
      </div>

      {/* ── Byline & place ── */}
      <div className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-x-10">
        <section aria-label={m.words} className="lg:col-span-4 lg:col-start-3">
          <p className="eyebrow mb-4 text-muted">{m.words}</p>
          <p className="font-display text-3xl leading-tight [html[lang=ar]_&]:leading-normal">{tx(article.author.name)}</p>
          <p className="mt-2 text-muted">{tx(article.author.role)}</p>
          <p className="meta mt-4 text-muted">{m.bylineNote}</p>
        </section>

        {destination && (
          <section aria-labelledby="article-place" className="group relative grid grid-cols-[7rem_1fr] items-center gap-5 border-y border-line-strong py-5 sm:grid-cols-[10rem_1fr] sm:gap-8 lg:col-span-6">
            <Picture image={destination.cover} decorative sizes="10rem" className="aspect-[4/5]" imgClassName="transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.05]" />
            <div className="min-w-0">
              <p className="eyebrow text-muted">{m.placeEyebrow}</p>
              <h2 id="article-place" className="display mt-2 text-d4">
                <Link href={`/destinations/${destination.slug}`} className="after:absolute after:inset-0">
                  {tx(destination.name)}
                </Link>
              </h2>
              <p className="meta mt-1 text-muted">
                {country && <>{tx(country.name)} · </>}
                {tx(destination.region)}
              </p>
              <p className="label-caps mt-4 inline-flex items-center gap-2.5 text-accent-text">
                {m.placeCta}
                <span aria-hidden className="flip-rtl inline-flex">
                  <ArrowRight className="size-4 transition-transform duration-500 ease-expo group-hover:translate-x-1.5" strokeWidth={1.5} />
                </span>
              </p>
            </div>
          </section>
        )}
      </div>

      {/* ── Related ── */}
      {related.length > 0 && (
        <section aria-labelledby="article-related" className="bg-surface">
          <div className="container-x section-y">
            <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
              <div>
                <p className="eyebrow mb-5 flex items-center gap-4 text-muted">
                  <span aria-hidden className="h-px w-10 bg-accent" />
                  {m.related}
                </p>
                <h2 id="article-related" className="display text-d2">
                  {m.relatedTitle}
                </h2>
              </div>
              <TextLink href="/journal">{all.all}</TextLink>
            </header>
            <Rail className="mt-12 md:grid-cols-3">
              {related.map((item, i) => (
                <RailItem key={item.slug} className={i === 1 ? "md:mt-16" : undefined}>
                  <ArticleCard article={item} aspect={i === 1 ? "aspect-[4/5]" : "aspect-[3/2]"} sizes="(min-width: 768px) 33vw, 78vw" />
                </RailItem>
              ))}
            </Rail>
          </div>
        </section>
      )}

      {/* ── Next story ── */}
      {next && (
        <aside aria-label={m.nextEyebrow} className="group relative flex min-h-[70svh] overflow-hidden bg-ink text-ivory">
          <Picture
            image={next.cover}
            decorative
            sizes="100vw"
            quality={70}
            className="absolute inset-0 bg-ink"
            imgClassName="transition-transform duration-[2s] ease-expo group-hover:scale-[1.05]"
          />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/55" />
          <div className="container-x relative mt-auto w-full pb-12 pt-24 sm:pb-16">
            <p className="eyebrow mb-5 flex items-center gap-4 text-ivory/80">
              <span aria-hidden className="h-px w-10 bg-coral" />
              {m.nextEyebrow}
              <span className="text-coral">{c.articleCategory[next.category]}</span>
            </p>
            <h2 className="display max-w-[18ch] text-d2">
              <Link href={`/journal/${next.slug}`} className="after:absolute after:inset-0">
                {tx(next.title)}
              </Link>
            </h2>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
              <p className="max-w-xl text-lead text-ivory/85">{tx(next.subtitle)}</p>
              <p className="meta flex items-center gap-4 text-ivory/75">
                <span>
                  {tx(next.author.name)} · {c.count.minutes(next.readingMinutes)}
                </span>
                <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full border border-ivory/40 transition-colors duration-500 group-hover:bg-ivory group-hover:text-ink">
                  <ArrowRight className="flip-rtl size-5" strokeWidth={1.5} />
                </span>
              </p>
            </div>
          </div>
        </aside>
      )}
    </article>
  );
}
