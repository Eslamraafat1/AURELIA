"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { ExperienceCard } from "@/components/cards";
import { TextLink } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/controls";
import { Reveal } from "@/components/ui/Reveal";
import { featuredExperiences } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { homeMessages } from "@/i18n/messages/home";
import { cn, pad2 } from "@/lib/utils";
import { RAIL } from "./images";

/**
 * G. Experiences worth remembering — a native snap rail on every screen size. On desktop the
 * cards step up and down for rhythm and two buttons page the rail (mirrored in RTL).
 */
export function FeaturedExperiences() {
  const m = useMessages(homeMessages);
  const { c, rtl } = useI18n();
  const rail = useRef<HTMLUListElement>(null);
  const experiences = featuredExperiences();
  if (!experiences.length) return null;

  const page = (direction: -1 | 1) => {
    const node = rail.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    node.scrollBy({ left: direction * (rtl ? -1 : 1) * node.clientWidth * 0.7, behavior: reduce ? "auto" : "smooth" });
  };

  const arrow = "grid size-12 place-items-center rounded-full border border-line-strong transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg";

  return (
    <section aria-labelledby="home-experiences" className="section-y overflow-hidden">
      <div className="container-x">
        <SectionHeader
          index={m.experiences.index}
          eyebrow={m.experiences.eyebrow}
          title={<span id="home-experiences">{m.experiences.title}</span>}
          aside={
            <div className="flex flex-col gap-5 md:items-end">
              <p className="max-w-xs text-muted">{m.experiences.lead}</p>
              <div className="hidden items-center gap-2 md:flex">
                <button type="button" className={arrow} onClick={() => page(-1)} aria-label={c.actions.previous}>
                  <ArrowLeft className="flip-rtl size-4" strokeWidth={1.5} />
                </button>
                <button type="button" className={arrow} onClick={() => page(1)} aria-label={c.actions.next}>
                  <ArrowRight className="flip-rtl size-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>
          }
        />

        <Reveal className="mt-10 md:mt-14">
          <ul ref={rail} aria-label={m.experiences.rail} tabIndex={0} className={cn(RAIL, "items-start gap-5 pb-2 md:gap-7")}>
            {experiences.map((experience, i) => (
              <li
                key={experience.slug}
                className={cn("relative w-[72vw] shrink-0 snap-start sm:w-[42vw] lg:w-[27vw] xl:w-[22vw]", i % 3 === 1 && "md:mt-16", i % 3 === 2 && "md:mt-6")}
              >
                <p className="meta mb-3 flex items-center gap-3 text-muted">
                  <span>{pad2(i + 1)}</span>
                  <span aria-hidden className="h-px flex-1 bg-line" />
                </p>
                <ExperienceCard
                  experience={experience}
                  aspect={i % 3 === 1 ? "aspect-[4/5] md:aspect-[3/4]" : "aspect-[4/5]"}
                  sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 27vw, (min-width: 640px) 42vw, 72vw"
                />
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
          <p className="meta text-muted">{c.count.experiences(experiences.length)}</p>
          <TextLink href="/experiences">{m.experiences.all}</TextLink>
        </div>
      </div>
    </section>
  );
}
