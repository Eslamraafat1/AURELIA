"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { CollectionCard } from "@/components/cards";
import { collections } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { homeMessages } from "@/i18n/messages/home";
import { cn, pad2 } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * H. Curated collections — a cinematic horizontal chapter.
 *
 * Default (and for reduced motion / small screens): a native horizontal snap rail.
 * Desktop with motion allowed: the stage pins and vertical scroll is scrubbed into horizontal
 * travel. The travel direction follows the document direction, so Arabic reads right-to-left.
 */
export function Collections() {
  const m = useMessages(homeMessages);
  const { rtl, c } = useI18n();
  const root = useRef<HTMLElement>(null);
  const count = collections.length;

  useGSAP(
    () => {
      const el = root.current;
      if (!el || !count) return;
      const stage = el.querySelector<HTMLElement>("[data-collections-stage]");
      const track = el.querySelector<HTMLElement>("[data-collections-track]");
      const bar = el.querySelector<HTMLElement>("[data-collections-bar]");
      if (!stage || !track) return;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        track.scrollLeft = 0;
        // Hand the rail over to the scrubbed transform.
        gsap.set(track, { overflowX: "visible", scrollSnapType: "none" });
        const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);
        const direction = rtl ? 1 : -1;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        tl.to(track, { x: () => direction * distance(), ease: "none" }, 0);
        if (bar) tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
      });
    },
    { scope: root, dependencies: [rtl, count], revertOnUpdate: true },
  );

  if (!count) return null;

  return (
    <section ref={root} aria-labelledby="home-collections" className="overflow-hidden bg-ink text-ivory">
      <div data-collections-stage className="flex flex-col justify-center py-[clamp(4.5rem,10vw,7rem)] lg:h-screen lg:min-h-[40rem] lg:py-0 lg:pt-[var(--header-h)]">
        <header className="container-x flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-4 text-ivory/70">
              <span className="text-coral">{m.collections.index}</span>
              <span aria-hidden className="h-px w-10 bg-ivory/35" />
              {m.collections.eyebrow}
            </p>
            <h2 id="home-collections" className="display text-d3">
              {m.collections.title}
            </h2>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <p className="max-w-xs text-sm text-ivory/75">{m.collections.lead}</p>
            <p className="meta flex items-center gap-3 text-ivory/60">
              <span>{pad2(1)}</span>
              <span aria-hidden className="relative block h-px w-24 bg-ivory/25">
                <span data-collections-bar className="absolute inset-0 origin-left bg-coral rtl:origin-right" />
              </span>
              <span>{pad2(count)}</span>
            </p>
          </div>
        </header>

        <ul
          data-collections-track
          aria-label={m.collections.rail}
          tabIndex={0}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[clamp(1.25rem,4vw,4rem)] px-[clamp(1.25rem,4vw,4rem)] will-change-transform lg:mt-10 lg:gap-6"
        >
          {collections.map((collection, i) => (
            <li key={collection.slug} className={cn("shrink-0 snap-start", i % 2 === 1 && "lg:pt-10")}>
              <CollectionCard
                collection={collection}
                index={i}
                sizes="(min-width: 1024px) 34vw, (min-width: 640px) 52vw, 80vw"
                titleClassName="text-d4 lg:text-d3"
                className={cn(
                  "w-[80vw] sm:w-[52vw]",
                  i % 2 === 1 ? "aspect-[4/5] lg:aspect-auto lg:h-[min(50vh,30rem)] lg:w-[28vw]" : "aspect-[4/5] lg:aspect-auto lg:h-[min(58vh,36rem)] lg:w-[36vw]",
                )}
              />
            </li>
          ))}
          <li className="flex shrink-0 snap-start">
            <Link
              href="/collections"
              className="group flex aspect-[4/5] w-[70vw] flex-col justify-between border border-ivory/25 p-6 transition-colors duration-500 hover:bg-ivory hover:text-ink sm:w-[40vw] lg:aspect-auto lg:h-[min(58vh,36rem)] lg:w-[24vw] lg:p-8"
            >
              <span className="eyebrow flex items-center justify-between text-coral">
                <span>{m.collections.endKicker}</span>
                <span className="text-current opacity-70">{m.collections.count(count)}</span>
              </span>
              <span>
                <span className="display block text-d4 lg:text-d3">{m.collections.endTitle}</span>
                <span className="label-caps mt-6 inline-flex items-center gap-3">
                  {m.collections.all}
                  <ArrowRight aria-hidden className="flip-rtl size-4 transition-transform duration-500 ease-expo group-hover:translate-x-1.5" strokeWidth={1.5} />
                </span>
              </span>
            </Link>
          </li>
        </ul>

        <p className="container-x meta mt-6 text-ivory/50 lg:mt-8">{c.count.destinations(new Set(collections.flatMap((item) => item.destinationSlugs)).size)}</p>
      </div>
    </section>
  );
}
