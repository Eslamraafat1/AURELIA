"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { DURATION, EASE_CINE, EASE_EXPO, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Fade-and-rise on scroll into view. The workhorse reveal. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "p" | "span";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DURATION.slow, delay, ease: EASE_EXPO }}
    >
      {children}
    </Tag>
  );
}

/**
 * Editorial headline reveal: each line (or each word of a single string) rises from behind a mask.
 * Pass `lines` for art-directed line breaks, or `text` to split by word and let it wrap naturally.
 * The full text stays in the accessibility tree via aria-label.
 */
export function SplitText({
  text,
  lines,
  as = "h2",
  className,
  lineClassName,
  delay = 0,
  stagger = 0.07,
  immediate = false,
}: {
  text?: string;
  lines?: string[];
  as?: "h1" | "h2" | "h3" | "p" | "div" | "span";
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
  /** Animate on mount instead of when scrolled into view (for above-the-fold headings). */
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const units = lines ?? (text ?? "").split(/\s+/).filter(Boolean);
  const label = lines ? lines.join(" ") : text;
  const isLines = !!lines;

  const inner = units.map((unit, i) => (
    <span
      key={`${unit}-${i}`}
      aria-hidden
      // Padding + negative margin give ascenders, descenders and Arabic marks room inside the mask.
      className={cn("overflow-hidden py-[0.14em] -my-[0.14em]", isLines ? "block" : "inline-block align-top", lineClassName)}
    >
      <motion.span
        className="inline-block will-change-transform"
        variants={{
          hidden: { y: reduce ? 0 : "115%", opacity: reduce ? 0 : 1 },
          show: { y: 0, opacity: 1, transition: { duration: DURATION.slow, ease: EASE_EXPO } },
        }}
      >
        {unit}
        {!isLines && i < units.length - 1 ? " " : ""}
      </motion.span>
    </span>
  ));

  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      aria-label={label}
      initial="hidden"
      {...(immediate ? { animate: "show" } : { whileInView: "show", viewport: VIEWPORT })}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {inner}
    </MotionTag>
  );
}

/** Image (or any block) unveiled by an animated mask while its content settles from a slight zoom. */
export function MaskReveal({
  children,
  className,
  delay = 0,
  from = "bottom",
  immediate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: "bottom" | "top" | "start" | "end";
  immediate?: boolean;
}) {
  const reduce = useReducedMotion();
  const hiddenClip = {
    bottom: "inset(100% 0% 0% 0%)",
    top: "inset(0% 0% 100% 0%)",
    start: "inset(0% 100% 0% 0%)",
    end: "inset(0% 0% 0% 100%)",
  }[from];
  return (
    <motion.div
      className={cn("overflow-hidden", className)}
      initial={reduce ? { opacity: 0 } : { clipPath: hiddenClip }}
      {...(immediate
        ? { animate: reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" } }
        : { whileInView: reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }, viewport: VIEWPORT })}
      transition={{ duration: DURATION.cine, delay, ease: EASE_CINE }}
    >
      <motion.div
        className="size-full"
        initial={reduce ? false : { scale: 1.18 }}
        {...(immediate ? { animate: { scale: 1 } } : { whileInView: { scale: 1 }, viewport: VIEWPORT })}
        transition={{ duration: DURATION.cine + 0.4, delay, ease: EASE_EXPO }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Scroll-linked vertical drift. Wrap an oversized child (e.g. an image with -inset-y-[12%]) to get
 * depth without layout movement. `amount` is the total travel in percent of the element's height.
 */
export function Parallax({ children, className, amount = 12 }: { children: ReactNode; className?: string; amount?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount / 2}%`, `${amount / 2}%`]);
  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div className="size-full will-change-transform" style={reduce ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Stagger container + item pair for lists and grids. */
export function Stagger({ children, className, each = 0.08, delay = 0, as = "div" }: { children: ReactNode; className?: string; each?: number; delay?: number; as?: "div" | "ul" | "ol" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{ hidden: {}, show: { transition: { staggerChildren: each, delayChildren: delay } } }}
    >
      {children}
    </Tag>
  );
}

export function StaggerItem({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" | "article" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      variants={{
        hidden: { opacity: 0, y: 32 },
        show: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE_EXPO } },
      }}
    >
      {children}
    </Tag>
  );
}
