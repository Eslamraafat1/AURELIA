# AURELIA® — content & photography brief

AURELIA is a premium, editorial travel platform (a portfolio demo — no real bookings). This brief
governs every file in `src/data/` and every image in `public/images/`.

Types live in `src/lib/types.ts` — read it first. All data must type-check against it.

## Voice

- Brand line: **Discover more than places.** Adventurous, cinematic, refined, curious, human.
- Write like a good travel magazine: concrete, sensory, specific. Name real streets, dishes,
  light, weather, sounds. No brochure clichés ("hidden gem", "breathtaking", "nestled",
  "something for everyone", "a feast for the senses"). No lorem ipsum, no filler.
- Every string is `{ en, ar }`. **Arabic is first-class**: write natural Modern Standard Arabic as
  an Arabic travel writer would — do not translate word for word. Use Arabic punctuation (، ؛ ؟),
  keep Western digits (0–9), and use established Arabic place names (كيوتو، ساحل أمالفي، مراكش…).
- Facts about real places must be true (geography, seasons, real landmark names). Properties,
  hosts, guides and authors are fictional — never use the name of a real hotel or a real person.

## Honesty rules

- Prices are illustrative demo estimates in **USD** (numbers only; the UI converts and labels them).
  Keep them plausible for a premium product.
- `coords` must be the real-world position of a real place, to ~3 decimals, from your own reliable
  knowledge of that place. For fictional properties, use the coordinates of the real village or
  neighbourhood they are set in. Do not fabricate precision; if unsure of a POI's location, pick a
  different, better-known POI.
- Climate figures are typical monthly averages (rounded) — plausible for the real location.
- Never claim availability, awards, press quotes or real guest reviews.

## Canonical slugs (do not rename; other files import these)

### Destinations — `src/data/destinations/<slug>.ts`, `export default` a `Destination`

| # | slug | country | continent | group | theme | climate | featured |
|---|---|---|---|---|---|---|---|
| 01 | kyoto | JP | asia | far-east | cultural | temperate | yes |
| 02 | amalfi-coast | IT | europe | mediterranean | coastal | mediterranean | yes |
| 03 | cappadocia | TR | asia | desert | desert | temperate | yes |
| 04 | bali | ID | asia | far-east | coastal | tropical | yes |
| 05 | marrakech | MA | africa | desert | desert | desert | yes |
| 06 | cairo | EG | africa | desert | cultural | desert | yes |
| 07 | iceland | IS | europe | wild | wild | subarctic | yes |
| 08 | swiss-alps | CH | europe | wild | wild | alpine | yes |
| 09 | zanzibar | TZ | africa | hidden | coastal | tropical | yes |
| 10 | patagonia | AR | south-america | wild | wild | alpine | yes |
| 11 | santorini | GR | europe | mediterranean | coastal | mediterranean | no |
| 12 | mallorca | ES | europe | mediterranean | coastal | mediterranean | no |
| 13 | dubrovnik | HR | europe | mediterranean | coastal | mediterranean | no |
| 14 | alula | SA | asia | desert | desert | desert | no |
| 15 | siwa-oasis | EG | africa | desert | desert | desert | no |
| 16 | faroe-islands | FO | europe | hidden | wild | subarctic | no |
| 17 | lofoten | NO | europe | hidden | wild | subarctic | no |
| 18 | azores | PT | europe | hidden | coastal | temperate | no |
| 19 | serengeti | TZ | africa | wild | wild | tropical | no |
| 20 | nara | JP | asia | far-east | cultural | temperate | no |
| 21 | luang-prabang | LA | asia | far-east | cultural | tropical | no |

Per destination: `intro` 2–3 paragraphs; `thingsToDo` 5 entries; `highlights` 5–6 real POIs with
real coords (within day-trip range of `coords`); `suggestedItineraries` 2 (e.g. 4 and 7 days) with
one `outline` line per day; `climateData` 12 months; `gallery` = the numbered images below.
Spread `styles`, `interests`, `feelings`, `budgetTier`, `adventureLevel` honestly so filters give
varied results. `priceFrom`/`priceTo` = estimated daily cost per person (roughly 180–900 USD).

### Stays — `src/data/stays/<slug>.ts`, `export default` an `Accommodation`

| slug | destination | type |
|---|---|---|
| villa-celeste | amalfi-coast | private-villa |
| hoshi-an-ryokan | kyoto | boutique-hotel (a ryokan) |
| kaya-stone-house | cappadocia | boutique-hotel (cave house) |
| rumah-ombak | bali | eco-retreat (jungle, Ubud area) |
| tanjung-biru | bali | beach-resort |
| riad-dar-safra | marrakech | boutique-hotel (riad) |
| the-nilometer-house | cairo | design-hotel |
| black-sand-lodge | iceland | design-hotel |
| chalet-alpenglow | swiss-alps | mountain-lodge |
| mnemba-reef-house | zanzibar | beach-resort |
| estancia-viento | patagonia | mountain-lodge |
| caldera-white | santorini | design-hotel |
| finca-son-brisa | mallorca | private-villa |
| casa-stradun | dubrovnik | boutique-hotel |
| qasr-al-raml | alula | eco-retreat (desert camp) |
| tamazirt-eco-lodge | siwa-oasis | eco-retreat |
| rorbu-nord | lofoten | design-hotel (fishermen's cabins) |

Per stay: 2–3 description paragraphs, 3 `rooms` (distinct ids like `garden-room`), 6–9 amenities,
`featured: true` on about six. Room rates roughly 180–1,900 USD/night.

### Experiences — `src/data/experiences/<slug>.ts`, `export default` an `Experience`

| slug | destination | category |
|---|---|---|
| amalfi-sunset-boat | amalfi-coast | nature (private sunset boat journey) |
| amalfi-path-of-the-gods | amalfi-coast | adventure (coastal hike) |
| kyoto-tea-ceremony | kyoto | culture |
| kyoto-machiya-walk | kyoto | art-architecture (guided architectural walk) |
| cappadocia-balloon-sunrise | cappadocia | adventure |
| bali-water-temple-ritual | bali | wellness |
| marrakech-cooking-workshop | marrakech | culinary |
| marrakech-medina-artisans | marrakech | local-discovery |
| cairo-islamic-architecture-walk | cairo | art-architecture |
| giza-pyramids-at-dawn | cairo | culture |
| iceland-glacier-hike | iceland | adventure |
| swiss-alps-mountain-sunrise | swiss-alps | nature |
| zanzibar-dhow-and-spice | zanzibar | local-discovery |
| patagonia-fitz-roy-trek | patagonia | adventure |
| santorini-vineyard-tasting | santorini | culinary |
| alula-desert-stargazing | alula | nature |
| siwa-salt-lakes-and-springs | siwa-oasis | wellness |

Per experience: 2–3 description paragraphs, 4–5 `highlights`, `schedule` of 4–6 timed steps
(`time` as "HH:mm"), 4–6 `included`, a real `meetingPoint`, `featured: true` on about seven.
Prices roughly 60–650 USD per person.

### Collections — `src/data/collections.ts`, `export const collections: Collection[]`

`mediterranean-summer`, `beyond-the-ordinary`, `architecture-lovers`, `a-week-in-the-wild`,
`desert-silence`, `slow-living`, `hidden-islands`, `the-art-of-escaping`, `extraordinary-stays`.
Each references 3–5 destination slugs, 2–4 stay slugs, 2–4 experience slugs and 2–3 related
collections — only slugs from the tables above.

### Journal — `src/data/articles/<slug>.ts`, `export default` an `Article`

| slug | category | destination |
|---|---|---|
| siwa-the-oasis-at-the-edge | travel-stories | siwa-oasis (featured: true) |
| kyoto-in-the-quiet-hours | guides | kyoto |
| the-lemon-terraces-of-amalfi | travel-stories | amalfi-coast |
| houses-carved-from-rock | architecture | cappadocia |
| what-the-souk-teaches | culture | marrakech |
| a-table-in-the-spice-islands | food | zanzibar |
| chasing-blue-hour-in-iceland | photography | iceland |
| the-case-for-going-slowly | inspiration | — |

Per article: 900–1,200 English words (and a full Arabic version), `body` mixing `p`, 2–3 `h2`,
one `quote`, and the two inline `image` blocks; fictional authors with roles; dates within the
last 12 months before 2026-11-12; 2–3 `relatedSlugs`.

## Photography

Images come from Wikimedia Commons (freely licensed) via the project tool. Run from the repo root:

```
node scripts/image.mjs search "<query>" --sheet "<scratch path>.jpg"     # list + numbered contact sheet
node scripts/image.mjs get "File:<exact title>.jpg" public/images/<path>.webp --width 1920
```

- `search` prints candidates and (with `--sheet`) writes a contact sheet — **Read the sheet image**
  and choose with an art director's eye. Add `--portrait` to allow vertical images, `--limit 12`
  for more candidates. Write sheets to your scratch/temp directory, never into the repo.
- `get` downloads, converts to WebP and records the credit in `src/data/credits/` automatically.
  Never hand-edit or delete credit files, and never fetch images any other way.
- Choose: strong composition, natural light, landscape orientation, a real sense of place. Reject:
  snapshots, heavy HDR, watermarks/borders/text, crowds of tourists, dated or low-contrast scans,
  maps, logos. The picture must actually show the stated place or subject. Try several queries
  ("Quality images of …", specific landmark names, local-language names) before settling.
- Do not use the same Commons file twice anywhere. Stay inside your own folders (below).
- After `get`, base the `alt` and `caption` on what the photo really shows (use the Commons
  description and your own look at the contact sheet). Alt = plain description; caption = one
  editorial line.

| Set | Files | Width |
|---|---|---|
| Destination | `/images/destinations/<slug>/cover.webp` | 1920 |
| | `/images/destinations/<slug>/01.webp` … `03.webp` (featured destinations: … `05.webp`) | 1400 |
| Stay | `/images/stays/<slug>/01.webp` (lead) | 1920 |
| | `/images/stays/<slug>/02.webp`, `03.webp` | 1400 |
| Experience | `/images/experiences/<slug>/01.webp` (cover) | 1920 |
| | `/images/experiences/<slug>/02.webp` | 1400 |
| Collection | `/images/collections/<slug>.webp` | 1920 |
| Article | `/images/journal/<slug>/cover.webp` | 1920 |
| | `/images/journal/<slug>/01.webp`, `02.webp` (inline) | 1400 |

Stay photos are illustrative of the style of property (a real riad courtyard, a real ryokan room,
a real cave-hotel terrace…) — the listing itself is fictional, and captions must not name the real
property shown.

## Working rules

- Create only the files assigned to you. Do not edit `index.ts` files, `types.ts`, or anything
  outside `src/data/` and `public/images/`.
- Do not run `next build`, `next dev`, `npm install`, or any git command.
- When finished, type-check just your files:
  `npx tsc --noEmit --incremental false -p tsconfig.json 2>&1 | Select-String "<your folder>"`
  (errors from files other people are still writing are expected — ignore those).
- Final report (short): files written, images fetched, anything you could not source or verify.
