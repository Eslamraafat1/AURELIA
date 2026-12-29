# AURELIA® — The Art of Going Beyond

**Live demo → [aurelia-gamma-nine.vercel.app](https://aurelia-gamma-nine.vercel.app)**

An immersive travel and experience platform: part luxury travel magazine, part trip-planning
product. Discover destinations on an interactive globe, build a journey in seven steps, and edit it
day by day with a live budget — in English and Arabic, light and dark.

> **Portfolio demonstration.** AURELIA is not a real travel company. There are no real bookings,
> payments, availability or live exchange rates; all listings and prices are illustrative.

[![AURELIA home page](docs/screenshots/home-hero.jpg)](https://aurelia-gamma-nine.vercel.app)

## Screenshots

| | |
|---|---|
| **Explore** — interactive globe with destination preview | **Destination** — each place has its own layout |
| [![Explore](docs/screenshots/explore.jpg)](https://aurelia-gamma-nine.vercel.app/explore) | [![Kyoto](docs/screenshots/destination-kyoto.jpg)](https://aurelia-gamma-nine.vercel.app/destinations/kyoto) |
| **Journey planner** — seven steps, saved on the device | **Itinerary** — day-by-day editing, route and budget |
| [![Planner](docs/screenshots/plan.jpg)](https://aurelia-gamma-nine.vercel.app/plan) | [![Itinerary](docs/screenshots/itinerary.jpg)](https://aurelia-gamma-nine.vercel.app/itinerary/jr_amalfi_santorini) |
| **Arabic, dark theme** — full RTL | **Featured destinations** |
| [![Arabic dark](docs/screenshots/home-dark-ar.jpg)](https://aurelia-gamma-nine.vercel.app) | [![Gallery](docs/screenshots/home-gallery.jpg)](https://aurelia-gamma-nine.vercel.app) |
| **Stays** | **Stay detail** — rooms, demo calendar, price breakdown |
| [![Stays](docs/screenshots/stays.jpg)](https://aurelia-gamma-nine.vercel.app/stays) | [![Stay](docs/screenshots/stay.jpg)](https://aurelia-gamma-nine.vercel.app/stays/villa-celeste) |
| **Experience** | **Journal article** |
| [![Experience](docs/screenshots/experience.jpg)](https://aurelia-gamma-nine.vercel.app/experiences/kyoto-tea-ceremony) | [![Journal](docs/screenshots/journal.jpg)](https://aurelia-gamma-nine.vercel.app/journal/siwa-the-oasis-at-the-edge) |
| **Collections** | **Search** — `Ctrl/⌘ + K` |
| [![Collections](docs/screenshots/collections.jpg)](https://aurelia-gamma-nine.vercel.app/collections) | [![Search](docs/screenshots/search.jpg)](https://aurelia-gamma-nine.vercel.app) |

<p>
  <img src="docs/screenshots/mobile-home.jpg" alt="Home on mobile" width="32%" />
  <img src="docs/screenshots/mobile-ar-plan.jpg" alt="Planner on mobile, in Arabic" width="32%" />
  <img src="docs/screenshots/mobile-itinerary.jpg" alt="Itinerary on mobile, dark theme" width="32%" />
</p>

## What it does

- **Explore** (`/explore`) — a real-time globe you can rotate and zoom, with markers for 21
  destinations and filters for continent, climate, travel style, budget, adventure level and
  interests.
- **Destinations** (`/destinations`, `/destinations/[slug]`) — editorial index with search, filters
  and sort; detail pages with four distinct layouts (coastal, cultural, wild, desert), a climate
  chart, a street map of real points of interest, a lightbox gallery and suggested itineraries.
- **Journey planner** (`/plan`) — destinations, dates, travellers, style, budget, review, save.
  Progress survives a reload.
- **Itinerary** (`/itinerary/[id]`) — add, remove and reorder days and activities, change
  accommodation, write notes, tick things off; the route on the globe and the budget update as
  you edit.
- **Stays and experiences** — filterable listings and detail pages; "Add to journey" puts an
  experience into a saved journey or starts a new one.
- **Demo checkout** (`/checkout`, `/bookings`) — a simulated booking flow that produces a demo
  reference. It never asks for payment details.
- **Collections and journal** — nine curated collections and eight original long-form articles.
- **My journeys** (`/my-journeys`) — saved, draft and completed journeys, favourites, and a
  "Reset demo data" action.
- **Search** — `Ctrl/⌘ + K` searches destinations, stays, experiences, collections and articles in
  both languages.

Everything a visitor creates is stored in `localStorage` on their own device. There is no backend.

## Stack

| | |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript (strict) |
| Styling | Tailwind CSS v4 with a custom token system, light and dark themes |
| Motion | Motion (`motion/react`), GSAP + ScrollTrigger |
| Globe | Custom 2D-canvas orthographic globe on d3-geo, land data bundled locally |
| Maps | MapLibre GL with OpenFreeMap tiles, plus a schematic fallback if tiles fail |
| State | Zustand, persisted to `localStorage` |
| Forms | React Hook Form + Zod |
| Icons | Lucide |

Languages: English and Arabic (full RTL). Currencies: USD, EUR, GBP, EGP, converted with a fixed
set of illustrative rates.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

Node 20 or newer.

## Project layout

```
src/app/            routes — a server page.tsx (metadata) renders a client *View.tsx
src/components/     ui primitives, layout, cards, globe, map, and one folder per route area
src/data/           the typed demo dataset and its read-only accessors
src/store/          Zustand store: journeys, favourites, bookings, planner draft, currency
src/i18n/           provider, hooks and one message bundle per area (English + Arabic)
src/lib/            types, pricing, dates, search, motion constants, hooks
public/images/      photography
docs/               architecture notes, content brief, screenshots
```

[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) describes the conventions in detail.

## Photography

Every photograph is freely licensed work from Wikimedia Commons, resized and converted to WebP.
Authors, licences and source links are listed on the [credits page](https://aurelia-gamma-nine.vercel.app/credits)
and in [`src/data/credits.json`](src/data/credits.json). The photographs show real places; the
properties, hosts and authors described alongside them are fictional.

## Known limitations

- Street maps load tiles from OpenFreeMap; offline, they fall back to a labelled schematic.
- Itinerary activities are reordered with move up / move down buttons, not drag and drop.
- Removing a day or an activity has no undo.
- Seeded demo journeys (names and notes) are in English only.
- Coordinates for points of interest are approximate.

---

Built by [Eslam Raafat](https://new-portfolio-ashy-xi.vercel.app), freelance frontend developer in Egypt.
