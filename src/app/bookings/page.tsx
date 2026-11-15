import type { Metadata } from "next";
import { pageMetadata } from "@/i18n/server";
import { BookingsView } from "./BookingsView";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await pageMetadata({
    title: { en: "Bookings (demo)", ar: "الحجوزات (تجريبية)" },
    description: {
      en: "Your demonstration bookings, kept only on this device. Nothing here is a real reservation.",
      ar: "حجوزاتك التجريبية، محفوظة على هذا الجهاز فقط. لا شيء هنا حجز حقيقي.",
    },
    path: "/bookings",
  });
  return { ...metadata, robots: { index: false, follow: false } };
}

export default function Page() {
  return <BookingsView />;
}
