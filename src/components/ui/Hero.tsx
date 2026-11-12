"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { DURATION, EASE_CINE, EASE_EXPO } from "@/lib/motion";
import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Picture } from "./Picture";
import { SplitText } from "./Reveal";

/**
 * Cinematic full-bleed cover for detail pages. Carries `data-hero`, which tells the header to go
 * transparent with light type while it is on screen. The photograph is unveiled by a mask,
 * settles from a slow zoom, and drifts with scroll.
 */
export function CoverHero({
  image,
  eyebrow,
  title,
  subtitle,
  meta,
  children,
  height = "full",
  titleClassName = "text-d1",
  className,
}: {
  image: ImageAsset;
  eyebrow?: ReactNode;
  title: string;
  subtitle?: string;
  /** Row of metadata rendered under the title (coordinates, dates, …). */
  meta?: ReactNode;
  /** Extra content at the bottom-end corner (actions, favourite button). */
  children?: ReactNode;
  height?: "full" | "tall";
  titleClassName?: string;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      data-hero
      className={cn("relative flex overflow-hidden bg-ink text-ivory", height === "full" ? "h-[100svh] min-h-[36rem]" : "h-[78svh] min-h-[32rem]", className)}
    >
      <motion.div
        className="absolute inset-0"
        initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
        animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: DURATION.cine, ease: EASE_CINE, delay: 0.2 }}
      >
        <motion.div className="absolute inset-0 will-change-transform" style={reduce ? undefined : { y, scale }}>
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 1.25 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, ease: EASE_EXPO, delay: 0.2 }}
          >
            <Picture image={image} sizes="100vw" priority quality={78} className="absolute inset-0 bg-ink" />
          </motion.div>
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/5 to-ink/75" />
      </motion.div>

      <motion.div className="container-x relative mt-auto w-full pb-10 sm:pb-14" style={reduce ? undefined : { opacity: fade }}>
        {eyebrow && (
          <motion.p
            className="eyebrow mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-ivory/85"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: DURATION.slow, delay: 0.9, ease: EASE_EXPO }}
          >
            {eyebrow}
          </motion.p>
        )}
        <SplitText as="h1" text={title} immediate delay={0.75} className={cn("display max-w-[14ch]", titleClassName)} />
        <motion.div
          className="mt-6 flex flex-col gap-6 sm:mt-8 lg:flex-row lg:items-end lg:justify-between"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.slow, delay: 1.25, ease: EASE_EXPO }}
        >
          <div className="max-w-xl">
            {subtitle && <p className="text-lead text-ivory/90">{subtitle}</p>}
            {meta && <div className="meta mt-4 flex flex-wrap gap-x-6 gap-y-2 text-ivory/75">{meta}</div>}
          </div>
          {children && <div className="flex flex-wrap items-center gap-3">{children}</div>}
        </motion.div>
      </motion.div>
    </section>
  );
}

/**
 * Typographic opener for index pages (no photograph). Leaves room for the fixed header.
 */
export function PageIntro({
  eyebrow,
  title,
  lead,
  aside,
  className,
  titleClassName = "text-d1",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  aside?: ReactNode;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <section className={cn("container-x pb-10 pt-[calc(var(--header-h)+3rem)] sm:pb-14 sm:pt-[calc(var(--header-h)+5rem)]", className)}>
      <motion.p
        className="eyebrow mb-6 flex items-center gap-4 text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DURATION.base, delay: 0.35 }}
      >
        <span aria-hidden className="h-px w-10 bg-accent" />
        {eyebrow}
      </motion.p>
      <SplitText as="h1" text={title} immediate delay={0.4} className={cn("display max-w-[16ch]", titleClassName)} />
      {(lead || aside) && (
        <motion.div
          className="mt-8 grid gap-6 border-t border-line pt-6 md:grid-cols-12 md:items-end"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.slow, delay: 0.85, ease: EASE_EXPO }}
        >
          {lead && <p className="text-lead max-w-2xl text-muted md:col-span-7">{lead}</p>}
          {aside && <div className="md:col-span-5 md:justify-self-end">{aside}</div>}
        </motion.div>
      )}
    </section>
  );
}

/** Inline JSON-LD structured data. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
