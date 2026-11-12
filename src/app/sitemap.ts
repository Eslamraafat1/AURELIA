import type { MetadataRoute } from "next";
import { articles, collections, destinations, experiences, stays } from "@/data";
import { SITE_URL } from "@/i18n/server";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/explore", "/destinations", "/collections", "/stays", "/experiences", "/plan", "/journal", "/my-journeys", "/bookings", "/credits"];
  const entry = (path: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority,
    ...(lastModified ? { lastModified } : {}),
  });
  return [
    ...staticRoutes.map((path) => entry(path, path === "" ? 1 : 0.8)),
    ...destinations.map((d) => entry(`/destinations/${d.slug}`, 0.7)),
    ...collections.map((c) => entry(`/collections/${c.slug}`, 0.6)),
    ...stays.map((s) => entry(`/stays/${s.slug}`, 0.6)),
    ...experiences.map((e) => entry(`/experiences/${e.slug}`, 0.6)),
    ...articles.map((a) => entry(`/journal/${a.slug}`, 0.5, a.date)),
  ];
}
