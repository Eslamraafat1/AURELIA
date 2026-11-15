"use client";

import { ButtonLink, TextLink } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { Parallax, Reveal, SplitText } from "@/components/ui/Reveal";
import { useMessages } from "@/i18n";
import { homeMessages } from "@/i18n/messages/home";
import { CTA_IMAGE } from "./images";

/** K. Final call to action over the closing photograph. */
export function FinalCta() {
  const m = useMessages(homeMessages);
  return (
    <section aria-label={m.cta.lines.join(" ")}className="relative isolate flex min-h-[88svh] flex-col justify-end overflow-hidden bg-ink text-ivory">
      <Parallax amount={16} className="absolute inset-0 -z-10">
        <Picture image={CTA_IMAGE} sizes="100vw" className="absolute -inset-y-[9%] inset-x-0" imgClassName="object-[50%_40%]" />
      </Parallax>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/40" />

      <div className="container-x pb-14 pt-32 sm:pb-20 lg:pb-24">
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-4 text-ivory/80">
            <span aria-hidden className="h-px w-10 bg-coral" />
            {m.cta.eyebrow}
          </p>
        </Reveal>
        <SplitText as="h2" lines={m.cta.lines} className="display text-[clamp(2.6rem,9.4vw,10rem)] [html[lang=ar]_&]:text-[clamp(2.4rem,8vw,7.5rem)]" stagger={0.1} />

        <Reveal delay={0.15} className="mt-8 grid gap-8 border-t border-ivory/25 pt-8 lg:grid-cols-12 lg:items-end">
          <p className="text-lead max-w-xl text-ivory/90 lg:col-span-6">{m.cta.body}</p>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:col-span-6 lg:justify-end">
            <ButtonLink href="/plan" variant="accent" size="lg" arrow className="h-16 w-full px-10 sm:w-auto">
              {m.cta.plan}
            </ButtonLink>
            <TextLink href="/explore" className="self-start text-ivory sm:self-auto">
              {m.cta.explore}
            </TextLink>
          </div>
        </Reveal>
        <p className="meta mt-8 text-ivory/60">{m.cta.note}</p>
      </div>
    </section>
  );
}
