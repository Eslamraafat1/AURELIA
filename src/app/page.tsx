import { HomeView } from "@/components/home/HomeView";
import { homeMessages } from "@/i18n/messages/home";
import { pageMetadata } from "@/i18n/server";

export const generateMetadata = () =>
  pageMetadata({
    title: { en: homeMessages.en.meta.title, ar: homeMessages.ar.meta.title },
    description: { en: homeMessages.en.meta.description, ar: homeMessages.ar.meta.description },
    path: "/",
    image: "/images/home/hero.webp",
  });

export default function Page() {
  return <HomeView />;
}
