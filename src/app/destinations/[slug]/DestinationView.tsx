"use client";

import { CoastalStory } from "@/components/destinations/CoastalStory";
import { CulturalStory } from "@/components/destinations/CulturalStory";
import { DesertStory } from "@/components/destinations/DesertStory";
import { WildStory } from "@/components/destinations/WildStory";
import { NotFoundView } from "@/components/layout/NotFoundView";
import { JsonLd } from "@/components/ui/Hero";
import { getCountry, getDestination } from "@/data";
import { useI18n } from "@/i18n";

/** Four genuinely different compositions of the same story blocks, keyed on the destination's theme. */
export function DestinationView({ slug }: { slug: string }) {
  const { tx, c } = useI18n();
  const destination = getDestination(slug);
  if (!destination) return <NotFoundView />;

  const country = getCountry(destination.countryCode);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: tx(destination.name),
    description: tx(destination.summary),
    url: `/destinations/${destination.slug}`,
    image: [destination.cover.src, ...destination.gallery.map((image) => image.src)],
    geo: { "@type": "GeoCoordinates", latitude: destination.coords.lat, longitude: destination.coords.lng },
    containedInPlace: { "@type": "Country", name: tx(country.name), identifier: country.code },
    touristType: destination.styles.map((style) => c.style[style]),
    includesAttraction: destination.highlights.map((poi) => ({
      "@type": "TouristAttraction",
      name: tx(poi.name),
      geo: { "@type": "GeoCoordinates", latitude: poi.coords.lat, longitude: poi.coords.lng },
    })),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      {destination.theme === "coastal" && <CoastalStory destination={destination} />}
      {destination.theme === "cultural" && <CulturalStory destination={destination} />}
      {destination.theme === "wild" && <WildStory destination={destination} />}
      {destination.theme === "desert" && <DesertStory destination={destination} />}
    </>
  );
}
