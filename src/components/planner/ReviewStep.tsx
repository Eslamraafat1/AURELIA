"use client";

import { X } from "lucide-react";
import type { ReactNode } from "react";
import { countryNameOf, IconButton } from "@/components/itinerary/shared";
import { DemoBadge } from "@/components/ui/controls";
import { Picture } from "@/components/ui/Picture";
import { getExperience, getStay, resolve } from "@/data";
import { useI18n, useMessages } from "@/i18n";
import { plannerMessages } from "@/i18n/messages/planner";
import { pad2 } from "@/lib/utils";
import { useStore } from "@/store";
import { toast } from "@/store/ui";
import { usePlannerFigures } from "./figures";
import { StepHeading, type StepProps } from "./StepHeading";

export function ReviewStep({ focusHeading, onEdit }: StepProps & { onEdit: (step: number) => void }) {
  const { c, tx, money, date } = useI18n();
  const m = useMessages(plannerMessages);
  const patchDraft = useStore((s) => s.patchDraft);
  const { draft, destinations, nights, days, estimate, party, budgetTotal, budgetPerPerson, hasEstimate, standing } = usePlannerFigures();
  const stays = resolve(draft.staySlugs, getStay);
  const experiences = resolve(draft.experienceSlugs, getExperience);

  const block = (step: number | null, title: string, children: ReactNode) => (
    <section className="grid gap-3 border-t border-line py-6 sm:grid-cols-12 sm:gap-6">
      <div className="flex items-start justify-between gap-4 sm:col-span-4 sm:flex-col sm:justify-start">
        <h3 className="eyebrow text-muted">{title}</h3>
        {step !== null && (
          <button type="button" onClick={() => onEdit(step)} aria-label={m.review.edit(title)} className="label-caps link-line -my-2 min-h-11 pb-1 text-accent-text">
            {c.actions.edit}
          </button>
        )}
      </div>
      <div className="min-w-0 sm:col-span-8">{children}</div>
    </section>
  );

  const big = "font-display text-2xl leading-tight sm:text-3xl [html[lang=ar]_&]:leading-normal";

  return (
    <div>
      <StepHeading index={5} title={m.review.heading} lead={m.review.lead} focus={focusHeading} />

      <div className="border-b border-line">
        {block(
          0,
          c.labels.destinations,
          <ol className="grid gap-4 min-[480px]:grid-cols-2">
            {destinations.map((d, i) => {
              const country = countryNameOf(d);
              return (
                <li key={d.slug} className="flex items-center gap-3">
                  <Picture image={d.cover} sizes="64px" decorative className="size-16 shrink-0" />
                  <div className="min-w-0">
                    <p className="meta text-accent-text">
                      {m.destination.stop(i + 1)} · {pad2(i + 1)}
                    </p>
                    <p className="truncate font-display text-xl leading-tight [html[lang=ar]_&]:leading-normal">{tx(d.name)}</p>
                    {country && <p className="meta truncate text-muted">{tx(country)}</p>}
                  </div>
                </li>
              );
            })}
          </ol>,
        )}

        {block(
          1,
          c.labels.dates,
          draft.startDate && draft.endDate ? (
            <>
              <p className={big}>
                {date(draft.startDate, "weekday")} — {date(draft.endDate, "medium")}
              </p>
              <p className="meta mt-2 text-muted">
                {m.review.nightsDays(c.count.nights(nights), c.count.days(days))}
                {draft.flexibleDates ? ` · ${c.labels.flexible} (${m.summary.flexible})` : ""}
              </p>
            </>
          ) : (
            <p className="text-muted">{m.dates.notChosen}</p>
          ),
        )}

        {block(
          2,
          c.labels.travelers,
          <>
            <p className={big}>{[c.count.adults(draft.travelers.adults), draft.travelers.children > 0 ? c.count.children(draft.travelers.children) : null].filter(Boolean).join(" · ")}</p>
            <p className="meta mt-2 text-muted">{c.count.rooms(draft.travelers.rooms)}</p>
          </>,
        )}

        {block(
          3,
          c.labels.style,
          draft.style ? (
            <>
              <p className={big}>{c.style[draft.style]}</p>
              <p className="mt-2 text-sm text-muted">{c.styleLine[draft.style]}</p>
            </>
          ) : (
            <p className="text-muted">{m.summary.empty}</p>
          ),
        )}

        {block(
          4,
          c.labels.budget,
          <dl className="grid gap-4 min-[480px]:grid-cols-2">
            <div>
              <dt className="meta text-muted">{m.budget.perPersonFigure}</dt>
              <dd className={`${big} tabular-nums`}>{money(budgetPerPerson)}</dd>
            </div>
            <div>
              <dt className="meta text-muted">{m.budget.totalFigure(c.count.travelers(party))}</dt>
              <dd className={`${big} tabular-nums`}>{money(budgetTotal)}</dd>
            </div>
          </dl>,
        )}

        {block(
          null,
          m.review.costs,
          hasEstimate ? (
            <>
              <dl className="grid gap-4 min-[480px]:grid-cols-2">
                <div>
                  <dt className="meta text-muted">{m.review.perPerson}</dt>
                  <dd className="font-display text-2xl leading-tight tabular-nums">
                    {money(estimate.perPersonLow)} – {money(estimate.perPersonHigh)}
                  </dd>
                </div>
                <div>
                  <dt className="meta text-muted">{m.review.total}</dt>
                  <dd className="font-display text-2xl leading-tight tabular-nums">
                    {money(estimate.totalLow)} – {money(estimate.totalHigh)}
                  </dd>
                </div>
              </dl>
              {standing && <p className="mt-4 text-sm">{standing === "under" ? m.budget.under : standing === "above" ? m.budget.above : m.budget.within}</p>}
              <p className="mt-3 text-sm text-muted">{m.review.costsNote}</p>
              <DemoBadge className="mt-4" />
            </>
          ) : (
            <p className="text-muted">{m.budget.noEstimate}</p>
          ),
        )}

        {block(
          null,
          m.review.queued,
          stays.length + experiences.length === 0 ? (
            <p className="text-muted">{m.review.queuedNone}</p>
          ) : (
            <>
              <p className="text-sm text-muted">{m.review.queuedLead}</p>
              {stays.length > 0 && (
                <>
                  <h4 className="meta mt-5 text-muted">{m.review.queuedStays}</h4>
                  <ul className="mt-2 divide-y divide-line border-y border-line">
                    {stays.map((stay) => {
                      const name = tx(stay.name);
                      return (
                        <li key={stay.slug} className="flex items-center gap-3 py-2.5">
                          {stay.images[0] && <Picture image={stay.images[0]} sizes="56px" decorative className="size-14 shrink-0" />}
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium">{name}</p>
                            <p className="meta truncate text-muted">{c.stayType[stay.type]}</p>
                          </div>
                          <IconButton
                            label={m.review.unqueue(name)}
                            onClick={() => {
                              patchDraft({ staySlugs: draft.staySlugs.filter((s) => s !== stay.slug) });
                              toast(m.review.unqueued(name));
                            }}
                          >
                            <X className="size-4" strokeWidth={1.5} />
                          </IconButton>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
              {experiences.length > 0 && (
                <>
                  <h4 className="meta mt-5 text-muted">{m.review.queuedExperiences}</h4>
                  <ul className="mt-2 divide-y divide-line border-y border-line">
                    {experiences.map((experience) => {
                      const name = tx(experience.title);
                      return (
                        <li key={experience.slug} className="flex items-center gap-3 py-2.5">
                          {experience.images[0] && <Picture image={experience.images[0]} sizes="56px" decorative className="size-14 shrink-0" />}
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-medium">{name}</p>
                            <p className="meta truncate text-muted">
                              {c.experienceCategory[experience.category]} · {money(experience.pricePerPerson)} {c.labels.perPerson}
                            </p>
                          </div>
                          <IconButton
                            label={m.review.unqueue(name)}
                            onClick={() => {
                              patchDraft({ experienceSlugs: draft.experienceSlugs.filter((s) => s !== experience.slug) });
                              toast(m.review.unqueued(name));
                            }}
                          >
                            <X className="size-4" strokeWidth={1.5} />
                          </IconButton>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </>
          ),
        )}
      </div>
    </div>
  );
}
