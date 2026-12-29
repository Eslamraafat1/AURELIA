"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useI18n } from "@/i18n";
import { DURATION, EASE_EXPO, VIEWPORT } from "@/lib/motion";
import { DEMO_RATES, DEMO_RATES_AS_OF } from "@/lib/pricing";
import { useStore } from "@/store";
import { toast } from "@/store/ui";
import { CurrencySelect, LocaleButton, ThemeButton } from "./Header";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Footer() {
  const { c, date } = useI18n();
  const resetDemoData = useStore((s) => s.resetDemoData);
  const currency = useStore((s) => s.currency);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "invalid" | "done">("idle");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setState("invalid");
      return;
    }
    setState("done");
    setEmail("");
  };

  const columns = [
    {
      title: c.footer.discover,
      links: [
        { href: "/explore", label: c.nav.explore },
        { href: "/destinations", label: c.nav.destinations },
        { href: "/collections", label: c.nav.collections },
        { href: "/stays", label: c.nav.stays },
        { href: "/experiences", label: c.nav.experiences },
      ],
    },
    {
      title: c.footer.plan,
      links: [
        { href: "/plan", label: c.nav.plan },
        { href: "/my-journeys", label: c.nav.myJourneys },
        { href: "/bookings", label: c.nav.bookings },
      ],
    },
    {
      title: c.footer.company,
      links: [
        { href: "/journal", label: c.nav.journal },
        { href: "/#philosophy", label: c.footer.philosophy },
        { href: "/credits", label: c.footer.credits },
      ],
    },
  ];

  const letters = "AURELIA".split("");

  return (
    <footer className="relative overflow-hidden bg-forest text-ivory">
      <div className="container-x grid gap-14 pb-16 pt-20 lg:grid-cols-12 lg:pt-28">
        <div className="lg:col-span-5">
          <p className="display max-w-md text-d3">{c.brand.statement}</p>
          <p className="mt-6 max-w-sm text-ivory/70">{c.footer.tagline}</p>

          <form onSubmit={onSubmit} noValidate className="mt-12 max-w-md">
            <p className="eyebrow text-gold">{c.footer.newsletter}</p>
            <p className="mt-2 text-sm text-ivory/70">{c.footer.newsletterBody}</p>
            <div className="mt-5 flex items-center border-b border-ivory/40 transition-colors focus-within:border-ivory">
              <label htmlFor="footer-email" className="sr-only">
                {c.footer.emailLabel}
              </label>
              <input
                id="footer-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                dir="ltr"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (state !== "idle") setState("idle");
                }}
                aria-invalid={state === "invalid"}
                aria-describedby="footer-email-status"
                placeholder={c.footer.emailPlaceholder}
                className="h-12 w-full min-w-0 bg-transparent text-start outline-none placeholder:text-ivory/40"
              />
              <button type="submit" aria-label={c.footer.subscribe} className="group grid size-12 shrink-0 place-items-center">
                <ArrowRight className="flip-rtl size-5 transition-transform duration-500 ease-expo group-hover:translate-x-1" strokeWidth={1.5} />
              </button>
            </div>
            <p id="footer-email-status" role="status" className="meta mt-3 min-h-5 text-ivory/70">
              {state === "invalid" && <span className="text-coral">{c.footer.emailInvalid}</span>}
              {state === "done" && c.footer.subscribed}
            </p>
          </form>
        </div>

        <nav aria-label={c.footer.discover} className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="eyebrow mb-5 text-gold">{column.title}</p>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-line pb-0.5 text-ivory/85 hover:text-ivory">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Giant wordmark: letters rise one by one as the footer scrolls into view. */}
      <div aria-hidden data-latin dir="ltr" className="container-x flex select-none justify-between overflow-hidden border-t border-ivory/15 pt-6 leading-[0.8]">
        {letters.map((letter, i) => (
          <motion.span
            key={`${letter}-${i}`}
            className="text-[clamp(3.5rem,19.5vw,21rem)] text-ivory"
            initial={{ y: "100%" }}
            whileInView={{ y: "8%" }}
            viewport={VIEWPORT}
            transition={{ duration: DURATION.cine, delay: i * 0.06, ease: EASE_EXPO }}
          >
            {letter}
          </motion.span>
        ))}
      </div>

      <div className="relative border-t border-ivory/15 bg-ink/40">
        <div className="container-x flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="meta space-y-1 text-ivory/60">
            <p>
              © 2026 AURELIA®. {c.footer.rights} {c.footer.madeWith}
            </p>
            <p>{c.footer.demo}</p>
            {currency !== "USD" && (
              <p>
                {c.labels.demoRates} <span dir="ltr">1 USD = {DEMO_RATES[currency]} {currency}</span> · {date(DEMO_RATES_AS_OF, "medium")}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-1 gap-y-2">
            <LocaleButton />
            <CurrencySelect />
            <ThemeButton />
            <button
              type="button"
              onClick={() => {
                if (window.confirm(c.footer.resetConfirm)) {
                  resetDemoData();
                  toast(c.footer.resetDone, { tone: "success" });
                }
              }}
              className="label-caps ms-2 h-10 border border-ivory/30 px-4 !text-[0.6875rem] transition-colors hover:bg-ivory hover:text-ink"
            >
              {c.actions.resetDemo}
            </button>
            <a href="https://new-portfolio-ashy-xi.vercel.app" rel="author" target="_blank" className="label-caps ms-3 inline-flex h-10 items-center !text-[0.6875rem] hover:underline"><bdi dir="ltr">Built by Eslam Raafat</bdi></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
