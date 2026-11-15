import { pageMetadata } from "@/i18n/server";
import { StaysView } from "./StaysView";

export const generateMetadata = () =>
  pageMetadata({
    title: { en: "Stays", ar: "الإقامات" },
    description: {
      en: "Boutique hotels, private villas, design hotels, eco retreats, mountain lodges and beach resorts — an editorial selection of fictional stays with demo prices.",
      ar: "فنادق بوتيكية وفلل خاصة وفنادق تصميم ومنتجعات بيئية وأنزال جبلية ومنتجعات شاطئية — مختارات تحريرية من إقامات خيالية بأسعار تجريبية.",
    },
    path: "/stays",
  });

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export default async function Page({ searchParams }: { searchParams: Promise<{ destination?: string | string[]; type?: string | string[] }> }) {
  const params = await searchParams;
  return <StaysView initialDestination={first(params.destination)} initialType={first(params.type)} />;
}
