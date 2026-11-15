"use client";

import { Check } from "lucide-react";
import { motion } from "motion/react";
import { useI18n, useMessages } from "@/i18n";
import { checkoutMessages } from "@/i18n/messages/checkout";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import { cn, pad2 } from "@/lib/utils";

/** Four-step progress indicator: full labelled track on wide screens, compact line on small ones. */
export function CheckoutProgress({ current, className }: { current: number; className?: string }) {
  const { rtl } = useI18n();
  const m = useMessages(checkoutMessages).checkout.steps;
  const labels = [m.review, m.details, m.confirm, m.done];
  const origin = rtl ? "100% 50%" : "0% 50%";

  return (
    <nav aria-label={m.label} className={className}>
      <p className="meta mb-3 sm:hidden">{m.progress(current + 1, labels.length, labels[current])}</p>
      <ol className="grid grid-cols-4 gap-2 sm:gap-4">
        {labels.map((label, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={label} aria-current={active ? "step" : undefined} className="min-w-0">
              <span className="relative block h-0.5 overflow-hidden bg-line">
                <motion.span
                  aria-hidden
                  className="absolute inset-0 bg-fg"
                  style={{ transformOrigin: origin }}
                  initial={false}
                  animate={{ scaleX: i <= current ? 1 : 0 }}
                  transition={{ duration: DURATION.base, ease: EASE_EXPO }}
                />
              </span>
              <span className={cn("mt-3 hidden items-center gap-2.5 text-sm sm:flex", active ? "text-fg" : "text-muted")}>
                <span className={cn("meta grid size-6 shrink-0 place-items-center rounded-full border", done ? "border-fg bg-fg text-bg" : active ? "border-fg" : "border-line-strong")}>
                  {done ? <Check aria-hidden className="size-3.5" strokeWidth={2} /> : pad2(i + 1)}
                </span>
                <span className={cn("truncate", active && "font-medium")}>{label}</span>
              </span>
              <span className="sr-only sm:hidden">{label}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
