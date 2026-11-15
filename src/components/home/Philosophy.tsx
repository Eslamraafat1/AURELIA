"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Wordmark } from "@/components/layout/Wordmark";
import { Picture } from "@/components/ui/Picture";
import { MaskReveal, Parallax, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { useI18n, useMessages } from "@/i18n";
import { homeMessages } from "@/i18n/messages/home";
import { pad2 } from "@/lib/utils";
import { PHILOSOPHY_IMAGE } from "./images";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const words = (text: string) => text.split(/\s+/).filter(Boolean);

/**
 * I. The AURELIA philosophy — oversized editorial type that "inks in" word by word as it is
 * scrolled through. Words are fully visible by default; the scrub only applies when motion is
 * allowed, so the statement is never hidden.
 */
export function Philosophy() {
  const m = useMessages(homeMessages);
  const { tx, locale } = useI18n();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const statement = el.querySelector("[data-philosophy-statement]");
      const targets = el.querySelectorAll("[data-word]");
      if (!statement || !targets.length) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          targets,
          { opacity: 0.14 },
          { opacity: 1, ease: "none", stagger: 0.12, scrollTrigger: { trigger: statement, start: "top 82%", end: "bottom 48%", scrub: 0.5 } },
        );
      });
    },
    { scope: root, dependencies: [locale], revertOnUpdate: true },
  );

  return (
    <section ref={root} id="philosophy" aria-labelledby="home-philosophy" className="container-x section-y scroll-mt-[var(--header-h)]">
      <p id="home-philosophy" className="eyebrow mb-8 flex items-center gap-4 text-muted md:mb-12">
        <span className="text-accent-text">{m.philosophy.index}</span>
        <span aria-hidden className="h-px w-10 bg-line-strong" />
        {m.philosophy.eyebrow}
      </p>

      <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-8">
          <blockquote data-philosophy-statement className="display text-[clamp(2.25rem,6.2vw,6.25rem)]">
            <p>
              {words(m.philosophy.first).map((word, i) => (
                <span key={`a-${i}`} data-word className="inline-block will-change-[opacity]">
                  {word}
                  {" "}
                </span>
              ))}
              {words(m.philosophy.second).map((word, i) => (
                <span key={`b-${i}`} data-word className="inline-block text-accent-text will-change-[opacity] [html[lang=en]_&]:italic">
                  {word}
                  {" "}
                </span>
              ))}
            </p>
          </blockquote>

          <div className="mt-10 grid gap-8 border-t border-line pt-8 md:mt-14 md:grid-cols-8">
            <p className="text-lead text-muted md:col-span-5">{m.philosophy.body}</p>
            <p className="flex items-end md:col-span-3 md:justify-end">
              <Wordmark className="text-base text-muted" />
            </p>
          </div>
        </div>

        <figure className="lg:col-span-4 lg:mt-24">
          <MaskReveal>
            <Parallax amount={14} className="aspect-[16/11] sm:aspect-[16/9] lg:aspect-[3/4]">
              <Picture image={PHILOSOPHY_IMAGE} sizes="(min-width: 1024px) 32vw, 100vw" className="absolute -inset-y-[8%] inset-x-0" imgClassName="object-[35%_60%]" />
            </Parallax>
          </MaskReveal>
          {PHILOSOPHY_IMAGE.caption && <figcaption className="meta mt-3 text-muted">{tx(PHILOSOPHY_IMAGE.caption)}</figcaption>}
        </figure>
      </div>

      <Stagger as="ol" className="mt-14 grid border-t border-line-strong md:mt-20 md:grid-cols-3 md:gap-x-8">
        {m.philosophy.tenets.map((tenet, i) => (
          <StaggerItem as="li" key={tenet.title} className="border-b border-line py-6 md:border-b-0 md:py-8">
            <p className="meta text-accent-text">N° {pad2(i + 1)}</p>
            <h3 className="display mt-3 text-d4">{tenet.title}</h3>
            <p className="mt-3 max-w-sm text-muted">{tenet.body}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
