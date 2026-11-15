import { getDestination } from "@/data";
import { experiencesMessages } from "@/i18n/messages/experiences";
import { pageMetadata } from "@/i18n/server";
import type { ExperienceCategory } from "@/lib/types";
import { ExperiencesView } from "./ExperiencesView";

const CATEGORIES: ExperienceCategory[] = ["adventure", "culture", "culinary", "nature", "wellness", "art-architecture", "local-discovery"];

export const generateMetadata = () =>
  pageMetadata({
    title: { en: experiencesMessages.en.meta.title, ar: experiencesMessages.ar.meta.title },
    description: { en: experiencesMessages.en.meta.description, ar: experiencesMessages.ar.meta.description },
    path: "/experiences",
  });

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const category = first(params.category);
  const destination = first(params.destination);
  return (
    <ExperiencesView
      initialCategory={CATEGORIES.includes(category as ExperienceCategory) ? (category as ExperienceCategory) : null}
      initialDestination={destination && getDestination(destination) ? destination : null}
    />
  );
}
