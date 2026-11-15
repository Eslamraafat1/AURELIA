"use client";

import { ArrowLeft, Check, ChevronUp, Lock } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatedMoney, ConfirmDialog } from "@/components/itinerary/shared";
import { BudgetStep } from "@/components/planner/BudgetStep";
import { DatesStep } from "@/components/planner/DatesStep";
import { DestinationStep } from "@/components/planner/DestinationStep";
import { usePlannerFigures } from "@/components/planner/figures";
import { errorText, furthestStep, LAST_STEP, STEP_COUNT, STEP_IDS, validateStep } from "@/components/planner/logic";
import { StyleStep, TravelersStep } from "@/components/planner/PartyStyleSteps";
import { PlannerSummary } from "@/components/planner/PlannerSummary";
import { ReviewStep } from "@/components/planner/ReviewStep";
import { PlannerSuccess, SaveStep } from "@/components/planner/SaveStep";
import { Button } from "@/components/ui/Button";
import { getDestination } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { plannerMessages } from "@/i18n/messages/planner";
import { todayISO } from "@/lib/dates";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import { clamp, cn, pad2 } from "@/lib/utils";
import { useStore } from "@/store";
import { toast, useHydrated } from "@/store/ui";

export function PlanView({ initialDestination }: { initialDestination?: string }) {
  const hydrated = useHydrated();
  return hydrated ? <Planner initialDestination={initialDestination} /> : <PlannerSkeleton />;
}

function PlannerSkeleton() {
  const m = useMessages(plannerMessages);
  return (
    <div className="container-x pb-24 pt-[calc(var(--header-h)+2.5rem)]" aria-busy="true">
      <p className="eyebrow text-muted">{m.eyebrow}</p>
      <h1 className="display mt-5 text-d2">{m.title}</h1>
      <p className="sr-only" role="status">
        {m.loading}
      </p>
      <div aria-hidden className="mt-10 grid gap-8 motion-safe:animate-pulse lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          <div className="h-12 bg-surface" />
          <div className="h-10 w-2/3 bg-surface" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="aspect-[4/5] bg-surface" />
            ))}
          </div>
        </div>
        <div className="hidden h-96 bg-surface lg:col-span-4 lg:block" />
      </div>
    </div>
  );
}

function Planner({ initialDestination }: { initialDestination?: string }) {
  const { c, tx, rtl } = useI18n();
  const m = useMessages(plannerMessages);
  const router = useRouter();
  const draft = useStore((s) => s.draft);
  const draftStep = useStore((s) => s.draftStep);
  const setDraftStep = useStore((s) => s.setDraftStep);
  const resetDraft = useStore((s) => s.resetDraft);
  const { estimate, hasEstimate } = usePlannerFigures();

  const [today] = useState(() => todayISO());
  const [nav, setNav] = useState({ count: 0, direction: 1 });
  const [showErrors, setShowErrors] = useState(false);
  const [savedId, setSavedId] = useState<string | null>(null);
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const errorRef = useRef<HTMLDivElement>(null);

  // Hand-off from destination pages: /plan?destination=<slug> adds that place once.
  const handedOff = useRef(false);
  useEffect(() => {
    if (handedOff.current || !initialDestination) return;
    handedOff.current = true;
    const destination = getDestination(initialDestination);
    const state = useStore.getState();
    if (destination && !state.draft.destinationSlugs.includes(destination.slug)) {
      state.toggleDraftDestination(destination.slug);
      toast(m.handoffAdded(tx(destination.name)), { tone: "success" });
    }
    router.replace("/plan", { scroll: false });
  }, [initialDestination, m, tx, router]);

  const reachable = furthestStep(draft, today);
  const step = clamp(draftStep, 0, reachable);
  const errors = validateStep(step, draft, today);
  const visibleErrors = showErrors ? errors : [];

  const goTo = (target: number) => {
    if (target < 0 || target > reachable || target === step) return;
    setNav((n) => ({ count: n.count + 1, direction: target > step ? 1 : -1 }));
    setShowErrors(false);
    setSummaryOpen(false);
    setDraftStep(target);
    setAnnouncement(m.announceStep(target + 1, STEP_COUNT, m.steps[STEP_IDS[target]]));
    window.scrollTo({ top: 0 });
  };

  const next = () => {
    if (errors.length) {
      setShowErrors(true);
      setSummaryOpen(false);
      requestAnimationFrame(() => {
        errorRef.current?.focus({ preventScroll: true });
        errorRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
      });
      return;
    }
    goTo(step + 1);
  };

  if (savedId) {
    return (
      <PlannerSuccess
        journeyId={savedId}
        onPlanAnother={() => {
          setSavedId(null);
          setNav({ count: 1, direction: 1 });
          setShowErrors(false);
          window.scrollTo({ top: 0 });
        }}
      />
    );
  }

  const stepProps = { focusHeading: nav.count > 0, announce: setAnnouncement };
  const x = 44 * nav.direction * (rtl ? -1 : 1);

  const content = (() => {
    switch (STEP_IDS[step]) {
      case "destination":
        return <DestinationStep {...stepProps} />;
      case "dates":
        return <DatesStep {...stepProps} />;
      case "travelers":
        return <TravelersStep {...stepProps} />;
      case "style":
        return <StyleStep {...stepProps} />;
      case "budget":
        return <BudgetStep {...stepProps} />;
      case "review":
        return <ReviewStep {...stepProps} onEdit={goTo} />;
      case "save":
        return <SaveStep {...stepProps} onSaved={setSavedId} />;
    }
  })();

  const isLast = step === LAST_STEP;

  return (
    <div className="container-x pb-36 pt-[calc(var(--header-h)+2rem)] sm:pt-[calc(var(--header-h)+3rem)] lg:pb-28">
      <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="min-w-0">
          <p className="eyebrow flex items-center gap-4 text-muted">
            <span aria-hidden className="h-px w-10 bg-accent" />
            {m.eyebrow}
          </p>
          <h1 className="display mt-4 text-d3">{m.title}</h1>
          <p className="mt-3 max-w-xl text-sm text-muted sm:text-base">{m.lead}</p>
        </div>
        <button type="button" onClick={() => setConfirmReset(true)} className="label-caps link-line min-h-11 pb-1 text-muted hover:text-fg">
          {m.startOver}
        </button>
      </header>

      {/* Stepper */}
      <nav aria-label={m.progressLabel} className="mt-8 border-y border-line">
        <ol className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] flex overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] lg:mx-0 lg:grid lg:grid-cols-7 lg:overflow-visible lg:px-0">
          {STEP_IDS.map((id, i) => {
            const current = i === step;
            // Every step before `reachable` is valid by definition.
            const done = i < reachable && !current;
            const locked = i > reachable;
            return (
              <li key={id} className="shrink-0 lg:min-w-0">
                <button
                  type="button"
                  disabled={locked}
                  aria-current={current ? "step" : undefined}
                  onClick={() => goTo(i)}
                  className={cn(
                    "group relative flex h-14 w-full items-center gap-2.5 pe-5 text-start transition-colors duration-300 lg:pe-2",
                    current ? "text-fg" : locked ? "text-muted/60" : "text-muted hover:text-fg",
                  )}
                >
                  <span className="meta tabular-nums" aria-hidden>
                    {pad2(i + 1)}
                  </span>
                  <span className="label-caps truncate">{m.steps[id]}</span>
                  {done && <Check aria-hidden className="size-3.5 shrink-0 text-accent-text" strokeWidth={2} />}
                  {locked && <Lock aria-hidden className="size-3 shrink-0" strokeWidth={1.5} />}
                  <span className="sr-only">{done ? `, ${m.stepDone}` : locked ? `, ${m.stepLocked}` : ""}</span>
                  {current && <motion.span layoutId="planner-step-marker" aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 bg-accent lg:end-2" transition={{ duration: DURATION.base, ease: EASE_EXPO }} />}
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
      <div
        role="progressbar"
        aria-label={m.stepOf(step + 1, STEP_COUNT)}
        aria-valuemin={1}
        aria-valuemax={STEP_COUNT}
        aria-valuenow={step + 1}
        className="h-0.5 bg-transparent lg:hidden"
      >
        <div className="h-full origin-[0_50%] bg-accent transition-transform duration-700 ease-expo rtl:origin-[100%_50%]" style={{ transform: `scaleX(${(step + 1) / STEP_COUNT})` }} />
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-8">
          <AnimatePresence mode="wait" initial={false} custom={x}>
            <motion.div
              key={step}
              custom={x}
              variants={{
                enter: (offset: number) => ({ opacity: 0, x: offset }),
                center: { opacity: 1, x: 0 },
                exit: (offset: number) => ({ opacity: 0, x: -offset }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: DURATION.fast, ease: EASE_EXPO }}
            >
              {content}
            </motion.div>
          </AnimatePresence>

          {visibleErrors.length > 0 && (
            <div ref={errorRef} tabIndex={-1} role="alert" className="mt-8 border border-accent-text/60 bg-elevated px-5 py-4">
              <p className="eyebrow text-accent-text">{m.fixErrors}</p>
              <ul className="mt-2 space-y-1 text-sm">
                {visibleErrors.map((error) => (
                  <li key={error}>{errorText(error, m)}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Desktop step navigation */}
          <div className="mt-10 hidden items-center justify-between gap-4 border-t border-line pt-6 lg:flex">
            <Button variant="outline" onClick={() => goTo(step - 1)} disabled={step === 0} icon={<ArrowLeft aria-hidden className="flip-rtl size-4" strokeWidth={1.5} />}>
              {c.actions.back}
            </Button>
            {!isLast && (
              <Button onClick={next} arrow>
                {c.actions.continue}
              </Button>
            )}
          </div>
        </div>

        <aside className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-[calc(var(--header-h)+1.5rem)] max-h-[calc(100dvh-var(--header-h)-3rem)] overflow-y-auto border border-line bg-elevated p-6">
            <PlannerSummary headingId="planner-summary-desktop" />
          </div>
        </aside>
      </div>

      {/* Mobile: collapsible summary + step navigation in one bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-[45] border-t border-line-strong bg-elevated lg:hidden">
        <AnimatePresence initial={false}>
          {summaryOpen && (
            <motion.div
              id="planner-summary-sheet"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: DURATION.fast, ease: EASE_EXPO }}
              className="overflow-hidden"
            >
              <div className="max-h-[62dvh] overflow-y-auto border-b border-line px-5 py-5">
                <PlannerSummary headingId="planner-summary-mobile" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="flex items-center gap-2 px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
          <button
            type="button"
            aria-expanded={summaryOpen}
            aria-controls="planner-summary-sheet"
            onClick={() => setSummaryOpen((v) => !v)}
            className="flex min-h-12 min-w-0 flex-1 items-center gap-2.5 px-2 text-start"
          >
            <ChevronUp aria-hidden className={cn("size-4 shrink-0 transition-transform duration-300", summaryOpen && "rotate-180")} strokeWidth={1.5} />
            <span className="min-w-0">
              <span className="eyebrow block truncate text-muted">{summaryOpen ? m.summary.hide : m.summary.show}</span>
              <span className="block truncate text-sm tabular-nums">
                {hasEstimate ? (
                  <>
                    <AnimatedMoney usd={estimate.totalLow} /> – <AnimatedMoney usd={estimate.totalHigh} />
                  </>
                ) : (
                  m.stepOf(step + 1, STEP_COUNT)
                )}
              </span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            disabled={step === 0}
            aria-label={c.actions.back}
            className="grid size-12 shrink-0 place-items-center border border-line-strong transition-colors hover:border-fg disabled:opacity-30"
          >
            <ArrowLeft className="flip-rtl size-4" strokeWidth={1.5} />
          </button>
          {!isLast && (
            <Button onClick={next} className="px-5">
              {c.actions.continue}
            </Button>
          )}
        </div>
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>

      <ConfirmDialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title={m.startOverTitle}
        body={m.startOverBody}
        confirmLabel={m.startOver}
        onConfirm={() => {
          resetDraft();
          setNav({ count: 1, direction: -1 });
          setShowErrors(false);
          toast(m.startOverDone);
        }}
      />
    </div>
  );
}
