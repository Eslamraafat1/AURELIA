import { pageMetadata } from "@/i18n/server";
import { ExploreView } from "./ExploreView";

export const generateMetadata = () =>
  pageMetadata({
    title: { en: "Explore the atlas", ar: "استكشف الأطلس" },
    description: {
      en: "Turn an interactive globe of twenty-one AURELIA destinations, filter by climate, travel style, budget and interest, and open any place for a closer look.",
      ar: "أدِر كرة أرضية تفاعلية تضم إحدى وعشرين وجهة من AURELIA، وصفِّها بحسب المناخ وأسلوب السفر والميزانية والاهتمامات، ثم افتح أي مكان لتتعرّف إليه عن قرب.",
    },
    path: "/explore",
  });

export default async function Page({ searchParams }: { searchParams: Promise<{ destination?: string | string[] }> }) {
  const { destination } = await searchParams;
  const slug = Array.isArray(destination) ? destination[0] : destination;
  return <ExploreView initialSlug={slug} />;
}
