import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDestination, getStay } from "@/data";
import { pageMetadata } from "@/i18n/server";
import { StayView } from "./StayView";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const stay = getStay(slug);
  if (!stay) return {};
  const destination = getDestination(stay.destinationSlug);
  return pageMetadata({
    title: destination ? { en: `${stay.name.en}, ${destination.name.en}`, ar: `${stay.name.ar}، ${destination.name.ar}` } : stay.name,
    description: stay.tagline,
    path: `/stays/${stay.slug}`,
    image: stay.images[0]?.src ?? destination?.cover.src,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getStay(slug)) notFound();
  return <StayView slug={slug} />;
}
