"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { Wordmark } from "@/components/layout/Wordmark";
import { ButtonLink } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { useI18n, useMessages } from "@/i18n";
import { homeMessages } from "@/i18n/messages/home";
import { GSAP_CINE, GSAP_EXPO } from "@/lib/motion";
import { cn, formatCoords } from "@/lib/utils";
import { HERO_COORDS, HERO_IMAGE } from "./images";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const INTRO_KEY = "aurelia-intro-seen";
const GUTTER = "clamp(1.25rem,4vw,4rem)";

/**
 * Whether this page load is the visitor's first of the session, decided once per page load so a
 * re-mount (React strict mode, navigating back to "/") does not replay the brand reveal.
 */
let firstVisit: boolean | null = null;
let decidedAt = 0;

function shouldPlayBrand(): boolean {
  if (firstVisit === null) {
    decidedAt = performance.now();
    try {
      firstVisit = window.sessionStorage.getItem(INTRO_KEY) !== "1";
      window.sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      firstVisit = true;
    }
  }
  return firstVisit && performance.now() - decidedAt < 800;
}

/**
 * A. Immersive hero.
 *
 * Server-rendered markup is the finished composition: nothing is hidden by CSS, so visitors
 * without JavaScript or with reduced motion get the static hero. With motion allowed, a GSAP
 * timeline plays the intro (brand → masked photograph → headline → support → actions → location
 * → scroll cue) in about 2.5 s without ever intercepting input, then hands over to a scrubbed
 * scroll transform and, on fine pointers, a three-layer depth parallax.
 */
export function Hero() {
  const m = useMessages(homeMessages);
  const { rtl } = useI18n();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const mm = gsap.matchMedia();

      /* ── Intro ── */
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const brand = shouldPlayBrand();
        // The route template lifts a forest curtain for ~0.8 s; start underneath it.
        const open = brand ? 1.1 : 0.3;
        const tl = gsap.timeline({ defaults: { ease: GSAP_EXPO } });

        if (brand) {
          tl.set(q("[data-hero-brand]"), { autoAlpha: 1 })
            .from(q("[data-hero-wordmark]"), { yPercent: 115, duration: 0.75 }, 0.3)
            .from(q("[data-hero-brandline]"), { scaleX: 0, duration: 0.7, ease: GSAP_CINE }, 0.4)
            .from(q("[data-hero-brandtag]"), { autoAlpha: 0, y: 8, duration: 0.5 }, 0.55)
            .to(q("[data-hero-brand]"), { autoAlpha: 0, y: -28, duration: 0.55, ease: "power2.in" }, open + 0.05);
        }

        tl.fromTo(
          q("[data-hero-mask]"),
          { clipPath: brand ? "inset(50% 50% 50% 50%)" : "inset(0% 0% 100% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: brand ? 1.05 : 0.9, ease: GSAP_CINE, clearProps: "clipPath" },
          open,
        )
          .from(q("[data-hero-zoom]"), { scale: 1.28, duration: 1.9, clearProps: "transform" }, open)
          .from(q("[data-hero-line]"), { yPercent: 118, duration: 0.95, stagger: 0.09 }, open + 0.35)
          .from(q("[data-hero-support]"), { autoAlpha: 0, y: 18, duration: 0.7 }, open + 0.65)
          .from(q("[data-hero-cta]"), { autoAlpha: 0, y: 16, duration: 0.6, stagger: 0.08 }, open + 0.78)
          .from(q("[data-hero-location]"), { autoAlpha: 0, y: -10, duration: 0.6 }, open + 0.88)
          .from(q("[data-hero-scroll]"), { autoAlpha: 0, duration: 0.6 }, open + 0.95);
      });

      /* ── Scroll transform + pointer depth ── */
      mm.add(
        { motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1024px)", fine: "(hover: hover) and (pointer: fine)" },
        (context) => {
          const { motion, desktop, fine } = context.conditions as { motion: boolean; desktop: boolean; fine: boolean };
          if (!motion) return;

          const scrub = gsap.timeline({ scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: desktop ? 0.4 : true } });
          if (desktop) {
            // The photograph closes into a framed plate on the forest field as the page moves on.
            scrub
              .fromTo(q("[data-hero-frame]"), { clipPath: "inset(0% 0% 0% 0%)" }, { clipPath: "inset(0% 4.5% 12% 4.5%)", ease: "none" }, 0)
              .to(q("[data-hero-drift]"), { yPercent: 9, scale: 1.14, ease: "none" }, 0)
              .to(q("[data-hero-content]"), { yPercent: -14, autoAlpha: 0, ease: "none" }, 0);
          } else {
            // Mobile: a light drift only (one transform, one fade).
            scrub.to(q("[data-hero-drift]"), { yPercent: 7, ease: "none" }, 0).to(q("[data-hero-content]"), { autoAlpha: 0, ease: "none" }, 0);
          }

          if (!(desktop && fine)) return;
          const layers: { target: Element | undefined; x: number; y: number }[] = [
            { target: q('[data-hero-depth="back"]')[0], x: -26, y: -16 },
            { target: q('[data-hero-depth="mid"]')[0], x: 12, y: 8 },
            { target: q('[data-hero-depth="front"]')[0], x: 26, y: 16 },
          ];
          const movers = layers
            .filter((layer): layer is { target: Element; x: number; y: number } => !!layer.target)
            .map((layer) => ({
              x: gsap.quickTo(layer.target, "x", { duration: 1.1, ease: "power3.out" }),
              y: gsap.quickTo(layer.target, "y", { duration: 1.1, ease: "power3.out" }),
              fx: layer.x,
              fy: layer.y,
            }));
          const move = (nx: number, ny: number) => movers.forEach((mover) => (mover.x(nx * mover.fx), mover.y(ny * mover.fy)));
          const onMove = (event: PointerEvent) => move(event.clientX / window.innerWidth - 0.5, event.clientY / window.innerHeight - 0.5);
          const onLeave = () => move(0, 0);
          el.addEventListener("pointermove", onMove, { passive: true });
          el.addEventListener("pointerleave", onLeave);
          return () => {
            el.removeEventListener("pointermove", onMove);
            el.removeEventListener("pointerleave", onLeave);
          };
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} data-hero aria-labelledby="hero-title" className="relative isolate flex h-[100svh] min-h-[40rem] flex-col overflow-hidden bg-forest text-ivory">
      {/* Photograph: mask (intro) › frame (scroll clip) › drift (scroll) › depth (pointer) › zoom (intro) */}
      <div data-hero-mask className="absolute inset-0">
        <div data-hero-frame className="absolute inset-0 overflow-hidden">
          <div data-hero-drift className="absolute inset-0 will-change-transform">
            <div data-hero-depth="back" className="absolute -inset-[3%] will-change-transform">
              <div data-hero-zoom className="absolute inset-0">
                <Picture image={HERO_IMAGE} sizes="100vw" priority quality={80} className="absolute inset-0 bg-forest" imgClassName="object-[50%_44%]" />
              </div>
            </div>
          </div>
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/15 to-ink/80" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink/45 via-transparent to-transparent rtl:bg-gradient-to-l" />
        </div>
      </div>

      {/* Brand reveal — only ever made visible by the intro timeline. */}
      <div data-hero-brand aria-hidden className="pointer-events-none invisible absolute inset-0 z-30 grid place-items-center">
        <div className="flex flex-col items-center px-6 text-center">
          <span className="block overflow-hidden py-2">
            <span data-hero-wordmark className="block">
              <Wordmark className="ps-[0.34em] text-[clamp(2.1rem,7.5vw,6rem)]" />
            </span>
          </span>
          <span data-hero-brandline className="mt-5 block h-px w-28 bg-ivory/50" />
          <span data-hero-brandtag className="eyebrow mt-5 text-ivory/75">
            {m.hero.intro}
          </span>
        </div>
      </div>

      <div
        data-hero-content
        className="container-x relative z-10 flex flex-1 flex-col justify-end pb-[5.5rem] pt-[calc(var(--header-h)+3.5rem)] sm:pb-28 lg:pb-32"
      >
        <div data-hero-depth="front" className="pointer-events-none absolute inset-0">
          <p
            data-hero-location
            className="meta absolute top-[calc(var(--header-h)+0.75rem)] flex items-start gap-3 text-ivory/85 lg:top-[calc(var(--header-h)+1.5rem)]"
            style={{ insetInlineStart: GUTTER }}
          >
            <span aria-hidden className="relative mt-[0.35rem] grid size-2 shrink-0 place-items-center">
              <span className="absolute size-2 rounded-full bg-coral motion-safe:animate-[aurelia-pulse_2.4s_ease-out_infinite]" />
              <span className="size-2 rounded-full bg-coral" />
            </span>
            <span className="flex flex-col">
              <span className="sr-only">{m.hero.locationLabel}: </span>
              <span>
                {m.hero.locationName}
                <span className="hidden text-ivory/60 sm:inline"> — {m.hero.locationRegion}</span>
              </span>
              <span dir="ltr" data-latin="mono" className="text-ivory/60 rtl:text-end">
                {formatCoords(HERO_COORDS.lat, HERO_COORDS.lng)}
              </span>
            </span>
          </p>

          <p
            data-hero-scroll
            className="eyebrow absolute top-[calc(var(--header-h)+0.75rem)] flex items-center gap-3 text-ivory/75 sm:bottom-24 sm:top-auto lg:bottom-36 lg:[writing-mode:vertical-rl]"
            style={{ insetInlineEnd: GUTTER }}
          >
            <span className="sr-only sm:not-sr-only">{m.hero.scroll}</span>
            <span aria-hidden className="relative block h-px w-12 overflow-hidden bg-ivory/25 lg:h-16 lg:w-px">
              <span className="absolute inset-0 hidden bg-ivory lg:block motion-safe:animate-[aurelia-scroll-hint_2.2s_cubic-bezier(0.65,0,0.35,1)_infinite]" />
            </span>
            <ArrowDown aria-hidden className="size-3.5 lg:hidden" strokeWidth={1.5} />
          </p>
        </div>

        <div data-hero-depth="mid" className="relative">
          <h1
            id="hero-title"
            className="display text-[clamp(2.9rem,min(13vw,15.5svh),10.5rem)] [html[lang=ar]_&]:text-[clamp(2.6rem,min(11vw,11svh),7.5rem)]"
          >
            {m.hero.lines.map((line, i) => (
              <span key={line} className={cn("-my-[0.12em] block overflow-hidden py-[0.12em]", i === 1 && "md:ps-[9vw]", i === 2 && "md:ps-[3vw]")}>
                <span data-hero-line className={cn("block will-change-transform", i === 2 && !rtl && "italic", i === 2 && "text-sand")}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-12 lg:items-end lg:gap-8">
            <p data-hero-support className="text-lead max-w-md text-ivory/90 lg:col-span-5">
              {m.hero.support}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-7">
              <ButtonLink data-hero-cta href="/explore" variant="light" size="lg" arrow className="w-full sm:w-auto">
                {m.hero.explore}
              </ButtonLink>
              <ButtonLink data-hero-cta href="/plan" variant="light-outline" size="lg" className="w-full backdrop-blur-sm sm:w-auto">
                {m.hero.plan}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
