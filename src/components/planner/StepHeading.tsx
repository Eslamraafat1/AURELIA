"use client";

import { useEffect, useRef } from "react";
import { useMessages } from "@/i18n";
import { plannerMessages } from "@/i18n/messages/planner";
import { pad2 } from "@/lib/utils";
import { STEP_COUNT, STEP_IDS } from "./logic";

/** Opener of every planner step. Receives focus when the visitor arrives from another step. */
export function StepHeading({ index, title, lead, focus }: { index: number; title: string; lead: string; focus: boolean }) {
  const m = useMessages(plannerMessages);
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (focus) ref.current?.focus({ preventScroll: true });
  }, [focus]);

  return (
    <header className="mb-8 sm:mb-10">
      <p className="eyebrow mb-4 flex items-center gap-4 text-muted">
        <span className="text-accent-text" aria-hidden>
          {pad2(index + 1)} / {pad2(STEP_COUNT)}
        </span>
        <span className="sr-only">{m.stepOf(index + 1, STEP_COUNT)}</span>
        <span aria-hidden className="h-px w-10 bg-line-strong" />
        {m.steps[STEP_IDS[index]]}
      </p>
      <h2 ref={ref} tabIndex={-1} className="display text-d3">
        {title}
      </h2>
      <p className="mt-4 max-w-2xl text-muted">{lead}</p>
    </header>
  );
}

export interface StepProps {
  /** Move focus to the heading on mount (true after any step navigation). */
  focusHeading: boolean;
  /** Polite screen-reader announcement. */
  announce: (message: string) => void;
}
