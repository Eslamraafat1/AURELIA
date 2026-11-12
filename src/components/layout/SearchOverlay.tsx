"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Clock, CornerDownLeft, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { featuredDestinations } from "@/data";
import { useI18n } from "@/i18n";
import { useFocusTrap, useLockScroll } from "@/lib/hooks";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import { search, type SearchGroup } from "@/lib/search";
import { cn } from "@/lib/utils";
import { useStore } from "@/store";
import { closeSearch, openSearch, useUI } from "@/store/ui";
import { useIsClient } from "../ui/Modal";
import { Picture } from "../ui/Picture";

/** Mounted once in the root layout. Opens with the header button or Ctrl/Cmd + K. */
export function SearchOverlay() {
  const open = useUI((s) => s.searchOpen);
  const isClient = useIsClient();
  const pathname = usePathname();

  useEffect(() => {
    const onKey = (event: KeyboardEvent | globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (useUI.getState().searchOpen) closeSearch();
        else openSearch();
      }
    };
    window.addEventListener("keydown", onKey as EventListener);
    return () => window.removeEventListener("keydown", onKey as EventListener);
  }, []);

  // Close when navigation completes.
  useEffect(() => {
    closeSearch();
  }, [pathname]);

  if (!isClient) return null;
  return createPortal(<AnimatePresence>{open && <SearchPanel />}</AnimatePresence>, document.body);
}

function SearchPanel() {
  const { c, tx } = useI18n();
  const router = useRouter();
  const listId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const recent = useStore((s) => s.recentSearches);
  const addRecent = useStore((s) => s.addRecentSearch);
  const clearRecent = useStore((s) => s.clearRecentSearches);

  useLockScroll(true);
  useFocusTrap(panelRef, true);

  const results = useMemo(() => search(query), [query]);
  const hasQuery = query.trim().length > 0;
  const popular = useMemo(() => featuredDestinations().slice(0, 6), []);

  const groupLabel: Record<SearchGroup, string> = {
    destinations: c.search.groupDestinations,
    stays: c.search.groupStays,
    experiences: c.search.groupExperiences,
    collections: c.search.groupCollections,
    stories: c.search.groupStories,
  };

  const quickLinks = [
    { href: "/explore", label: c.nav.explore },
    { href: "/plan", label: c.nav.plan },
    { href: "/collections", label: c.nav.collections },
    { href: "/my-journeys", label: c.nav.myJourneys },
  ];

  const commit = (href: string) => {
    addRecent(query);
    closeSearch();
    router.push(href);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeSearch();
      return;
    }
    if (!results.flat.length) return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      const next = (active + step + results.flat.length) % results.flat.length;
      setActive(next);
      document.getElementById(`${listId}-${next}`)?.scrollIntoView({ block: "nearest" });
    } else if (event.key === "Enter" && document.activeElement === inputRef.current) {
      event.preventDefault();
      const item = results.flat[active];
      if (item) commit(item.href);
    }
  };

  const indexOf = new Map(results.flat.map((item, i) => [item.id, i]));

  return (
    <motion.div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={c.search.title}
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-[85] flex flex-col bg-bg text-fg"
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: DURATION.fast + 0.1, ease: EASE_EXPO } }}
      transition={{ duration: DURATION.base, ease: EASE_EXPO }}
    >
      <div className="container-x flex items-center justify-between pt-5">
        <p className="eyebrow text-muted">{c.search.title}</p>
        <button
          type="button"
          onClick={closeSearch}
          aria-label={c.actions.close}
          className="group flex h-11 items-center gap-3 text-fg"
        >
          <kbd className="meta hidden border border-line-strong px-1.5 py-0.5 text-muted sm:inline">ESC</kbd>
          <span className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors group-hover:bg-fg group-hover:text-bg">
            <X className="size-5" strokeWidth={1.5} />
          </span>
        </button>
      </div>

      <motion.div
        className="container-x mt-6 sm:mt-10"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION.base, delay: 0.15, ease: EASE_EXPO }}
      >
        <label className="flex items-center gap-4 border-b border-line-strong pb-4 focus-within:border-fg">
          <span className="sr-only">{c.search.title}</span>
          <Search aria-hidden className="size-6 shrink-0 text-muted sm:size-8" strokeWidth={1.25} />
          <input
            ref={inputRef}
            data-autofocus
            type="text"
            role="combobox"
            aria-expanded={hasQuery && results.total > 0}
            aria-controls={listId}
            aria-activedescendant={hasQuery && results.total > 0 ? `${listId}-${active}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            placeholder={c.search.placeholder}
            className="display w-full min-w-0 bg-transparent py-1 text-[clamp(1.5rem,4.2vw,3.5rem)] !leading-[1.3] outline-none placeholder:text-muted/60"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="label-caps shrink-0 text-muted hover:text-fg"
            >
              {c.actions.clear}
            </button>
          )}
        </label>
        <p className="sr-only" role="status" aria-live="polite">
          {hasQuery ? c.search.resultsAnnounce(results.total) : ""}
        </p>
      </motion.div>

      <div className="container-x no-scrollbar mt-6 min-h-0 flex-1 overflow-y-auto pb-10 sm:mt-8">
        {!hasQuery && (
          <motion.div
            className="grid gap-10 lg:grid-cols-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: DURATION.base, delay: 0.25 }}
          >
            <div className="space-y-10 lg:col-span-4">
              {recent.length > 0 && (
                <section aria-labelledby={`${listId}-recent`}>
                  <div className="mb-4 flex items-center justify-between">
                    <h2 id={`${listId}-recent`} className="eyebrow text-muted">
                      {c.search.recent}
                    </h2>
                    <button type="button" onClick={clearRecent} className="meta text-muted underline-offset-4 hover:text-fg hover:underline">
                      {c.search.clearRecent}
                    </button>
                  </div>
                  <ul className="space-y-1">
                    {recent.map((term) => (
                      <li key={term}>
                        <button
                          type="button"
                          onClick={() => {
                            setQuery(term);
                            setActive(0);
                            inputRef.current?.focus();
                          }}
                          className="flex w-full items-center gap-3 py-2 text-start text-lg hover:text-accent-text"
                        >
                          <Clock aria-hidden className="size-4 text-muted" strokeWidth={1.5} />
                          {term}
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              <section aria-labelledby={`${listId}-quick`}>
                <h2 id={`${listId}-quick`} className="eyebrow mb-4 text-muted">
                  {c.search.quickLinks}
                </h2>
                <ul className="space-y-1">
                  {quickLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} onClick={closeSearch} className="group flex items-center justify-between border-b border-line py-3 text-lg hover:text-accent-text">
                        {link.label}
                        <ArrowRight aria-hidden className="flip-rtl size-4 text-muted transition-transform duration-500 ease-expo group-hover:translate-x-1" strokeWidth={1.5} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
            <section className="lg:col-span-8" aria-labelledby={`${listId}-popular`}>
              <h2 id={`${listId}-popular`} className="eyebrow mb-4 text-muted">
                {c.search.popular}
              </h2>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {popular.map((d) => (
                  <li key={d.slug}>
                    <Link href={`/destinations/${d.slug}`} onClick={closeSearch} className="group relative block aspect-[4/3] overflow-hidden">
                      <Picture image={d.cover} decorative sizes="(min-width: 1024px) 22vw, 45vw" className="absolute inset-0" imgClassName="transition-transform duration-[1.2s] ease-expo group-hover:scale-105" />
                      <span className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
                      <span className="display absolute inset-x-3 bottom-3 text-xl text-ivory sm:text-2xl">{tx(d.name)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </motion.div>
        )}

        {hasQuery && results.total === 0 && (
          <div className="py-16 text-center">
            <p className="display text-d4">{c.search.empty(query.trim())}</p>
            <p className="mt-3 text-muted">{c.search.emptyHint}</p>
          </div>
        )}

        {hasQuery && results.total > 0 && (
          <div id={listId} role="listbox" aria-label={c.labels.results} className="grid gap-x-10 gap-y-8 lg:grid-cols-2">
            {results.groups.map(({ group, items }) => (
              <div key={group} role="group" aria-labelledby={`${listId}-g-${group}`}>
                <p id={`${listId}-g-${group}`} className="eyebrow mb-2 flex items-center justify-between border-b border-line pb-2 text-muted">
                  {groupLabel[group]}
                  <span>{items.length}</span>
                </p>
                <ul role="presentation">
                  {items.map((item) => {
                    const i = indexOf.get(item.id) ?? 0;
                    const selected = i === active;
                    return (
                      <li key={item.id} role="presentation">
                        <Link
                          id={`${listId}-${i}`}
                          role="option"
                          aria-selected={selected}
                          href={item.href}
                          onClick={() => addRecent(query)}
                          onMouseMove={() => setActive(i)}
                          className={cn("flex items-center gap-4 px-2 py-2.5 transition-colors", selected && "bg-surface")}
                        >
                          <Picture image={item.image} decorative sizes="64px" className="size-14 shrink-0" />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-display text-xl">{tx(item.title)}</span>
                            <span className="meta block truncate text-muted">{tx(item.subtitle)}</span>
                          </span>
                          <CornerDownLeft aria-hidden className={cn("flip-rtl size-4 shrink-0 text-muted transition-opacity", selected ? "opacity-100" : "opacity-0")} strokeWidth={1.5} />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="hidden border-t border-line py-3 sm:block">
        <p className="container-x meta flex items-center gap-6 text-muted">
          <span>
            <kbd className="border border-line-strong px-1.5 py-0.5">↑</kbd> <kbd className="border border-line-strong px-1.5 py-0.5">↓</kbd> {c.search.navigate}
          </span>
          <span>
            <kbd className="border border-line-strong px-1.5 py-0.5">↵</kbd> {c.search.select}
          </span>
          <span>
            <kbd className="border border-line-strong px-1.5 py-0.5">ESC</kbd> {c.search.dismiss}
          </span>
        </p>
      </div>
    </motion.div>
  );
}
