import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCollection } from "@/data";
import { pageMetadata } from "@/i18n/server";
import { CollectionView } from "./CollectionView";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};
  return pageMetadata({
    title: collection.title,
    description: collection.description,
    path: `/collections/${slug}`,
    image: collection.cover.src,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getCollection(slug)) notFound();
  return <CollectionView slug={slug} />;
}
