import type { Metadata } from "next";
import { pageMetadata } from "@/i18n/server";
import { CheckoutView } from "./CheckoutView";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await pageMetadata({
    title: { en: "Checkout (demo)", ar: "إتمام الحجز (تجريبي)" },
    description: {
      en: "A simulated booking flow: review, guest details and confirmation. No payment is taken and nothing is reserved.",
      ar: "محاكاة لخطوات الحجز: مراجعة، ثم بيانات الضيف، ثم التأكيد. لا يُحصَّل أي مبلغ ولا يُحجز شيء.",
    },
    path: "/checkout",
  });
  return { ...metadata, robots: { index: false, follow: false } };
}

export default function Page() {
  return <CheckoutView />;
}
