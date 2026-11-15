"use client";

import { motion, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";
import { useI18n } from "@/i18n";
import { DURATION, EASE_EXPO, VIEWPORT } from "@/lib/motion";
import type { Experience } from "@/lib/types";

/** The timed itinerary as a vertical timeline: the rule draws with scroll and each stop rises in. */
export function Timeline({ schedule }: { schedule: Experience["schedule"] }) {
  const { tx } = useI18n();
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.55"] });

  return (
    <ol ref={ref} className="relative">
      <span aria-hidden className="absolute inset-y-2 start-[5px] w-px bg-line sm:start-[calc(5.5rem+5px)]" />
      {!reduce && (
        <motion.span
          aria-hidden
          className="absolute inset-y-2 start-[5px] w-px origin-top bg-accent sm:start-[calc(5.5rem+5px)]"
          style={{ scaleY: scrollYProgress }}
        />
      )}
      {schedule.map((stop, i) => (
        <motion.li
          key={`${stop.time}-${i}`}
          className="relative grid gap-x-8 pb-10 ps-8 last:pb-0 sm:grid-cols-[5.5rem_1fr] sm:ps-0"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: DURATION.slow, ease: EASE_EXPO, delay: 0.05 }}
        >
          <span aria-hidden className="absolute start-0 top-1.5 size-[11px] rounded-full border-2 border-accent bg-bg sm:start-[5.5rem]" />
          <time dir="ltr" data-latin="mono" className="meta block text-accent-text sm:px-4 sm:pt-0.5 sm:text-end sm:[html[dir=rtl]_&]:text-start">
            {stop.time}
          </time>
          <div className="mt-1 sm:mt-0 sm:ps-10">
            <h3 className="font-display text-2xl leading-tight [html[lang=ar]_&]:leading-normal">{tx(stop.title)}</h3>
            <p className="mt-2 max-w-prose text-muted">{tx(stop.body)}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
