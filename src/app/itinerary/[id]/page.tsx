import { pageMetadata } from "@/i18n/server";
import { ItineraryView } from "./ItineraryView";

// Journeys live in the visitor's browser, so the server cannot know the name: metadata is generic.
export const generateMetadata = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return {
    ...(await pageMetadata({
      title: { en: "Itinerary", ar: "برنامج الرحلة" },
      description: {
        en: "Shape your journey day by day: stays, experiences, notes and a live demo budget, with the route on the globe.",
        ar: "صُغ رحلتك يومًا بيوم: إقامات وتجارب وملاحظات وميزانية تجريبية تتحدّث فورًا، مع المسار على الكرة الأرضية.",
      },
      path: `/itinerary/${id}`,
    })),
    robots: { index: false, follow: false },
  };
};

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ItineraryView id={id} />;
}
