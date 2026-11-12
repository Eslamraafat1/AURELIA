/** Local, instant search across the whole demo dataset — no network involved. */
import { articles, collections, destinations, experiences, getCountry, getDestination, stays } from "@/data";
import { common } from "@/i18n/messages/common";
import type { ImageAsset, L, Locale } from "./types";
import { normalize } from "./utils";

export type SearchGroup = "destinations" | "stays" | "experiences" | "collections" | "stories";

export interface SearchItem {
  id: string;
  group: SearchGroup;
  href: string;
  title: L;
  subtitle: L;
  image: ImageAsset;
  /** Normalised haystacks. */
  titleKey: string;
  textKey: string;
}

export const GROUP_ORDER: SearchGroup[] = ["destinations", "stays", "experiences", "collections", "stories"];

const both = (fn: (locale: Locale) => string): string => normalize(`${fn("en")} ${fn("ar")}`);
const join = (a: L, b: L, sep = " · "): L => ({ en: `${a.en}${sep}${b.en}`, ar: `${a.ar}${sep}${b.ar}` });

let cache: SearchItem[] | null = null;

export function searchIndex(): SearchItem[] {
  if (cache) return cache;
  const items: SearchItem[] = [];

  for (const d of destinations) {
    const country = getCountry(d.countryCode);
    items.push({
      id: `destination:${d.slug}`,
      group: "destinations",
      href: `/destinations/${d.slug}`,
      title: d.name,
      subtitle: join(country.name, d.region),
      image: d.cover,
      titleKey: both((l) => d.name[l]),
      textKey: both((l) =>
        [
          country.name[l],
          d.region[l],
          d.tagline[l],
          common[l].continent[d.continent],
          common[l].climate[d.climate],
          common[l].group[d.group],
          ...d.interests.map((i) => common[l].interest[i]),
          ...d.styles.map((s) => common[l].style[s]),
          ...d.feelings.map((f) => common[l].feeling[f]),
        ].join(" "),
      ),
    });
  }

  for (const s of stays) {
    const d = getDestination(s.destinationSlug);
    const type: L = { en: common.en.stayType[s.type], ar: common.ar.stayType[s.type] };
    items.push({
      id: `stay:${s.slug}`,
      group: "stays",
      href: `/stays/${s.slug}`,
      title: s.name,
      subtitle: d ? join(type, d.name) : type,
      image: s.images[0],
      titleKey: both((l) => s.name[l]),
      textKey: both((l) => [type[l], d?.name[l] ?? "", s.tagline[l], s.locationLabel[l], ...s.amenities.map((a) => common[l].amenity[a])].join(" ")),
    });
  }

  for (const e of experiences) {
    const d = getDestination(e.destinationSlug);
    const category: L = { en: common.en.experienceCategory[e.category], ar: common.ar.experienceCategory[e.category] };
    items.push({
      id: `experience:${e.slug}`,
      group: "experiences",
      href: `/experiences/${e.slug}`,
      title: e.title,
      subtitle: d ? join(category, d.name) : category,
      image: e.images[0],
      titleKey: both((l) => e.title[l]),
      textKey: both((l) => [category[l], d?.name[l] ?? "", e.summary[l]].join(" ")),
    });
  }

  for (const col of collections) {
    items.push({
      id: `collection:${col.slug}`,
      group: "collections",
      href: `/collections/${col.slug}`,
      title: col.title,
      subtitle: col.kicker,
      image: col.cover,
      titleKey: both((l) => col.title[l]),
      textKey: both((l) => [col.kicker[l], col.description[l], ...col.destinationSlugs.map((s) => getDestination(s)?.name[l] ?? "")].join(" ")),
    });
  }

  for (const a of articles) {
    const category: L = { en: common.en.articleCategory[a.category], ar: common.ar.articleCategory[a.category] };
    items.push({
      id: `story:${a.slug}`,
      group: "stories",
      href: `/journal/${a.slug}`,
      title: a.title,
      subtitle: join(category, a.author.name),
      image: a.cover,
      titleKey: both((l) => a.title[l]),
      textKey: both((l) => [category[l], a.subtitle[l], a.excerpt[l], a.author.name[l]].join(" ")),
    });
  }

  cache = items;
  return items;
}

export interface SearchResults {
  total: number;
  groups: { group: SearchGroup; items: SearchItem[] }[];
  /** Flat list in display order, for keyboard navigation. */
  flat: SearchItem[];
}

/** Every query token must match somewhere; title matches rank first. */
export function search(query: string, perGroup = 5): SearchResults {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (!tokens.length) return { total: 0, groups: [], flat: [] };

  const scored: { item: SearchItem; score: number }[] = [];
  for (const item of searchIndex()) {
    let score = 0;
    let matched = true;
    for (const token of tokens) {
      if (item.titleKey.startsWith(token)) score += 6;
      else if (item.titleKey.includes(` ${token}`)) score += 4;
      else if (item.titleKey.includes(token)) score += 3;
      else if (item.textKey.includes(token)) score += 1;
      else {
        matched = false;
        break;
      }
    }
    if (matched) scored.push({ item, score });
  }

  const groups = GROUP_ORDER.map((group) => ({
    group,
    items: scored
      .filter((s) => s.item.group === group)
      .sort((a, b) => b.score - a.score)
      .slice(0, perGroup)
      .map((s) => s.item),
  })).filter((g) => g.items.length > 0);

  const flat = groups.flatMap((g) => g.items);
  return { total: flat.length, groups, flat };
}
