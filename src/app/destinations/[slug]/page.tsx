import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCountry, getDestination } from "@/data";
import { pageMetadata } from "@/i18n/server";
import { DestinationView } from "./DestinationView";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) return {};
  const country = getCountry(destination.countryCode).name;
  return pageMetadata({
    title: { en: `${destination.name.en}, ${country.en}`, ar: `${destination.name.ar}، ${country.ar}` },
    description: destination.summary,
    path: `/destinations/${destination.slug}`,
    image: destination.cover.src,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getDestination(slug)) notFound();
  return <DestinationView slug={slug} />;
}
