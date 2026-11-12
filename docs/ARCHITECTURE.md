# AURELIA® — frontend architecture & build conventions

AURELIA is an immersive, editorial travel platform built as a portfolio piece: Next.js 16 (App
Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · Motion (`motion/react`) · GSAP +
ScrollTrigger · d3-geo canvas globe · MapLibre GL · Zustand · React Hook Form + Zod · Lucide.

It is a **demo**: there is no backend, no real booking, no payment. All data is local and typed.

Read before writing any page: this file, `src/lib/types.ts`, `src/data/index.ts`,
`src/store/index.ts`, `src/i18n/messages/common.ts`, `src/app/globals.css`, and skim
`src/components/ui/*`, `src/components/cards.tsx`.

## 1. Directory map

```
src/app/                    routes (server `page.tsx` → client `*View.tsx`)
src/components/ui/          primitives: Button, Picture, Reveal, Modal, Lightbox, Calendar, controls, Hero
src/components/layout/      Header, Footer, SearchOverlay, Chrome (progress, toasts), NotFoundView
src/components/cards.tsx    DestinationCard/Poster, StayCard, ExperienceCard, CollectionCard, ArticleCard
src/components/globe/       interactive canvas globe (`import { Globe } from "@/components/globe"`)
src/components/map/         street map (`import { LocalMap } from "@/components/map/LocalMap"`)
src/components/<area>/      components owned by one route area (home, explore, planner, …)
src/data/                   the dataset + accessors (single source of truth, read-only)
src/store/                  Zustand store (journeys, favourites, bookings, draft, currency) + ui store
src/i18n/                   provider, `useI18n`, `useMessages`, `messages/common.ts`, `messages/<area>.ts`
src/lib/                    types, pricing, dates, motion constants, hooks, search, utils
```

## 2. Page pattern

Every route is a thin **server** `page.tsx` that exports metadata and renders a **client** view:

```tsx
// src/app/stays/page.tsx
import { pageMetadata } from "@/i18n/server";
import { StaysView } from "./StaysView";
export const generateMetadata = () => pageMetadata({ title: { en: "Stays", ar: "الإقامات" }, description: { en: "…", ar: "…" }, path: "/stays" });
export default function Page() { return <StaysView />; }
```

Dynamic routes (Next 16: `params` is a Promise):

```tsx
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getStay(slug)) notFound();
  return <StayView slug={slug} />;      // pass the slug, not the record
}
export async function generateMetadata({ params }) { const { slug } = await params; … pageMetadata({ …, image: stay.images[0].src }) }
```

- Pass slugs/ids to client views and look the record up there with the accessors in `@/data`.
- Do **not** add `generateStaticParams` (the layout reads cookies, so routes render dynamically).
- Add JSON-LD where it fits with `<JsonLd data={…} />` from `@/components/ui/Hero`
  (TouristDestination, LodgingBusiness, Article, …) — render it from the client view.
- `/itinerary/[id]`, `/checkout`, `/bookings`, `/my-journeys` depend on local state: render a
  skeleton until `useHydrated()` (from `@/store/ui`) is true, then the real UI; if the id does not
  exist after hydration, render `<NotFoundView />` from `@/components/layout/NotFoundView`.
- Top padding: the header is fixed (`--header-h`). A page either starts with a `data-hero`
  section (full-bleed dark imagery; header turns transparent with ivory type over it) or uses
  `PageIntro` / `pt-[calc(var(--header-h)+…)]`.

## 3. Internationalisation (English + Arabic, both first-class)

```tsx
const { c, tx, money, date, dateRange, num, locale, rtl } = useI18n();   // "@/i18n"
c.actions.planJourney            // shared vocabulary + every enum label (c.stayType[stay.type], c.count.nights(3) …)
tx(destination.name)             // pick the language from a data string { en, ar }
money(usd)                       // USD → visitor's currency, locale-formatted
date(iso, "medium"), dateRange(a, b), num(4.8)
```

Route copy lives in a typed bundle you own — `src/i18n/messages/<area>.ts`:

```ts
import type { Bundle } from "@/i18n";          // or "../config" inside src/i18n
const en = { title: "Stays", found: (n: number) => `${n} stays` };
const ar: typeof en = { title: "الإقامات", found: (n) => arPlural(n, {...}) };
export const staysMessages: Bundle<typeof en> = { en, ar };
// in a component: const m = useMessages(staysMessages);
```

Rules:
- **No hard-coded user-facing strings in components.** Everything is in a bundle, in both
  languages. Arabic must be natural, idiomatic MSA written for Arabic readers — not word-for-word.
  Use `arPlural` for counts. Western digits. Arabic punctuation.
- **RTL by construction:** only logical utilities — `ms-/me-/ps-/pe-`, `start-/end-`,
  `text-start/text-end`, `border-s/border-e`, `rounded-s/…`. Never `ml-/mr-/pl-/pr-/left-/right-/text-left/text-right`
  (exception: elements positioned by JS in physical pixels). Directional icons (arrows, chevrons)
  get the `flip-rtl` class. Horizontal motion (`x`) must be mirrored: multiply by `rtl ? -1 : 1`.
- Letter-spacing is disabled automatically in Arabic. Uppercase has no effect in Arabic — fine.
- Latin-only technical strings (coordinates, booking refs, emails) get `dir="ltr"`; add
  `data-latin="mono"` to keep the mono face.
- Headlines must use the `display` utility (it carries the Arabic line-height fix). Do not put
  `leading-none`/`leading-[0.9]` on Arabic-capable headings.
- User-typed text (journey names, notes) is shown as typed, with `dir="auto"`.

## 4. Design system

Tokens are in `globals.css`. Use semantic colours for UI and raw palette for art-directed moments.

| Semantic (theme-aware) | Use |
|---|---|
| `bg-bg`, `bg-elevated`, `bg-surface`, `bg-surface-2` | page, raised panels, tinted blocks |
| `text-fg`, `text-muted` | body, secondary |
| `border-line`, `border-line-strong` | hairlines, field borders |
| `bg-primary text-on-primary` | primary actions |
| `text-accent-text`, `bg-accent`, `text-gold-text`, `text-sky-text` | accents that pass contrast on both themes |

Raw palette (never changes): `ink forest forest-2 ivory sand stone coral gold sky` — e.g. a
`bg-forest text-ivory` band, `text-ivory` on photography, `bg-coral` markers. On imagery or
forest/ink bands always use raw `ivory/…` text, not `text-fg`.

Both themes are designed: light = warm ivory paper with forest ink; dark = deep forest night with
ivory type. Check every section in both. Use the `dark:` variant only when a semantic token does
not cover the case.

Type utilities: `display` (serif headline) with a fluid size `text-d1 | text-d2 | text-d3 | text-d4`;
`eyebrow` (mono small caps label); `meta` (mono metadata: coords, dates, counts); `text-lead`;
`label-caps` (button/tab label). Layout: `container-x` (max width + gutters), `section-y`
(vertical rhythm). Helpers: `link-line`, `flip-rtl`, `no-scrollbar`, `field` (inputs), `img-grade`.
Easings: `ease-expo`, `ease-cine`, `ease-soft`.

Art direction — this is the point of the project:
- Editorial, asymmetric, generous. 12-column grids with deliberate offsets (`md:col-start-2`,
  `md:mt-24`), mixed aspect ratios, oversized serif type against small mono metadata, numbered
  items (`N° 03`), hairlines, coordinates. Square corners (pills only for chips/icon buttons).
- No generic card grids of identical boxes, no drop-shadow cards, no gradient blobs, no emoji,
  no stock "feature icons" rows. Photography carries the page; type frames it.
- Every section should feel composed on desktop **and re-composed** on mobile (not merely
  stacked): different crops/aspects, horizontal snap rails where a grid would be tedious, sticky
  summaries becoming bottom bars, etc. No horizontal overflow at 360px.
- Imagery only through `<Picture image sizes className />` (wrapper must have a size; always pass
  `sizes`; `priority` only for the one above-the-fold image).

## 5. Motion

- Constants in `@/lib/motion` (`EASE_EXPO`, `EASE_CINE`, `DURATION`, `VIEWPORT`).
- Primitives in `@/components/ui/Reveal`: `Reveal`, `SplitText` (masked line/word rise),
  `MaskReveal` (image unveil), `Parallax`, `Stagger`/`StaggerItem`. `CoverHero` / `PageIntro`
  in `@/components/ui/Hero`.
- Use Motion for component/state transitions (`AnimatePresence`, `layout`, `layoutId`), GSAP +
  ScrollTrigger only for scroll-choreographed set pieces (pinning, scrubbed horizontal sections).
  With GSAP use `useGSAP` from `@gsap/react` with a scope ref, register plugins once in the
  file, and wrap everything in `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`
  so reduced-motion users get the static layout. Pinned/horizontal set pieces are desktop-only
  (`(min-width: 1024px)`); mobile gets a native snap rail.
- Purposeful, not constant. One hero moment per screen; stagger lists; never animate layout
  properties in loops; never block scrolling or navigation; content must be visible without JS
  animation completing (no permanent `opacity:0` if an observer fails). `MotionConfig
  reducedMotion="user"` is global.

## 6. State (Zustand, persisted to localStorage)

```ts
import { useStore, selectJourney, selectIsFavorite } from "@/store";
import { useHydrated, toast, openSearch } from "@/store/ui";
const journeys = useStore((s) => s.journeys);               // select narrowly
const addDay = useStore((s) => s.addDay);
```

- Never select a freshly built object/array from the store (`useStore(s => s.journeys.filter(…))`
  causes infinite loops) — select the raw slice and derive with `useMemo`.
- The server and first client render use seed state; saved state arrives after hydration. Gate
  anything that would otherwise flash wrong (counts, lists, journey pages) on `useHydrated()`.
- All mutations go through store actions (see the `Actions` interface). Costs are **derived**,
  never stored: `journeyTotals(journey)`, `dayCost`, `plannerEstimate`, `stayEstimate`,
  `experienceEstimate` in `@/lib/pricing`. All money is USD in data; display with `money()` /
  `<Money usd unit />` and always say what the number is (per night / per person / total).
- Feedback for actions: `toast(message, { tone: "success", action: { label, href } })`.
- Planner hand-offs: `patchDraft`, `toggleDraftDestination`, `queueExperience`, `queueStay`, then
  link to `/plan`. Checkout hand-off: `setCheckoutIntent({...})` then `router.push("/checkout")`.

## 7. Shared components (import, don't re-implement)

| Need | Use |
|---|---|
| Buttons / links | `Button`, `ButtonLink`, `TextLink` (`@/components/ui/Button`) — variants `primary outline ghost light light-outline accent`, `arrow` |
| Image | `Picture` |
| Cards | `@/components/cards` |
| Dialog / sheet | `Modal` (`placement="center" | "sheet" | "top"`), put `data-autofocus` on the first field |
| Gallery | `Gallery` or `useLightbox` + `Lightbox` (`@/components/ui/Lightbox`) |
| Dates | `RangeCalendar`, `DateRangeField`, `demoUnavailable` (`@/components/ui/Calendar`) |
| Controls | `Stepper`, `Chip`, `Select`, `SearchInput`, `FavoriteButton`, `Money`, `DemoBadge`, `SectionHeader`, `EmptyState` (`@/components/ui/controls`) |
| Globe | `<Globe markers selectedId onSelect route autoRotate labels controls />` in a sized wrapper |
| Street map | `<LocalMap points activeId onSelect route center zoom />` in a sized wrapper |
| Hooks | `useMediaQuery`, `useIsDesktop`, `useFinePointer`, `useEscape`, `useOutside`, `useLockScroll`, `useFocusTrap` (`@/lib/hooks`) |

If a primitive is missing something you need, extend it in a backwards-compatible way (new
optional prop) rather than forking it — other pages depend on the current behaviour.

## 8. Accessibility

Semantic landmarks and one `h1` per page; real `<button>`/`<a>`; visible focus (global ring —
don't remove it); labels for every input; `aria-pressed` on toggles, `aria-current` on active
nav/tab, `aria-live` for results counts and async status; dialogs through `Modal`; 44px touch
targets; text over photos needs a scrim; colour is never the only signal. Filters update a
polite live region with the result count.

## 9. Honesty rules (demo product)

Never imply live availability, real inventory, real prices, live FX, or real confirmation. Label
prices as demo estimates (`DemoBadge`, `c.labels.demoPrices`). Never collect card numbers or any
payment credential. Booking references are "demo references".

## 10. Lint / type traps (React 19 + React Compiler rules are on)

- No `setState` synchronously inside `useEffect` bodies (rule `react-hooks/set-state-in-effect`).
  Derive during render, use `useSyncExternalStore`, lazy `useState` initialisers, event handlers,
  or key-based resets instead. Subscriptions/callbacks inside effects may set state.
- Don't read or write `ref.current` during render. Don't create components inside components.
  Don't mutate values after they are used in render.
- No `any`; no unused variables/imports; `next/image` only via `Picture` (or `Image` with alt).
- Don't call `Date.now()`/`Math.random()`/`new Date()` during render (purity rule + hydration);
  use them in handlers/effects, or `todayISO()` inside a lazy `useState` initialiser.
- Internal navigation uses `next/link`; `<a>` only for external links (`target="_blank" rel="noopener noreferrer"`).

## 11. Working agreement for parallel builders

- Own only the files listed in your brief. Do not edit shared files (`globals.css`, `types.ts`,
  `common.ts`, store, ui primitives, layout) except small backwards-compatible additions that your
  brief allows; never rename or remove an export. Report any shared-file change in your summary.
- Do not run `next build`, `next dev`, `npm install`, or git commands. Verify with:
  - `npx tsc --noEmit --incremental false -p tsconfig.json 2>&1 | Select-String "<your paths>"`
  - `npx eslint <your files/folders>`
  Fix every error and warning in your own files.
- Report: files created, anything left incomplete or uncertain, shared-file edits.
