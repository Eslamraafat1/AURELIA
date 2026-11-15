"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ArticleCard } from "@/components/cards";
import { TextLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/controls";
import { Picture } from "@/components/ui/Picture";
import { MaskReveal, Reveal } from "@/components/ui/Reveal";
import { articles, articlesNewestFirst, featuredArticle } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { homeMessages } from "@/i18n/messages/home";
import type { Article } from "@/lib/types";
import { cn } from "@/lib/utils";
import { RAIL } from "./images";

/**
 * J. Journal preview — the featured story set large as an editorial spread, with the two most
 * recent other stories beside it (a snap rail on small screens).
 */
export function JournalPreview() {
  const m = useMessages(homeMessages);
  const { tx, c, date } = useI18n();
  const featured: Article | undefined = articles.length ? featuredArticle() : undefined;
  if (!featured) return null;
  const more = articlesNewestFirst()
    .filter((article) => article.slug !== featured.slug)
    .slice(0, 2);

  return (
    <section aria-labelledby="home-journal" className="container-x section-y">
      <SectionHeader
        index={m.journal.index}
        eyebrow={m.journal.eyebrow}
        title={<span id="home-journal">{m.journal.title}</span>}
        aside={
          <div className="flex flex-col gap-4 md:items-end">
            <p className="max-w-xs text-muted">{m.journal.lead}</p>
            <TextLink href="/journal">{m.journal.all}</TextLink>
          </div>
        }
      />

      <div className="mt-10 grid gap-y-12 md:mt-16 lg:grid-cols-12 lg:gap-x-8">
        {/* Featured story */}
        <article className="group relative lg:col-span-8">
          <MaskReveal>
            <div className="relative aspect-[4/5] sm:aspect-[16/10]">
              <Picture
                image={featured.cover}
                sizes="(min-width: 1024px) 64vw, 100vw"
                className="absolute inset-0"
                imgClassName="transition-transform duration-[1.6s] ease-expo group-hover:scale-[1.05]"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-transparent sm:hidden" />
              <span className="eyebrow absolute start-4 top-4 bg-ivory px-2.5 py-1.5 text-ink">{m.journal.featured}</span>
            </div>
          </MaskReveal>
          <Reveal className="absolute inset-x-0 bottom-0 p-4 text-ivory sm:static sm:mt-6 sm:grid sm:grid-cols-8 sm:gap-x-8 sm:p-0 sm:text-fg">
            <div className="sm:col-span-5">
              <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-ivory/80 sm:text-muted">
                <span className="text-coral sm:text-accent-text">{c.articleCategory[featured.category]}</span>
                <span aria-hidden>·</span>
                <span>{c.count.minutes(featured.readingMinutes)}</span>
              </p>
              <h3 className="display mt-3 text-[clamp(1.9rem,4vw,3.75rem)]">
                <Link href={`/journal/${featured.slug}`} className="after:absolute after:inset-0">
                  {tx(featured.title)}
                </Link>
              </h3>
            </div>
            <div className="mt-8 hidden sm:col-span-3 sm:mt-1 sm:block">
              <p className="line-clamp-4 text-muted">{tx(featured.excerpt)}</p>
              <p className="meta mt-4 text-muted">
                {tx(featured.author.name)} — <time dateTime={featured.date}>{date(featured.date, "long")}</time>
              </p>
              <p className="label-caps mt-5 inline-flex items-center gap-2">
                {c.actions.readStory}
                <ArrowUpRight aria-hidden className="flip-rtl size-4" strokeWidth={1.5} />
              </p>
            </div>
          </Reveal>
        </article>

        {/* Two more */}
        {more.length > 0 && (
          <div className={cn(RAIL, "gap-5 lg:col-span-4 lg:m-0 lg:flex-col lg:gap-10 lg:overflow-visible lg:border-s lg:border-line lg:p-0 lg:ps-8")}>
            {more.map((article, i) => (
              <Reveal key={article.slug} delay={i * 0.1} className="w-[76vw] shrink-0 snap-start sm:w-[44vw] lg:w-auto">
                <ArticleCard article={article} aspect="aspect-[3/2]" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 44vw, 76vw" showExcerpt={false} titleClassName="text-2xl" />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
