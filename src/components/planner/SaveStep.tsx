"use client";

import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Globe } from "@/components/globe";
import { buildRoute } from "@/components/itinerary/shared";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useI18n, useMessages } from "@/i18n";
import { plannerMessages } from "@/i18n/messages/planner";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import { journeyTotals } from "@/lib/pricing";
import type { JourneyStatus } from "@/lib/types";
import { pad2 } from "@/lib/utils";
import { selectJourney, useStore } from "@/store";
import { routeStops } from "@/store/itinerary";
import { usePlannerFigures } from "./figures";
import { StepHeading, type StepProps } from "./StepHeading";

/* ───────────────────────── Step 7 — name & save ───────────────────────── */

export function SaveStep({ focusHeading, onSaved }: StepProps & { onSaved: (id: string) => void }) {
  const { tx } = useI18n();
  const m = useMessages(plannerMessages);
  const createJourneyFromDraft = useStore((s) => s.createJourneyFromDraft);
  const { destinations } = usePlannerFigures();
  const [typed, setTyped] = useState<string | null>(null);
  const [showError, setShowError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const suggested = m.save.defaultName(destinations.map((d) => tx(d.name)));
  const name = typed ?? suggested;
  const invalid = showError && !name.trim();

  const save = (status: JourneyStatus) => {
    if (!name.trim()) {
      setShowError(true);
      inputRef.current?.focus();
      return;
    }
    onSaved(createJourneyFromDraft(name, status));
  };

  return (
    <div>
      <StepHeading index={6} title={m.save.heading} lead={m.save.lead} focus={focusHeading} />
      <form
        noValidate
        className="max-w-2xl"
        onSubmit={(event) => {
          event.preventDefault();
          save("saved");
        }}
      >
        <label htmlFor="planner-journey-name" className="eyebrow mb-2 block text-muted">
          {m.save.nameLabel}
        </label>
        <input
          ref={inputRef}
          id="planner-journey-name"
          type="text"
          dir="auto"
          maxLength={80}
          autoComplete="off"
          value={name}
          onChange={(event) => setTyped(event.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? "planner-name-error" : "planner-name-hint"}
          className="field h-16 font-display text-2xl sm:text-3xl"
        />
        {invalid ? (
          <p id="planner-name-error" role="alert" className="mt-2 text-sm text-accent-text">
            {m.save.errorName}
          </p>
        ) : (
          <p id="planner-name-hint" className="meta mt-2 text-muted">
            {m.save.nameHint}
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button type="submit" size="lg" arrow>
            {m.save.saveJourney}
          </Button>
          <Button variant="outline" size="lg" onClick={() => save("draft")}>
            {m.save.saveDraft}
          </Button>
        </div>
        <p className="meta mt-4 text-muted">{m.save.draftHint}</p>
      </form>
    </div>
  );
}

/* ───────────────────────── Success ───────────────────────── */

export function PlannerSuccess({ journeyId, onPlanAnother }: { journeyId: string; onPlanAnother: () => void }) {
  const { c, tx, money, dateRange } = useI18n();
  const m = useMessages(plannerMessages);
  const journey = useStore(selectJourney(journeyId));
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  }, []);

  const stopSlugs = useMemo(() => (journey ? routeStops(journey.days) : []), [journey]);
  const { markers, route, stops } = useMemo(() => buildRoute(stopSlugs, (d) => tx(d.name)), [stopSlugs, tx]);
  const totals = journey ? journeyTotals(journey) : null;

  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: DURATION.slow, delay, ease: EASE_EXPO },
  });

  return (
    <section className="bg-forest text-ivory">
      <div className="container-x grid gap-10 pb-16 pt-[calc(var(--header-h)+2.5rem)] lg:min-h-[100svh] lg:grid-cols-12 lg:items-center lg:gap-8 lg:pb-20">
        <motion.div
          className="relative mx-auto aspect-square w-full max-w-[26rem] sm:max-w-[32rem] lg:order-2 lg:col-span-6 lg:max-w-none"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: DURATION.cine, ease: EASE_EXPO }}
        >
          <Globe markers={markers} route={route} autoRotate={false} labels="always" controls ariaLabel={m.success.routeLabel} />
        </motion.div>

        <div className="lg:order-1 lg:col-span-6">
          <motion.p className="eyebrow flex items-center gap-4 text-coral" {...rise(0.15)}>
            <span aria-hidden className="h-px w-10 bg-coral" />
            {journey?.status === "draft" ? m.success.eyebrowDraft : m.success.eyebrow}
          </motion.p>
          <motion.h1 ref={headingRef} tabIndex={-1} className="display mt-6 text-d2" {...rise(0.25)}>
            {m.success.title}
          </motion.h1>
          {journey && (
            <motion.p dir="auto" className="mt-6 font-display text-2xl text-ivory/90 sm:text-3xl [html[lang=ar]_&]:leading-normal" {...rise(0.35)}>
              {journey.name}
            </motion.p>
          )}
          <motion.p className="mt-4 max-w-xl text-ivory/75" {...rise(0.42)}>
            {m.success.body}
          </motion.p>

          {journey && (
            <motion.div className="mt-8 border-t border-ivory/20 pt-6" {...rise(0.5)}>
              <h2 className="eyebrow text-ivory/60">{m.success.stops}</h2>
              <ol className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {stops.map((d, i) => (
                  <li key={`${d.slug}-${i}`} className="flex items-baseline gap-2">
                    <span className="meta text-coral" aria-hidden>
                      {pad2(i + 1)}
                    </span>
                    <span className="font-display text-xl [html[lang=ar]_&]:leading-normal">{tx(d.name)}</span>
                  </li>
                ))}
              </ol>
              <p className="meta mt-4 flex flex-wrap gap-x-5 gap-y-1 text-ivory/70">
                {journey.startDate && journey.endDate && <span>{dateRange(journey.startDate, journey.endDate)}</span>}
                <span>
                  {m.success.days}: {c.count.days(journey.days.length)}
                </span>
                {totals && totals.total > 0 && (
                  <span>
                    {c.labels.estimate}: {money(totals.total)} · {c.labels.demo}
                  </span>
                )}
              </p>
            </motion.div>
          )}

          <motion.div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap" {...rise(0.6)}>
            <ButtonLink href={`/itinerary/${journeyId}`} variant="light" size="lg" arrow>
              {m.success.open}
            </ButtonLink>
            <ButtonLink href="/my-journeys" variant="light-outline" size="lg">
              {m.success.journeys}
            </ButtonLink>
            <Button variant="light-outline" size="lg" onClick={onPlanAnother}>
              {m.success.another}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
