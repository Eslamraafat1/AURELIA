import { featuredArticle } from "@/data";
import { journalMessages } from "@/i18n/messages/journal";
import { pageMetadata } from "@/i18n/server";
import type { ArticleCategory } from "@/lib/types";
import { JournalView } from "./JournalView";

const CATEGORIES: ArticleCategory[] = ["travel-stories", "guides", "architecture", "culture", "food", "photography", "inspiration"];

export const generateMetadata = () =>
  pageMetadata({
    title: { en: journalMessages.en.meta.title, ar: journalMessages.ar.meta.title },
    description: { en: journalMessages.en.meta.description, ar: journalMessages.ar.meta.description },
    path: "/journal",
    image: featuredArticle()?.cover.src,
  });

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = await searchParams;
  const raw = Array.isArray(params.category) ? params.category[0] : params.category;
  return <JournalView initialCategory={CATEGORIES.includes(raw as ArticleCategory) ? (raw as ArticleCategory) : null} />;
}
