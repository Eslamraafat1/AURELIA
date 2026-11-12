"use client";

import { AnimatePresence, motion } from "motion/react";
import { Bookmark, Menu, Moon, Search, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n";
import { useFocusTrap, useLockScroll, useEscape } from "@/lib/hooks";
import { DURATION, EASE_CINE, EASE_EXPO } from "@/lib/motion";
import { CURRENCIES } from "@/lib/pricing";
import type { CurrencyCode } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";
import { selectSavedCount, useStore } from "@/store";
import { openSearch, setMenuOpen, setTheme, useHydrated, useTheme, useUI } from "@/store/ui";
import { Wordmark } from "./Wordmark";

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

/**
 * Global header.
 * - Transparent with light type while a page's `[data-hero]` section is under it, solid afterwards.
 * - Slides away when scrolling down, returns when scrolling up.
 */
export function Header() {
  const { c } = useI18n();
  const pathname = usePathname();
  const menuOpen = useUI((s) => s.menuOpen);
  const [overHero, setOverHero] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      const limit = hero ? hero.offsetTop + hero.offsetHeight - 80 : 0;
      setOverHero(!!hero && y < limit);
      setScrolled(y > 24);
      setHidden(y > lastY && y > 480);
      lastY = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const links = [
    { href: "/explore", label: c.nav.explore },
    { href: "/destinations", label: c.nav.destinations },
    { href: "/stays", label: c.nav.stays },
    { href: "/experiences", label: c.nav.experiences },
    { href: "/collections", label: c.nav.collections },
    { href: "/journal", label: c.nav.journal },
  ];

  // Light type over hero imagery and over the (forest) mobile menu.
  const light = overHero || menuOpen;

  return (
    <>
      <a
        href="#main"
        className="label-caps fixed start-4 top-4 z-[100] -translate-y-24 bg-primary px-4 py-3 text-on-primary transition-transform focus:translate-y-0"
      >
        {c.nav.skip}
      </a>

      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color,backdrop-filter] duration-500 ease-soft",
          light ? "border-b border-transparent text-ivory" : "text-fg",
          !light && scrolled && !menuOpen && "border-b border-line bg-bg/85 backdrop-blur-xl",
          !light && !scrolled && "border-b border-transparent",
        )}
        animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
        transition={{ duration: DURATION.base, ease: EASE_EXPO }}
      >
        <div className="container-x flex h-[var(--header-h)] items-center justify-between gap-4">
          <Link href="/" aria-label={c.nav.home} className="relative z-[70] shrink-0">
            <Wordmark className={cn("h-5 transition-colors duration-500", menuOpen && "text-ivory")} />
          </Link>

          <nav aria-label={c.nav.main} className="hidden lg:block">
            <ul className="flex items-center gap-7 xl:gap-9">
              {links.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn("relative py-2 text-[0.8125rem] font-medium tracking-wide transition-opacity duration-300", active ? "opacity-100" : "opacity-75 hover:opacity-100")}
                    >
                      {link.label}
                      {active && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-x-0 -bottom-0.5 h-px bg-current"
                          transition={{ duration: DURATION.base, ease: EASE_EXPO }}
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative z-[70] flex items-center gap-0.5 sm:gap-1">
            <button
              type="button"
              onClick={openSearch}
              aria-label={c.nav.search}
              aria-keyshortcuts="Control+K Meta+K"
              className={cn("group flex h-11 items-center gap-2 rounded-full px-3 transition-colors hover:bg-current/10", menuOpen && "text-ivory")}
            >
              <Search className="size-[1.125rem]" strokeWidth={1.5} />
              <kbd className="meta hidden opacity-60 xl:inline">⌘K</kbd>
            </button>

            <div className="hidden items-center md:flex">
              <LocaleButton />
              <CurrencySelect />
              <ThemeButton />
            </div>

            <SavedLink className={cn(menuOpen && "text-ivory")} />

            <Link
              href="/plan"
              className={cn(
                "label-caps ms-2 hidden h-10 items-center px-5 transition-colors duration-500 xl:inline-flex",
                light ? "bg-ivory text-ink hover:bg-coral" : "bg-primary text-on-primary hover:bg-accent hover:text-ink",
              )}
            >
              {c.nav.plan}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? c.nav.close : c.nav.menu}
              className={cn("grid size-11 place-items-center lg:hidden", menuOpen && "text-ivory")}
            >
              {menuOpen ? <X className="size-6" strokeWidth={1.5} /> : <Menu className="size-6" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>{menuOpen && <MobileMenu links={links} pathname={pathname} />}</AnimatePresence>
    </>
  );
}

function SavedLink({ className }: { className?: string }) {
  const { c, num } = useI18n();
  const hydrated = useHydrated();
  const count = useStore(selectSavedCount);
  const shown = hydrated ? count : 0;
  return (
    <Link href="/my-journeys" aria-label={c.nav.saved(shown)} className={cn("relative grid size-11 place-items-center rounded-full transition-colors hover:bg-current/10", className)}>
      <Bookmark className="size-[1.125rem]" strokeWidth={1.5} />
      {shown > 0 && (
        <span aria-hidden className="absolute end-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-coral px-1 font-mono text-[0.625rem] font-medium leading-none text-ink">
          {num(shown)}
        </span>
      )}
    </Link>
  );
}

export function LocaleButton({ className }: { className?: string }) {
  const { locale, setLocale, c } = useI18n();
  const next = locale === "en" ? "ar" : "en";
  return (
    <button
      type="button"
      onClick={() => setLocale(next)}
      lang={next}
      aria-label={`${c.nav.language}: ${next === "ar" ? c.nav.switchToArabic : c.nav.switchToEnglish}`}
      className={cn("h-11 rounded-full px-3 text-[0.8125rem] font-medium transition-colors hover:bg-current/10", className)}
    >
      {next === "ar" ? "ع" : "EN"}
    </button>
  );
}

export function CurrencySelect({ className }: { className?: string }) {
  const { c } = useI18n();
  const hydrated = useHydrated();
  const currency = useStore((s) => s.currency);
  const setCurrency = useStore((s) => s.setCurrency);
  return (
    <label className={cn("relative flex h-11 items-center rounded-full px-1 transition-colors hover:bg-current/10", className)}>
      <span className="sr-only">{c.nav.currency}</span>
      <select
        value={hydrated ? currency : "USD"}
        onChange={(event) => setCurrency(event.target.value as CurrencyCode)}
        className="meta h-11 cursor-pointer appearance-none bg-transparent px-2 text-center font-medium outline-none [&>option]:bg-elevated [&>option]:text-fg"
      >
        {CURRENCIES.map((code) => (
          <option key={code} value={code}>
            {code}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ThemeButton({ className }: { className?: string }) {
  const { c } = useI18n();
  const theme = useTheme();
  return (
    <button
      type="button"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      aria-label={theme === "dark" ? c.nav.themeToLight : c.nav.themeToDark}
      className={cn("grid size-11 place-items-center rounded-full transition-colors hover:bg-current/10", className)}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.3, ease: EASE_EXPO }}
          className="grid"
        >
          {theme === "dark" ? <Sun className="size-[1.125rem]" strokeWidth={1.5} /> : <Moon className="size-[1.125rem]" strokeWidth={1.5} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

function MobileMenu({ links, pathname }: { links: { href: string; label: string }[]; pathname: string }) {
  const { c } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  useLockScroll(true);
  useFocusTrap(ref, true);
  useEscape(() => setMenuOpen(false));

  const all = [...links, { href: "/plan", label: c.nav.plan }, { href: "/my-journeys", label: c.nav.myJourneys }, { href: "/bookings", label: c.nav.bookings }];

  return (
    <motion.div
      ref={ref}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={c.nav.menu}
      tabIndex={-1}
      className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-forest text-ivory outline-none lg:hidden"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: DURATION.slow, ease: EASE_CINE }}
    >
      <nav aria-label={c.nav.main} className="container-x flex-1 pt-[calc(var(--header-h)+1.5rem)]">
        <ul>
          {all.map((link, i) => {
            const active = isActive(pathname, link.href);
            return (
              <li key={link.href} className="overflow-hidden border-b border-ivory/15">
                <motion.div
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: DURATION.slow, delay: 0.25 + i * 0.05, ease: EASE_EXPO }}
                >
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-14 items-baseline justify-between gap-4 py-3"
                  >
                    <span className={cn("display text-[clamp(1.9rem,8.5vw,3rem)]", active && "text-coral")}>{link.label}</span>
                    <span className="meta flex items-center gap-2 text-ivory/50">
                      {active && <span aria-hidden className="size-1.5 rounded-full bg-coral" />}
                      {pad2(i + 1)}
                    </span>
                  </Link>
                </motion.div>
              </li>
            );
          })}
        </ul>
      </nav>

      <motion.div
        className="container-x flex items-center justify-between gap-2 py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: DURATION.base, delay: 0.7 }}
      >
        <p className="meta max-w-[14rem] text-ivory/60">{c.brand.statement}</p>
        <div className="flex items-center">
          <LocaleButton />
          <CurrencySelect />
          <ThemeButton />
        </div>
      </motion.div>
    </motion.div>
  );
}
