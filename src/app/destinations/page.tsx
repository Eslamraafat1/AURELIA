import { pageMetadata } from "@/i18n/server";
import { DestinationsView } from "./DestinationsView";

export const generateMetadata = () =>
  pageMetadata({
    title: { en: "Destinations", ar: "الوجهات" },
    description: {
      en: "Twenty-one destinations in five chapters — the Mediterranean, the Far East, the Wild, the Desert Collection and the Hidden Collection. Search, filter and read each as a travel story.",
      ar: "إحدى وعشرون وجهة في خمسة فصول: المتوسط، والشرق الأقصى، والبراري، ومجموعة الصحراء، والمجموعة الخفيّة. ابحث وصفِّ واقرأ كل وجهة كحكاية سفر.",
    },
    path: "/destinations",
  });

type Param = string | string[] | undefined;
const first = (value: Param) => (Array.isArray(value) ? value[0] : value);

export default async function Page({ searchParams }: { searchParams: Promise<{ group?: Param; feeling?: Param; q?: Param }> }) {
  const params = await searchParams;
  return <DestinationsView initialGroup={first(params.group)} initialFeeling={first(params.feeling)} initialQuery={first(params.q)} />;
}
