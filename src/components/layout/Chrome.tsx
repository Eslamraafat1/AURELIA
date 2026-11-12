"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { ArrowUp, Check, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useI18n } from "@/i18n";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { dismissToast, useUI } from "@/store/ui";

/** Hairline reading-progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const { rtl } = useI18n();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[55] h-0.5 bg-accent"
      style={{ scaleX, transformOrigin: rtl ? "100% 50%" : "0% 50%" }}
    />
  );
}

export function BackToTop() {
  const { c } = useI18n();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 1.2);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label={c.nav.backToTop}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="group fixed bottom-5 end-5 z-40 grid size-12 place-items-center rounded-full border border-line-strong bg-bg/80 text-fg backdrop-blur-md transition-colors hover:bg-fg hover:text-bg sm:bottom-8 sm:end-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: DURATION.fast, ease: EASE_EXPO }}
        >
          <ArrowUp className="size-5 transition-transform duration-500 ease-expo group-hover:-translate-y-0.5" strokeWidth={1.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/** Polite status messages ("Saved", "Added to journey"). Fed by `toast()` from the UI store. */
export function Toaster() {
  const { c } = useI18n();
  const toasts = useUI((s) => s.toasts);
  return (
    <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-[95] flex flex-col items-center gap-2 px-4 sm:bottom-8">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            className="pointer-events-auto flex max-w-[min(92vw,30rem)] items-center gap-3 bg-ink py-2.5 pe-2 ps-4 text-sm text-ivory shadow-lift dark:bg-ivory dark:text-ink"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: DURATION.fast, ease: EASE_EXPO }}
          >
            {t.tone === "success" && <Check aria-hidden className="size-4 shrink-0 text-coral" strokeWidth={2} />}
            <span className="min-w-0 flex-1 truncate">{t.message}</span>
            {t.action && (
              <Link href={t.action.href} onClick={() => dismissToast(t.id)} className={cn("label-caps shrink-0 px-2 py-2 !text-[0.6875rem] underline underline-offset-4")}>
                {t.action.label}
              </Link>
            )}
            <button type="button" onClick={() => dismissToast(t.id)} aria-label={c.actions.close} className="grid size-9 shrink-0 place-items-center opacity-70 hover:opacity-100">
              <X className="size-4" strokeWidth={1.5} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
