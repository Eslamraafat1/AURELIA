import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticle } from "@/data";
import { getLocale, pageMetadata } from "@/i18n/server";
import { ArticleView } from "./ArticleView";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const [base, locale] = await Promise.all([
    pageMetadata({ title: article.title, description: article.excerpt, path: `/journal/${slug}`, image: article.cover.src }),
    getLocale(),
  ]);
  return {
    ...base,
    authors: [{ name: article.author.name[locale] }],
    openGraph: {
      ...base.openGraph,
      type: "article",
      publishedTime: article.date,
      authors: [article.author.name[locale]],
    } as Metadata["openGraph"],
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!getArticle(slug)) notFound();
  return <ArticleView slug={slug} />;
}
