import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getExperience } from "@/data";
import { pageMetadata } from "@/i18n/server";
import { ExperienceView } from "./ExperienceView";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const experience = getExperience(slug);
  if (!experience) return {};
  return pageMetadata({
    title: experience.title,
    description: experience.summary,
    path: `/experiences/${slug}`,
    image: experience.images[0]?.src,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getExperience(slug)) notFound();
  return <ExperienceView slug={slug} />;
}
