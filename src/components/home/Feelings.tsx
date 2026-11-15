"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { destinations } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { homeMessages } from "@/i18n/messages/home";
import { cn, pad2 } from "@/lib/utils";
import { FEELING_IMAGES, FEELING_ORDER } from "./images";

/**
 * E. Travel by feeling. Desktop: an oversized typographic index; hovering or focusing a line
 * unveils its photograph in the plate beside it. Small screens: the same links become image
 * tiles (one wide, four tall) with the type set on the photograph.
 */
export function Feelings() {
  const m = useMessages(homeMessages);
  const { c } = useI18n();
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="home-feelings" className="container-x section-y">
      <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <p className="eyebrow mb-5 flex items-center gap-4 text-muted">
            <span className="text-accent-text">{m.feelings.index}</span>
            <span aria-hidden className="h-px w-10 bg-line-strong" />
            {m.feelings.eyebrow}
          </p>
          <h2 id="home-feelings" className="display text-d2">
            {m.feelings.title}
          </h2>
        </div>
        <p className="max-w-xs text-muted md:col-span-4 md:justify-self-end">{m.feelings.lead}</p>
      </Reveal>

      <div className="mt-10 lg:mt-16 lg:grid lg:grid-cols-12 lg:gap-x-8">
        <ul className="grid grid-cols-2 gap-3 lg:col-span-7 lg:block lg:border-t lg:border-line-strong">
          {FEELING_ORDER.map((feeling, i) => {
            const isActive = i === active;
            const count = destinations.filter((d) => d.feelings.includes(feeling)).length;
            return (
              <li key={feeling} className={cn("lg:border-b lg:border-line-strong", i === 0 && "col-span-2")}>
                <Link
                  href={`/destinations?feeling=${feeling}`}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={cn(
                    "group relative flex overflow-hidden text-ivory lg:items-baseline lg:gap-6 lg:overflow-visible lg:py-6 lg:text-fg lg:transition-[opacity,padding] lg:duration-500 lg:ease-expo",
                    i === 0 ? "aspect-[16/11]" : "aspect-[3/4]",
                    "lg:aspect-auto",
                    isActive ? "lg:ps-4 lg:opacity-100" : "lg:opacity-45 lg:hover:opacity-100",
                  )}
                >
                  {/* Mobile tile image */}
                  <Picture
                    image={FEELING_IMAGES[feeling]}
                    sizes={i === 0 ? "(min-width: 1024px) 1px, 100vw" : "(min-width: 1024px) 1px, 50vw"}
                    decorative
                    className="absolute inset-0 lg:hidden"
                    imgClassName="transition-transform duration-[1.6s] ease-expo group-active:scale-105"
                  />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-ink/30 lg:hidden" />

                  <span className="meta absolute start-3 top-3 lg:static lg:w-8 lg:shrink-0 lg:text-muted">{pad2(i + 1)}</span>

                  <span className="relative mt-auto flex w-full min-w-0 flex-col p-3 sm:p-4 lg:mt-0 lg:flex-1 lg:p-0">
                    <span
                      className={cn(
                        "display uppercase",
                        i === 0 ? "text-[clamp(1.9rem,8.4vw,3rem)]" : "text-[clamp(1.25rem,5.6vw,2rem)]",
                        "lg:text-[clamp(2.4rem,4.4vw,4.6rem)]",
                      )}
                    >
                      {c.feeling[feeling]}
                    </span>
                    <span
                      className={cn(
                        "mt-1 text-[0.8125rem] text-ivory/80 lg:mt-0 lg:grid lg:text-sm lg:text-muted lg:transition-[grid-template-rows,opacity] lg:duration-500 lg:ease-expo",
                        i !== 0 && "hidden sm:block",
                        isActive ? "lg:grid-rows-[1fr] lg:opacity-100" : "lg:grid-rows-[0fr] lg:opacity-0",
                      )}
                    >
                      <span className="lg:overflow-hidden">
                        <span className="block lg:pt-3">{m.feelings.line[feeling]}</span>
                      </span>
                    </span>
                  </span>

                  <span className="hidden shrink-0 items-center gap-3 self-center lg:flex">
                    <span className="meta text-muted">{c.count.destinations(count)}</span>
                    <span
                      aria-hidden
                      className={cn(
                        "grid size-11 place-items-center rounded-full border transition-colors duration-500",
                        isActive ? "border-primary bg-primary text-on-primary" : "border-line-strong",
                      )}
                    >
                      <ArrowUpRight className="flip-rtl size-4" strokeWidth={1.5} />
                    </span>
                  </span>
                  <span className="sr-only"> — {m.feelings.cta}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Desktop image plate */}
        <div aria-hidden className="relative hidden lg:col-span-5 lg:block">
          <div className="sticky top-[calc(var(--header-h)+2rem)] aspect-[4/5] max-h-[calc(100svh-var(--header-h)-4rem)] w-full overflow-hidden bg-surface">
            {FEELING_ORDER.map((feeling, i) => (
              <div
                key={feeling}
                className={cn(
                  "absolute inset-0 transition-[clip-path,opacity] duration-[900ms] ease-cine motion-reduce:transition-none",
                  i === active ? "z-10 opacity-100 [clip-path:inset(0%_0%_0%_0%)]" : "opacity-0 [clip-path:inset(100%_0%_0%_0%)]",
                )}
              >
                <Picture
                  image={FEELING_IMAGES[feeling]}
                  sizes="(min-width: 1024px) 40vw, 1px"
                  decorative
                  className="absolute inset-0"
                  imgClassName={cn("transition-transform duration-[1.8s] ease-expo motion-reduce:transition-none", i === active ? "scale-100" : "scale-110")}
                />
              </div>
            ))}
            <p className="meta absolute inset-x-5 bottom-5 z-20 flex items-center justify-between text-ivory mix-blend-difference">
              <span>
                {pad2(active + 1)} / {pad2(FEELING_ORDER.length)}
              </span>
              <span>{c.feeling[FEELING_ORDER[active]]}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
