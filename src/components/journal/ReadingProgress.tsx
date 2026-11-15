"use client";

import { ArrowLeft, Link2 } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import Link from "next/link";
import { useState, type RefObject } from "react";
import { useI18n, useMessages } from "@/i18n";
import { journalMessages } from "@/i18n/messages/journal";
import { toast } from "@/store/ui";

/** Progress through the article body (not the whole page): 0 when it enters, 1 when its end is reached. */
function useReadingProgress(target: RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({ target, offset: ["start 0.35", "end 0.85"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });
  const [percent, setPercent] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (value) => setPercent(Math.round(Math.min(1, Math.max(0, value)) * 100)));
  return { smooth, percent };
}

function useCopyLink() {
  const m = useMessages(journalMessages).article;
  return () => {
    navigator.clipboard
      .writeText(window.location.href)
      .then(() => toast(m.copied, { tone: "success" }))
      .catch(() => toast(m.copyFailed));
  };
}

const iconButton =
  "grid size-11 shrink-0 place-items-center rounded-full border border-line-strong text-fg transition-colors duration-300 hover:border-fg hover:bg-fg hover:text-bg";

/** Desktop: sticky side rail with back link, vertical progress and share. */
export function ReadingRail({ target }: { target: RefObject<HTMLElement | null> }) {
  const { num } = useI18n();
  const m = useMessages(journalMessages).article;
  const { smooth, percent } = useReadingProgress(target);
  const copy = useCopyLink();
  return (
    <div className="sticky top-[calc(var(--header-h)+2rem)] flex w-11 flex-col items-center gap-5">
      <Link href="/journal" aria-label={m.backLabel} className={iconButton}>
        <ArrowLeft aria-hidden className="flip-rtl size-4" strokeWidth={1.5} />
      </Link>
      <div role="progressbar" aria-label={m.progress} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} className="relative h-40 w-px bg-line-strong">
        <motion.span aria-hidden className="absolute inset-0 origin-top bg-accent" style={{ scaleY: smooth }} />
      </div>
      <span aria-hidden className="meta tabular-nums text-muted" dir="ltr">
        {num(percent)}%
      </span>
      <button type="button" onClick={copy} aria-label={m.share} title={m.share} className={iconButton}>
        <Link2 aria-hidden className="size-4" strokeWidth={1.5} />
      </button>
    </div>
  );
}

/** Mobile: compact bar that sticks to the bottom of the viewport while the body is being read. */
export function ReadingBar({ target }: { target: RefObject<HTMLElement | null> }) {
  const { num, rtl } = useI18n();
  const m = useMessages(journalMessages).article;
  const { smooth, percent } = useReadingProgress(target);
  const copy = useCopyLink();
  return (
    <div className="sticky bottom-0 z-30 mt-10 border-t border-line-strong bg-elevated/95 backdrop-blur lg:hidden">
      <div role="progressbar" aria-label={m.progress} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} className="h-0.5 w-full bg-line">
        <motion.span aria-hidden className="block h-full bg-accent" style={{ scaleX: smooth, transformOrigin: rtl ? "100% 50%" : "0% 50%" }} />
      </div>
      <div className="container-x">
        {/* Inline-end room for the global back-to-top button that floats in that corner. */}
        <div className="flex h-14 items-center gap-3 pe-16">
        <Link href="/journal" className="label-caps inline-flex h-11 items-center gap-2 !text-[0.6875rem]">
          <ArrowLeft aria-hidden className="flip-rtl size-4" strokeWidth={1.5} />
          {m.back}
        </Link>
        <span aria-hidden className="h-4 w-px bg-line-strong" />
        <span aria-hidden className="meta tabular-nums text-muted" dir="ltr">
          {num(percent)}%
        </span>
        <button type="button" onClick={copy} aria-label={m.share} className="ms-auto grid size-11 place-items-center text-fg">
          <Link2 aria-hidden className="size-4" strokeWidth={1.5} />
        </button>
        </div>
      </div>
    </div>
  );
}
