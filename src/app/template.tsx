"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { DURATION, EASE_CINE } from "@/lib/motion";

/**
 * Page transition. A template re-mounts on every navigation, so each route enters with a forest
 * curtain lifting away. Content underneath is never hidden or delayed: the curtain is
 * pointer-events-none and gone in well under a second.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[45] origin-top bg-forest"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: DURATION.base + 0.1, ease: EASE_CINE }}
      />
      {children}
    </>
  );
}
