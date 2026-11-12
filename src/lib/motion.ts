/** Shared motion vocabulary — one set of curves and timings for the whole product. */
import type { Transition, Variants } from "motion/react";

/** Signature ease: fast departure, long glide. */
export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;
/** Symmetric cinematic ease for masks and page-level moves. */
export const EASE_CINE = [0.65, 0, 0.35, 1] as const;
export const EASE_SOFT = [0.33, 1, 0.68, 1] as const;

/** Matching GSAP ease strings. */
export const GSAP_EXPO = "expo.out";
export const GSAP_CINE = "power3.inOut";

export const DURATION = {
  fast: 0.35,
  base: 0.7,
  slow: 1.1,
  cine: 1.5,
} as const;

export const transition = (duration: number = DURATION.base, delay = 0): Transition => ({
  duration,
  delay,
  ease: EASE_EXPO,
});

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE_EXPO } },
};

export const fade: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DURATION.base, ease: EASE_SOFT } },
};

export const stagger = (each = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren } },
});

/** Standard viewport config for scroll reveals. */
export const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;
