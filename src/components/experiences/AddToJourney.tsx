"use client";

import { ArrowRight, Check, MapPin, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { getDestination, getExperience, resolve } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { experiencesMessages } from "@/i18n/messages/experiences";
import type { Journey } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useStore } from "@/store";
import { toast, useHydrated } from "@/store/ui";

/**
 * "Add to journey" for an experience: opens a dialog listing the visitor's journeys in progress,
 * adds the experience to the chosen one (on the best-matching day), or hands off to the planner.
 */
export function AddToJourney({
  slug,
  variant = "outline",
  size = "md",
  className,
}: {
  slug: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  const { c } = useI18n();
  const [open, setOpen] = useState(false);
  if (!getExperience(slug)) return null;
  return (
    <>
      <Button variant={variant} size={size} className={className} icon={<Plus aria-hidden className="size-4" strokeWidth={1.5} />} onClick={() => setOpen(true)} aria-haspopup="dialog">
        {c.actions.addToJourney}
      </Button>
      <AddToJourneyDialog slug={slug} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function AddToJourneyDialog({ slug, open, onClose }: { slug: string; open: boolean; onClose: () => void }) {
  const { c, tx, dateRange } = useI18n();
  const m = useMessages(experiencesMessages).journey;
  const router = useRouter();
  const hydrated = useHydrated();
  const journeys = useStore((s) => s.journeys);
  const addExperienceToJourney = useStore((s) => s.addExperienceToJourney);
  const queueExperience = useStore((s) => s.queueExperience);

  const experience = getExperience(slug);
  const destination = experience ? getDestination(experience.destinationSlug) : undefined;
  const destinationName = destination ? tx(destination.name) : "";

  /** Journeys still being planned; those that visit this experience's destination come first. */
  const destinationSlug = experience?.destinationSlug;
  const visits = (j: Journey) => !!destinationSlug && j.days.some((d) => d.destinationSlug === destinationSlug);
  const candidates = journeys
    .filter((j) => j.status !== "completed")
      .map((journey) => ({
        journey,
        visits: visits(journey),
        already: journey.days.some((d) => d.items.some((item) => item.experienceSlug === slug)),
      }))
      .sort((a, b) => Number(b.visits) - Number(a.visits));

  if (!experience) return null;

  const choose = (journey: Journey) => {
    const dayIndex = addExperienceToJourney(journey.id, slug);
    if (dayIndex < 0) {
      toast(m.failed);
      return;
    }
    toast(m.added(journey.name, dayIndex + 1), {
      tone: "success",
      duration: 7000,
      action: { label: m.openItinerary, href: `/itinerary/${journey.id}` },
    });
    onClose();
  };

  const startNew = () => {
    queueExperience(slug);
    toast(m.queued, { tone: "success" });
    onClose();
    router.push("/plan");
  };

  return (
    <Modal open={open} onClose={onClose} label={m.title}>
      <div className="p-6 sm:p-9">
        <p className="eyebrow text-accent-text">{c.actions.addToJourney}</p>
        <h2 className="display mt-3 pe-10 text-d4">{tx(experience.title)}</h2>
        <p className="mt-3 text-sm text-muted">{m.intro}</p>

        <h3 className="eyebrow mt-8 border-b border-line pb-3 text-muted">{m.yourJourneys}</h3>

        {!hydrated ? (
          <div aria-busy="true" className="space-y-px">
            <span className="sr-only">{c.labels.loading}</span>
            {[0, 1].map((i) => (
              <div key={i} aria-hidden className="h-[4.75rem] border-b border-line bg-surface/50 motion-safe:animate-pulse" />
            ))}
          </div>
        ) : candidates.length === 0 ? (
          <p className="border-b border-line py-6 text-sm text-muted">{m.noJourneys}</p>
        ) : (
          <ul>
            {candidates.map(({ journey, visits, already }, i) => {
              const places = resolve(journey.destinationSlugs, getDestination)
                .map((d) => tx(d.name))
                .join(" · ");
              return (
                <li key={journey.id} className="border-b border-line">
                  <button
                    type="button"
                    data-autofocus={i === 0 ? true : undefined}
                    disabled={already}
                    onClick={() => choose(journey)}
                    className="group flex w-full items-center gap-4 py-4 text-start transition-colors hover:bg-surface/60 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-transparent sm:px-3"
                  >
                    <span className="min-w-0 flex-1">
                      <span dir="auto" className="block truncate font-display text-xl leading-snug [html[lang=ar]_&]:leading-normal">
                        {journey.name}
                      </span>
                      <span className="meta mt-1 block text-muted">
                        {journey.startDate && journey.endDate ? dateRange(journey.startDate, journey.endDate) : c.labels.flexible}
                        {" · "}
                        {c.count.days(journey.days.length)}
                      </span>
                      {places && <span className="mt-1 block truncate text-sm text-muted">{places}</span>}
                      <span className={cn("mt-2 inline-flex items-start gap-1.5 text-[0.8125rem]", already || visits ? "text-accent-text" : "text-muted")}>
                        {already ? (
                          <Check aria-hidden className="mt-0.5 size-3.5 shrink-0" strokeWidth={2} />
                        ) : (
                          <MapPin aria-hidden className="mt-0.5 size-3.5 shrink-0" strokeWidth={1.5} />
                        )}
                        {already ? m.already : visits ? m.visits(destinationName) : m.notVisits(destinationName)}
                      </span>
                    </span>
                    {!already && (
                      <span
                        aria-hidden
                        className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-fg group-hover:bg-fg group-hover:text-bg"
                      >
                        <Plus className="size-4" strokeWidth={1.5} />
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-8">
          <p className="eyebrow mb-4 flex items-center gap-4 text-muted">
            <span>{m.or}</span>
            <span aria-hidden className="h-px flex-1 bg-line" />
          </p>
          <Button variant="primary" className="w-full" onClick={startNew} icon={<ArrowRight aria-hidden className="flip-rtl size-4 shrink-0" strokeWidth={1.5} />}>
            {m.startNew}
          </Button>
          <p className="mt-3 text-sm text-muted">{m.startNewHint}</p>
        </div>
      </div>
    </Modal>
  );
}
