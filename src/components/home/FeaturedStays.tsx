"use client";

import { StayCard } from "@/components/cards";
import { ButtonLink } from "@/components/ui/Button";
import { DemoBadge } from "@/components/ui/controls";
import { Reveal } from "@/components/ui/Reveal";
import { featuredStays } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { homeMessages } from "@/i18n/messages/home";
import { cn } from "@/lib/utils";
import { RAIL } from "./images";

/** Desktop placement inside the 8-column stay field (after the wide lead card). */
const LAYOUT: { cell: string; aspect: string; sizes: string }[] = [
  { cell: "md:col-span-4", aspect: "aspect-[4/5]", sizes: "(min-width: 1024px) 28vw, (min-width: 768px) 46vw, 76vw" },
  { cell: "md:col-span-4 md:mt-20", aspect: "aspect-[4/5] md:aspect-[3/4]", sizes: "(min-width: 1024px) 28vw, (min-width: 768px) 46vw, 76vw" },
  { cell: "md:col-span-5 md:mt-4", aspect: "aspect-[4/5] md:aspect-[4/3]", sizes: "(min-width: 1024px) 34vw, (min-width: 768px) 56vw, 76vw" },
  { cell: "md:col-span-3 md:mt-28", aspect: "aspect-[4/5] md:aspect-[3/4]", sizes: "(min-width: 1024px) 20vw, (min-width: 768px) 34vw, 76vw" },
];

/**
 * F. Extraordinary stays — a sticky editorial column beside a staggered field of stays on
 * desktop; a lead stay followed by a snap rail on small screens.
 */
export function FeaturedStays() {
  const m = useMessages(homeMessages);
  const { c } = useI18n();
  const stays = featuredStays();
  if (!stays.length) return null;

  const [lead, ...others] = stays;
  const field = others.slice(0, LAYOUT.length);

  return (
    <section aria-labelledby="home-stays" className="bg-surface">
      <div className="container-x section-y lg:grid lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <p className="eyebrow mb-5 flex items-center gap-4 text-muted">
              <span className="text-accent-text">{m.stays.index}</span>
              <span aria-hidden className="h-px w-10 bg-line-strong" />
              {m.stays.eyebrow}
            </p>
            <h2 id="home-stays" className="display text-d2 lg:text-d3 xl:text-d2">
              {m.stays.title}
            </h2>
            <p className="text-lead mt-6 max-w-md text-muted">{m.stays.lead}</p>
            <div className="mt-8 hidden flex-col items-start gap-5 lg:flex">
              <ButtonLink href="/stays" variant="outline" arrow>
                {m.stays.all}
              </ButtonLink>
              <DemoBadge />
            </div>
            <p className="meta mt-8 hidden text-muted lg:block">{c.count.stays(stays.length)}</p>
          </Reveal>
        </div>

        <div className="mt-10 lg:col-span-8 lg:mt-0">
          <Reveal>
            <StayCard stay={lead} aspect="aspect-[4/3] sm:aspect-[16/9]" sizes="(min-width: 1024px) 62vw, 100vw" />
          </Reveal>

          {field.length > 0 && (
            <div className="mt-10 md:mt-14 md:grid md:grid-cols-8 md:items-start md:gap-x-6 md:gap-y-14 lg:gap-x-8">
              <div className={cn(RAIL, "md:m-0 md:contents md:p-0")}>
                {field.map((stay, i) => (
                  <Reveal key={stay.slug} delay={(i % 2) * 0.08} className={cn("w-[76vw] shrink-0 snap-start sm:w-[46vw] md:w-auto", LAYOUT[i].cell)}>
                    <StayCard stay={stay} aspect={LAYOUT[i].aspect} sizes={LAYOUT[i].sizes} />
                  </Reveal>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 lg:hidden">
            <ButtonLink href="/stays" variant="outline" arrow>
              {m.stays.all}
            </ButtonLink>
            <DemoBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
