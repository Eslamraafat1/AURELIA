"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { Collections } from "./Collections";
import { FeaturedDestinations } from "./FeaturedDestinations";
import { FeaturedExperiences } from "./FeaturedExperiences";
import { FeaturedStays } from "./FeaturedStays";
import { Feelings } from "./Feelings";
import { FinalCta } from "./FinalCta";
import { Hero } from "./Hero";
import { JournalPreview } from "./JournalPreview";
import { Philosophy } from "./Philosophy";
import { QuickSearch } from "./QuickSearch";
import { WorldDiscovery } from "./WorldDiscovery";

/** The home page: eleven composed sections, each in its own file. */
export function HomeView() {
  // Pinned and scrubbed sections measure the page; re-measure once web fonts and late layout settle.
  useEffect(() => {
    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    document.fonts?.ready.then(refresh).catch(() => undefined);
    window.addEventListener("load", refresh, { once: true });
    const timer = window.setTimeout(refresh, 1800);
    return () => {
      cancelled = true;
      window.removeEventListener("load", refresh);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <>
      <Hero />
      <QuickSearch />
      <FeaturedDestinations />
      <WorldDiscovery />
      <Feelings />
      <FeaturedStays />
      <FeaturedExperiences />
      <Collections />
      <Philosophy />
      <JournalPreview />
      <FinalCta />
    </>
  );
}
