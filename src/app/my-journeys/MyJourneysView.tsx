"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { ConfirmDialog } from "@/components/itinerary/shared";
import { BookingsStrip } from "@/components/journeys/BookingsStrip";
import { FavoritesSection } from "@/components/journeys/FavoritesSection";
import { JourneyCard } from "@/components/journeys/JourneyCard";
import { CreateJourneyModal, RenameJourneyModal } from "@/components/journeys/JourneyDialogs";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/controls";
import { SplitText } from "@/components/ui/Reveal";
import { useI18n, useMessages } from "@/i18n";
import { journeysMessages } from "@/i18n/messages/journeys";
import { nightsBetween, todayISO } from "@/lib/dates";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import type { Journey, JourneyStatus } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useStore } from "@/store";
import { DEMO_PROFILE } from "@/store/seed";
import { toast, useHydrated } from "@/store/ui";

const TABS: JourneyStatus[] = ["saved", "draft", "completed"];

export function MyJourneysView() {
  const hydrated = useHydrated();
  return hydrated ? <Dashboard /> : <DashboardSkeleton />;
}

function DashboardSkeleton() {
  const m = useMessages(journeysMessages);
  return (
    <div className="container-x pb-24 pt-[calc(var(--header-h)+3rem)]" aria-busy="true">
      <p className="eyebrow text-muted">{m.eyebrow}</p>
      <p className="sr-only" role="status">
        {m.loading}
      </p>
      <div aria-hidden className="mt-6 motion-safe:animate-pulse">
        <div className="h-16 w-3/4 max-w-3xl bg-surface" />
        <div className="mt-10 grid grid-cols-2 gap-px md:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="h-24 bg-surface" />
          ))}
        </div>
        <div className="mt-12 h-72 bg-surface" />
        <div className="mt-6 h-72 bg-surface" />
      </div>
    </div>
  );
}

function Dashboard() {
  const { c, tx, date, num, rtl } = useI18n();
  const m = useMessages(journeysMessages);
  const journeys = useStore((s) => s.journeys);
  const favorites = useStore((s) => s.favorites);
  const bookings = useStore((s) => s.bookings);
  const duplicateJourney = useStore((s) => s.duplicateJourney);
  const deleteJourney = useStore((s) => s.deleteJourney);
  const setJourneyStatus = useStore((s) => s.setJourneyStatus);
  const resetDemoData = useStore((s) => s.resetDemoData);

  const [today] = useState(() => todayISO());
  const [tab, setTab] = useState<JourneyStatus>("saved");
  const [creating, setCreating] = useState(false);
  const [renaming, setRenaming] = useState<Journey | null>(null);
  const [deleting, setDeleting] = useState<Journey | null>(null);
  const [resetting, setResetting] = useState(false);
  const tabRefs = useRef<Partial<Record<JourneyStatus, HTMLButtonElement | null>>>({});

  const byStatus = (status: JourneyStatus) => journeys.filter((j) => j.status === status);
  const list = byStatus(tab);
  const upcomingNights = journeys
    .filter((j) => j.status !== "completed" && j.startDate && j.endDate && j.endDate >= today)
    .reduce((sum, j) => sum + nightsBetween(j.startDate, j.endDate), 0);
  const activeBookings = bookings.filter((b) => b.status === "confirmed-demo").length;
  const firstName = tx(DEMO_PROFILE.name).split(" ")[0];

  const stats = [
    { label: m.stats.journeys, value: journeys.length },
    { label: m.stats.upcomingNights, value: upcomingNights },
    { label: m.stats.favourites, value: favorites.length },
    { label: m.stats.bookings, value: activeBookings },
  ];

  const onTabKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const forward = rtl ? "ArrowLeft" : "ArrowRight";
    const backward = rtl ? "ArrowRight" : "ArrowLeft";
    const at = TABS.indexOf(tab);
    let next = -1;
    if (event.key === forward) next = (at + 1) % TABS.length;
    else if (event.key === backward) next = (at - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = TABS.length - 1;
    if (next < 0) return;
    event.preventDefault();
    setTab(TABS[next]);
    tabRefs.current[TABS[next]]?.focus();
  };

  const duplicate = (journey: Journey) => {
    const name = m.card.copyName(journey.name);
    const id = duplicateJourney(journey.id, name);
    if (id) toast(m.card.duplicated(name), { tone: "success", action: { label: m.card.openCopy, href: `/itinerary/${id}` } });
  };

  const changeStatus = (journey: Journey, status: JourneyStatus) => {
    if (status === journey.status) return;
    setJourneyStatus(journey.id, status);
    toast(m.card.statusChanged(journey.name, c.journeyStatus[status]));
  };

  return (
    <div className="container-x pb-24 pt-[calc(var(--header-h)+2.5rem)] sm:pt-[calc(var(--header-h)+4rem)]">
      {/* Dashboard header */}
      <header>
        <p className="eyebrow flex items-center gap-4 text-muted">
          <span aria-hidden className="h-px w-10 bg-accent" />
          {m.eyebrow}
        </p>
        <SplitText as="h1" text={m.greeting(firstName)} immediate delay={0.1} className="display mt-5 max-w-[18ch] text-d2" />
        <div className="mt-8 grid gap-6 border-t border-line pt-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="font-display text-2xl [html[lang=ar]_&]:leading-normal">{tx(DEMO_PROFILE.name)}</p>
            <p className="meta mt-1 text-muted">{m.profile(tx(DEMO_PROFILE.homeCity), date(DEMO_PROFILE.memberSince, "medium"))}</p>
            <p className="mt-2 max-w-md text-sm text-muted">{m.demoProfile}</p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <Button onClick={() => setCreating(true)} aria-haspopup="dialog" icon={<Plus aria-hidden className="size-4" strokeWidth={1.5} />}>
              {m.create}
            </Button>
            <ButtonLink href="/plan" variant="outline" arrow>
              {m.openPlanner}
            </ButtonLink>
          </div>
        </div>

        <dl aria-label={m.stats.label} className="mt-10 grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="flex flex-col-reverse bg-bg p-5 sm:p-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: DURATION.base, delay: 0.15 + i * 0.07, ease: EASE_EXPO }}
            >
              <dt className="eyebrow mt-3 text-muted">{stat.label}</dt>
              <dd className="font-display text-5xl leading-none tabular-nums sm:text-6xl">{num(stat.value)}</dd>
            </motion.div>
          ))}
        </dl>
      </header>

      {/* Journeys */}
      <section aria-label={m.tabs.label} className="mt-16">
        <div role="tablist" aria-label={m.tabs.label} onKeyDown={onTabKey} className="no-scrollbar -mx-[clamp(1.25rem,4vw,4rem)] flex gap-7 overflow-x-auto border-b border-line px-[clamp(1.25rem,4vw,4rem)] md:mx-0 md:px-0">
          {TABS.map((status) => {
            const selected = tab === status;
            return (
              <button
                key={status}
                ref={(el) => {
                  tabRefs.current[status] = el;
                }}
                type="button"
                role="tab"
                id={`journeys-tab-${status}`}
                aria-selected={selected}
                aria-controls="journeys-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setTab(status)}
                className={cn("relative flex h-14 shrink-0 items-center gap-2.5 transition-colors duration-300", selected ? "text-fg" : "text-muted hover:text-fg")}
              >
                <span className="label-caps">{m.tabs[status]}</span>
                <span className="meta text-accent-text">{num(byStatus(status).length)}</span>
                {selected && <motion.span layoutId="journeys-tab-marker" aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 bg-accent" transition={{ duration: DURATION.base, ease: EASE_EXPO }} />}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id="journeys-panel" aria-labelledby={`journeys-tab-${tab}`} tabIndex={0} className="mt-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: DURATION.fast, ease: EASE_EXPO }}>
              {list.length === 0 ? (
                <EmptyState
                  title={m.empty[tab].title}
                  body={m.empty[tab].body}
                  action={
                    <div className="flex flex-wrap justify-center gap-3">
                      <ButtonLink href="/plan" arrow>
                        {c.actions.planJourney}
                      </ButtonLink>
                      <Button variant="outline" onClick={() => setCreating(true)}>
                        {m.create}
                      </Button>
                    </div>
                  }
                />
              ) : (
                <ul className="space-y-10">
                  {list.map((journey, i) => (
                    <li key={journey.id}>
                      <JourneyCard journey={journey} index={i} onRename={setRenaming} onDuplicate={duplicate} onDelete={setDeleting} onStatus={changeStatus} />
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <FavoritesSection />
      <BookingsStrip />

      {/* Reset */}
      <section aria-labelledby="reset-heading" className="mt-24 flex flex-wrap items-center justify-between gap-6 border border-dashed border-line-strong p-6">
        <div className="max-w-xl">
          <h2 id="reset-heading" className="eyebrow text-muted">
            {m.reset.heading}
          </h2>
          <p className="mt-2 text-sm text-muted">{m.reset.body}</p>
        </div>
        <Button variant="outline" onClick={() => setResetting(true)}>
          {c.actions.resetDemo}
        </Button>
      </section>

      <CreateJourneyModal open={creating} onClose={() => setCreating(false)} />
      <RenameJourneyModal journey={renaming} onClose={() => setRenaming(null)} />
      <ConfirmDialog
        open={!!deleting}
        onClose={() => setDeleting(null)}
        title={deleting ? m.deleteModal.title(deleting.name) : ""}
        body={m.deleteModal.body}
        confirmLabel={m.deleteModal.confirm}
        onConfirm={() => {
          if (!deleting) return;
          deleteJourney(deleting.id);
          toast(m.card.deleted(deleting.name));
        }}
      />
      <ConfirmDialog
        open={resetting}
        onClose={() => setResetting(false)}
        title={m.reset.heading}
        body={c.footer.resetConfirm}
        confirmLabel={m.reset.confirm}
        onConfirm={() => {
          resetDemoData();
          setTab("saved");
          toast(c.footer.resetDone, { tone: "success" });
        }}
      />
    </div>
  );
}
