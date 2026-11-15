import { pageMetadata } from "@/i18n/server";
import { PlanView } from "./PlanView";

export const generateMetadata = () =>
  pageMetadata({
    title: { en: "Build your journey", ar: "ابنِ رحلتك" },
    description: {
      en: "Plan a journey in seven considered steps: destinations, dates, travellers, style and budget, then a day-by-day itinerary. A portfolio demo with illustrative prices.",
      ar: "خطّط لرحلتك في سبع خطوات متأنّية: الوجهات والتواريخ والمسافرون والأسلوب والميزانية، ثم برنامج يومي مفصّل. عرض تجريبي بأسعار توضيحية.",
    },
    path: "/plan",
  });

export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { destination } = await searchParams;
  const slug = Array.isArray(destination) ? destination[0] : destination;
  return <PlanView initialDestination={slug} />;
}
