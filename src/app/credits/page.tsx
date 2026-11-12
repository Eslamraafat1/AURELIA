import credits from "@/data/credits.json";
import { pageMetadata } from "@/i18n/server";
import { CreditsView, type Credit } from "./CreditsView";

export const generateMetadata = () =>
  pageMetadata({
    title: { en: "Photo credits", ar: "حقوق الصور" },
    description: {
      en: "Every photograph in AURELIA is freely licensed work from Wikimedia Commons. Authors, licences and sources are listed here.",
      ar: "جميع صور AURELIA أعمال مرخّصة ترخيصًا حرًّا من ويكيميديا كومنز. تجد هنا أسماء المصوّرين والتراخيص والمصادر.",
    },
    path: "/credits",
  });

export default function CreditsPage() {
  return <CreditsView credits={credits as Credit[]} />;
}
