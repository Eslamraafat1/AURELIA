import { pageMetadata } from "@/i18n/server";
import { MyJourneysView } from "./MyJourneysView";

export const generateMetadata = async () => ({
  ...(await pageMetadata({
    title: { en: "My journeys", ar: "رحلاتي" },
    description: {
      en: "Your personal travel space: saved journeys, drafts, completed trips, favourites and demo bookings, kept on this device.",
      ar: "مساحتك الشخصية للسفر: رحلات محفوظة ومسودات ورحلات مكتملة ومفضلة وحجوزات تجريبية، كلها على هذا الجهاز.",
    },
    path: "/my-journeys",
  })),
  robots: { index: false, follow: false },
});

export default function Page() {
  return <MyJourneysView />;
}
