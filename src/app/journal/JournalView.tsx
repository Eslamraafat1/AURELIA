"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArticleCard } from "@/components/cards";
import { Button } from "@/components/ui/Button";
import { Chip, EmptyState, SearchInput } from "@/components/ui/controls";
import { JsonLd } from "@/components/ui/Hero";
import { Picture } from "@/components/ui/Picture";
import { MaskReveal, Reveal, SplitText } from "@/components/ui/Reveal";
import { articles, articlesNewestFirst, featuredArticle } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { journalMessages } from "@/i18n/messages/journal";
import type { Article, ArticleCategory } from "@/lib/types";
import { cn, normalize, pad2 } from "@/lib/utils";

const CATEGORIES: ArticleCategory[] = ["travel-stories", "guides", "architecture", "culture", "food", "photography", "inspiration"];

/** Magazine rhythm on the 12-column grid; repeats every seven stories. */
const LAYOUT: { cell: string; aspect: string; title?: string; sizes: string; excerpt: boolean }[] = [
  { cell: "md:col-span-7", aspect: "aspect-[4/3] md:aspect-[3/2]", title: "text-[1.75rem] sm:text-4xl", sizes: "(min-width: 768px) 58vw, 100vw", excerpt: true },
  { cell: "md:col-span-4 md:col-start-9 md:mt-24", aspect: "aspect-[4/3] md:aspect-[4/5]", sizes: "(min-width: 768px) 33vw, 100vw", excerpt: true },
  { cell: "md:col-span-4", aspect: "aspect-[4/3]", sizes: "(min-width: 768px) 33vw, 100vw", excerpt: false },
  { cell: "md:col-span-4 md:mt-16", aspect: "aspect-[4/3] md:aspect-[4/5]", sizes: "(min-width: 768px) 33vw, 100vw", excerpt: true },
  { cell: "md:col-span-4", aspect: "aspect-[4/3]", sizes: "(min-width: 768px) 33vw, 100vw", excerpt: false },
  { cell: "md:col-span-5 md:col-start-2", aspect: "aspect-[4/3] md:aspect-[3/2]", sizes: "(min-width: 768px) 42vw, 100vw", excerpt: true },
  { cell: "md:col-span-5 md:mt-28", aspect: "aspect-[4/3] md:aspect-[4/5]", sizes: "(min-width: 768px) 42vw, 100vw", excerpt: true },
];

const haystackOf = (a: Article) =>
  normalize([a.title.en, a.title.ar, a.subtitle.en, a.subtitle.ar, a.excerpt.en, a.excerpt.ar, a.author.name.en, a.author.name.ar].join(" "));

export function JournalView({ initialCategory }: { initialCategory: ArticleCategory | null }) {
  const { c, tx, date } = useI18n();
  const m = useMessages(journalMessages);
  const [category, setCategory] = useState<ArticleCategory | null>(initialCategory);
  const [query, setQuery] = useState("");

  const newest = useMemo(() => articlesNewestFirst(), []);
  const cover = articles.length ? featuredArticle() : undefined;

  /** Search applied, category not — so the section chips can show honest counts. */
  const searched = useMemo(() => {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    if (!words.length) return newest;
    return newest.filter((article) => {
      const haystack = haystackOf(article);
      return words.every((word) => haystack.includes(word));
    });
  }, [newest, query]);

  const filtering = !!category || !!query.trim();
  const results = useMemo(() => {
    const list = category ? searched.filter((a) => a.category === category) : searched;
    // The cover story is shown large above the grid while nothing is being filtered.
    return filtering || !cover ? list : list.filter((a) => a.slug !== cover.slug);
  }, [searched, category, filtering, cover]);

  const contributors = useMemo(() => {
    const map = new Map<string, { author: Article["author"]; count: number }>();
    for (const article of articles) {
      const entry = map.get(article.author.name.en);
      if (entry) entry.count += 1;
      else map.set(article.author.name.en, { author: article.author, count: 1 });
    }
    return [...map.values()].sort((a, b) => b.count - a.count);
  }, []);

  const reset = () => {
    setCategory(null);
    setQuery("");
  };

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          name: `AURELIA — ${m.meta.title}`,
          description: m.meta.description,
          blogPost: newest.slice(0, 12).map((article) => ({
            "@type": "BlogPosting",
            headline: tx(article.title),
            datePublished: article.date,
            url: `/journal/${article.slug}`,
            author: { "@type": "Person", name: tx(article.author.name) },
          })),
        }}
      />

      {/* ── Masthead ── */}
      <header className="container-x pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+3rem)]">
        <p className="meta flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-line-strong pb-3 text-muted">
          <span>{m.issue(articles.length)}</span>
          {newest[0] && (
            <span>
              {m.latest} · <time dateTime={newest[0].date}>{date(newest[0].date, "long")}</time>
            </span>
          )}
        </p>
        <div className="py-8 text-center sm:py-12">
          <p className="eyebrow mb-3 text-accent-text" data-latin="mono">
            {m.mastheadKicker}
          </p>
          <SplitText as="h1" text={m.title} immediate delay={0.25} className="display text-[clamp(4.2rem,19vw,17rem)]" />
        </div>
        <p className="border-y border-line-strong py-4 text-center text-lead text-muted">{m.tagline}</p>
      </header>

      {/* ── Cover story ── */}
      {cover && !filtering && (
        <section aria-label={m.featured} className="container-x pt-10 sm:pt-16">
          <article className="group relative grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
            <MaskReveal immediate delay={0.45} className="relative aspect-[4/5] sm:aspect-[16/10] lg:col-span-8">
              <Picture
                image={cover.cover}
                sizes="(min-width: 1024px) 66vw, 100vw"
                priority
                quality={78}
                className="absolute inset-0"
                imgClassName="transition-transform duration-[1.8s] ease-expo group-hover:scale-[1.04]"
              />
            </MaskReveal>
            <Reveal delay={0.6} className="lg:col-span-4 lg:pb-2">
              <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
                <span className="bg-primary px-2.5 py-1.5 text-on-primary">{m.featured}</span>
                <span className="text-accent-text">{c.articleCategory[cover.category]}</span>
              </p>
              <h2 className="display mt-5 text-d3">
                <Link href={`/journal/${cover.slug}`} className="after:absolute after:inset-0">
                  {tx(cover.title)}
                </Link>
              </h2>
              <p className="text-lead mt-5 text-muted">{tx(cover.subtitle)}</p>
              <p className="mt-6 border-t border-line pt-4 text-sm">
                <span className="block font-medium">{m.by(tx(cover.author.name))}</span>
                <span className="meta mt-1 block text-muted">
                  {tx(cover.author.role)} · <time dateTime={cover.date}>{date(cover.date, "long")}</time> · {c.count.minutes(cover.readingMinutes)}
                </span>
              </p>
            </Reveal>
          </article>
        </section>
      )}

      {/* ── Sections & search ── */}
      <section aria-labelledby="journal-stories" className="container-x pb-24 pt-16 sm:pb-32 sm:pt-24">
        <div className="grid gap-6 border-b border-line pb-6 lg:grid-cols-12 lg:items-end">
          <h2 id="journal-stories" className="display text-d3 lg:col-span-7">
            {filtering ? m.resultsTitle : m.latestTitle}
          </h2>
          <SearchInput value={query} onChange={setQuery} label={m.searchLabel} placeholder={m.searchPlaceholder} className="lg:col-span-5" />
        </div>
        <div
          role="group"
          aria-label={m.filtersLabel}
          className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] mt-6 flex gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
        >
          <Chip active={!category} onClick={() => setCategory(null)} count={searched.length}>
            {m.all}
          </Chip>
          {CATEGORIES.map((key) => (
            <Chip key={key} active={category === key} onClick={() => setCategory(category === key ? null : key)} count={searched.filter((a) => a.category === key).length}>
              {c.articleCategory[key]}
            </Chip>
          ))}
        </div>
        <div className="mt-4 flex min-h-11 flex-wrap items-center justify-between gap-4">
          <p className="meta text-muted" role="status" aria-live="polite">
            {filtering ? m.found(results.length) : m.issue(articles.length)}
          </p>
          {filtering && (
            <Button variant="ghost" onClick={reset}>
              {m.clear}
            </Button>
          )}
        </div>

        {results.length === 0 ? (
          <EmptyState
            className="mt-8"
            title={m.emptyTitle}
            body={m.emptyBody}
            action={
              <Button variant="outline" onClick={reset}>
                {m.clear}
              </Button>
            }
          />
        ) : (
          <ul className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-12 md:gap-y-24">
            {results.map((article, i) => {
              const slot = LAYOUT[i % LAYOUT.length];
              return (
                <Reveal as="li" key={article.slug} delay={(i % 3) * 0.06} className={cn("border-t border-line pt-4", slot.cell)}>
                  <p aria-hidden className="meta mb-4 text-muted">
                    {pad2(i + 1)}
                  </p>
                  <ArticleCard article={article} aspect={slot.aspect} sizes={slot.sizes} showExcerpt={slot.excerpt} titleClassName={slot.title} />
                  <p className="meta mt-1 text-muted">{tx(article.author.role)}</p>
                </Reveal>
              );
            })}
          </ul>
        )}
      </section>

      {/* ── Contributors ── */}
      {contributors.length > 0 && (
        <section aria-labelledby="journal-contributors" className="bg-surface">
          <div className="container-x grid gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-x-10">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-5 flex items-center gap-4 text-muted">
                <span aria-hidden className="h-px w-10 bg-accent" />
                {m.contributors}
              </p>
              <h2 id="journal-contributors" className="display text-d3">
                {m.contributorsTitle}
              </h2>
              <p className="meta mt-6 max-w-xs text-muted">{m.contributorsNote}</p>
            </div>
            <ul className="border-t border-line-strong lg:col-span-7 lg:col-start-6">
              {contributors.map(({ author, count }) => (
                <li key={author.name.en} className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-line py-5 sm:grid-cols-[1fr_1fr_auto]">
                  <span className="font-display text-2xl leading-tight [html[lang=ar]_&]:leading-normal">{tx(author.name)}</span>
                  <span className="order-3 col-span-2 text-sm text-muted sm:order-none sm:col-span-1">{tx(author.role)}</span>
                  <span className="meta text-muted">{m.storiesBy(count)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
