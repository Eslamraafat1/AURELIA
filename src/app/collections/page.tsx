import { collectionsMessages } from "@/i18n/messages/collections";
import { pageMetadata } from "@/i18n/server";
import { collections } from "@/data";
import { CollectionsView } from "./CollectionsView";

export const generateMetadata = () =>
  pageMetadata({
    title: { en: collectionsMessages.en.meta.title, ar: collectionsMessages.ar.meta.title },
    description: { en: collectionsMessages.en.meta.description, ar: collectionsMessages.ar.meta.description },
    path: "/collections",
    image: collections[0]?.cover.src,
  });

export default function Page() {
  return <CollectionsView />;
}
