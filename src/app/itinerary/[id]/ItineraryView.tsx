"use client";

import { Plus } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Globe } from "@/components/globe";
import { BudgetPanel, budgetStanding } from "@/components/itinerary/BudgetPanel";
import { DayCard } from "@/components/itinerary/DayCard";
import { OverviewHeader } from "@/components/itinerary/OverviewHeader";
import { ExperienceModal, StayModal } from "@/components/itinerary/Pickers";
import { AnimatedMoney, buildRoute, ConfirmDialog } from "@/components/itinerary/shared";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/controls";
import { Modal } from "@/components/ui/Modal";
import { getDestination } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { itineraryMessages } from "@/i18n/messages/itinerary";
import { useIsDesktop } from "@/lib/hooks";
import { journeyTotals } from "@/lib/pricing";
import type { Journey } from "@/lib/types";
import { cn } from "@/lib/utils";
import { selectJourney, useStore } from "@/store";
import { MAX_DAYS, routeStops } from "@/store/itinerary";
import { toast, useHydrated } from "@/store/ui";

export function ItineraryView({ id }: { id: string }) {
  const { c } = useI18n();
  const m = useMessages(itineraryMessages);
  const hydrated = useHydrated();
  const journey = useStore(selectJourney(id));

  if (!hydrated) return <ItinerarySkeleton />;
  if (!journey) {
    return (
      <NotFoundView
        title={m.notFoundTitle}
        body={m.notFoundBody}
        action={
          <ButtonLink href="/my-journeys" arrow>
            {c.nav.myJourneys}
          </ButtonLink>
        }
      />
    );
  }
  return <Workspace journey={journey} />;
}

function ItinerarySkeleton() {
  const m = useMessages(itineraryMessages);
  return (
    <div className="container-x pb-24 pt-[calc(var(--header-h)+2.5rem)]" aria-busy="true">
      <p className="sr-only" role="status">
        {m.loading}
      </p>
      <div aria-hidden className="motion-safe:animate-pulse">
        <div className="h-4 w-32 bg-surface" />
        <div className="mt-6 h-14 w-3/4 max-w-2xl bg-surface" />
        <div className="mt-8 h-24 bg-surface" />
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="h-64 bg-surface" />
            ))}
          </div>
          <div className="hidden h-[32rem] bg-surface lg:col-span-5 lg:block" />
        </div>
      </div>
    </div>
  );
}

function Workspace({ journey }: { journey: Journey }) {
  const { c, tx, money } = useI18n();
  const m = useMessages(itineraryMessages);
  const isDesktop = useIsDesktop();
  const addDay = useStore((s) => s.addDay);
  const removeDay = useStore((s) => s.removeDay);

  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [stayDayId, setStayDayId] = useState<string | null>(null);
  const [experienceDayId, setExperienceDayId] = useState<string | null>(null);
  const [removeDayId, setRemoveDayId] = useState<string | null>(null);
  const [budgetOpen, setBudgetOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const totals = journeyTotals(journey);
  const standing = budgetStanding(totals, m, money);

  const stopSlugs = useMemo(() => routeStops(journey.days), [journey.days]);
  const { markers, route } = useMemo(() => buildRoute(stopSlugs, (d) => tx(d.name)), [stopSlugs, tx]);

  // Hovering across days should not make the globe twitch: settle briefly before flying.
  const hoverTimer = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    },
    [],
  );
  const activate = (slug: string) => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    if (!getDestination(slug)) return;
    hoverTimer.current = window.setTimeout(() => setActiveSlug(slug), 220);
  };

  const jumpToDay = (dayId: string) => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(`day-${dayId}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    document.getElementById(`day-heading-${dayId}`)?.focus({ preventScroll: true });
  };

  const selectStop = (slug: string) => {
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    setActiveSlug(slug);
    const first = journey.days.find((d) => d.destinationSlug === slug);
    if (first) jumpToDay(first.id);
  };

  const requestRemove = (dayId: string) => {
    const index = journey.days.findIndex((d) => d.id === dayId);
    const day = journey.days[index];
    if (!day || journey.days.length <= 1) return;
    if (day.items.length > 0 || day.note.trim() !== "") setRemoveDayId(dayId);
    else {
      removeDay(journey.id, dayId);
      toast(m.day.removed(index + 1));
    }
  };

  const removeIndex = journey.days.findIndex((d) => d.id === removeDayId);
  const full = journey.days.length >= MAX_DAYS;

  const map = (
    <section aria-label={m.map.heading} className="relative bg-forest text-ivory">
      <div className="pointer-events-none absolute inset-x-4 top-4 z-10 flex items-start justify-between gap-3">
        <div>
          <h2 className="eyebrow text-ivory/80">{m.map.heading}</h2>
          <p className="meta mt-1 max-w-[16rem] text-ivory/55">{markers.length ? m.map.hint : m.map.empty}</p>
        </div>
        {activeSlug && (
          <button
            type="button"
            onClick={() => setActiveSlug(null)}
            className="label-caps pointer-events-auto min-h-11 border border-ivory/35 bg-ink/50 px-3 !text-[0.6875rem] text-ivory backdrop-blur-md transition-colors hover:bg-ivory hover:text-ink"
          >
            {m.map.showAll}
          </button>
        )}
      </div>
      <div className="h-[19rem] sm:h-[24rem] lg:h-[min(44vh,26rem)]">
        <Globe markers={markers} route={route} selectedId={activeSlug} onSelect={selectStop} autoRotate={false} labels="always" selectedZoom={2.2} ariaLabel={m.map.label} />
      </div>
    </section>
  );

  return (
    <div className="container-x pb-36 pt-[calc(var(--header-h)+1.5rem)] sm:pt-[calc(var(--header-h)+2.5rem)] lg:pb-24">
      <OverviewHeader journey={journey} totals={totals} onJumpToDay={jumpToDay} />

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="min-w-0 lg:col-span-7">
          {!isDesktop && <div className="mb-10">{map}</div>}

          <h2 className="eyebrow mb-8 flex items-center gap-4 text-muted">
            <span aria-hidden className="h-px w-10 bg-line-strong" />
            {m.timelineHeading}
          </h2>

          {journey.days.length === 0 ? (
            <EmptyState
              title={m.emptyTitle}
              body={m.emptyBody}
              action={
                <ButtonLink href="/plan" arrow>
                  {c.actions.planJourney}
                </ButtonLink>
              }
            />
          ) : (
            <>
              <ol>
                {journey.days.map((day, index) => (
                  <DayCard
                    key={day.id}
                    journey={journey}
                    day={day}
                    index={index}
                    cost={totals.days[index]}
                    active={activeSlug === day.destinationSlug}
                    onActivate={activate}
                    onOpenStay={setStayDayId}
                    onOpenExperience={setExperienceDayId}
                    onRequestRemove={requestRemove}
                    announce={setAnnouncement}
                  />
                ))}
              </ol>
              <div className="flex flex-wrap items-center gap-4 ps-[3.25rem] sm:ps-[4.5rem]">
                <Button
                  variant="outline"
                  disabled={full}
                  onClick={() => {
                    addDay(journey.id);
                    toast(m.day.added(journey.days.length + 1), { tone: "success" });
                  }}
                  icon={<Plus aria-hidden className="size-4" strokeWidth={1.5} />}
                >
                  {m.day.addLast}
                </Button>
                {full && <p className="meta text-muted">{m.day.maxDays}</p>}
              </div>
            </>
          )}
        </div>

        {isDesktop && (
          <aside className="lg:col-span-5">
            <div className="sticky top-[calc(var(--header-h)+1rem)] max-h-[calc(100dvh-var(--header-h)-2rem)] space-y-4 overflow-y-auto">
              {map}
              <BudgetPanel journey={journey} totals={totals} />
            </div>
          </aside>
        )}
      </div>

      {/* Mobile: sticky budget bar opening the full panel */}
      {!isDesktop && (
        <div className="fixed inset-x-0 bottom-0 z-[45] border-t border-line-strong bg-elevated">
          <div className="flex items-center gap-3 px-4 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
            <div className="min-w-0 flex-1">
              <p className="eyebrow truncate text-muted">
                {m.budget.total} · {c.labels.demo}
              </p>
              <p className="flex items-baseline gap-2">
                <AnimatedMoney usd={totals.total} className="font-display text-2xl" />
                <span className={cn("meta truncate", standing.over ? "text-accent-text" : "text-muted")}>{standing.set ? standing.text : ""}</span>
              </p>
            </div>
            <Button size="sm" className="h-12" aria-haspopup="dialog" onClick={() => setBudgetOpen(true)}>
              {m.budget.open}
            </Button>
          </div>
        </div>
      )}
      <Modal open={budgetOpen && !isDesktop} onClose={() => setBudgetOpen(false)} label={m.budget.heading}>
        <div className="pt-12">
          <BudgetPanel journey={journey} totals={totals} className="border-0" />
        </div>
      </Modal>

      <StayModal journey={journey} dayId={stayDayId} onClose={() => setStayDayId(null)} />
      <ExperienceModal journey={journey} dayId={experienceDayId} onClose={() => setExperienceDayId(null)} />
      <ConfirmDialog
        open={removeIndex >= 0}
        onClose={() => setRemoveDayId(null)}
        title={m.day.removeTitle(removeIndex + 1)}
        body={m.day.removeBody}
        confirmLabel={m.day.removeConfirm}
        onConfirm={() => {
          if (!removeDayId) return;
          removeDay(journey.id, removeDayId);
          toast(m.day.removed(removeIndex + 1));
        }}
      />

      {/* Polite announcements: actions (reorder, edits) and the running budget */}
      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>
      <p className="sr-only" role="status" aria-live="polite">
        {m.budget.announce(money(totals.total), standing.text)}
      </p>
    </div>
  );
}
