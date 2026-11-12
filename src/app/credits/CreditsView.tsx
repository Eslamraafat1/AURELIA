"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { SearchInput } from "@/components/ui/controls";
import { PageIntro } from "@/components/ui/Hero";
import { useI18n, useMessages, type Bundle } from "@/i18n";
import { normalize } from "@/lib/utils";

export interface Credit {
  src: string;
  title: string;
  author: string;
  license: string;
  source: string;
}

const messages: Bundle<{ eyebrow: string; title: string; lead: string; search: string; photo: string; author: string; license: string; count: (n: number) => string; none: string }> = {
  en: {
    eyebrow: "Colophon",
    title: "Photo credits",
    lead: "Every photograph in this demonstration is freely licensed work sourced from Wikimedia Commons, resized and converted for the web. Our thanks to the photographers. Images illustrate real places; the properties and hosts described alongside them are fictional.",
    search: "Filter by place, author or licence",
    photo: "Photograph",
    author: "Author",
    license: "Licence",
    count: (n) => `${n} photographs`,
    none: "No credits match that filter.",
  },
  ar: {
    eyebrow: "بيانات النشر",
    title: "حقوق الصور",
    lead: "جميع الصور في هذا العرض التجريبي أعمال مرخّصة ترخيصًا حرًّا من ويكيميديا كومنز، بعد تغيير مقاسها وتحويلها للويب. كل الشكر للمصوّرين. الصور لأماكن حقيقية، أمّا الإقامات والمضيفون المذكورون إلى جانبها فمن وحي الخيال.",
    search: "صفِّ حسب المكان أو المصوّر أو الترخيص",
    photo: "الصورة",
    author: "المصوّر",
    license: "الترخيص",
    count: (n) => `${n} صورة`,
    none: "لا توجد نتائج مطابقة.",
  },
};

export function CreditsView({ credits }: { credits: Credit[] }) {
  const m = useMessages(messages);
  const { num } = useI18n();
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = normalize(query);
    return q ? credits.filter((credit) => normalize(`${credit.src} ${credit.title} ${credit.author} ${credit.license}`).includes(q)) : credits;
  }, [credits, query]);

  return (
    <>
      <PageIntro eyebrow={m.eyebrow} title={m.title} lead={m.lead} titleClassName="text-d2" aside={<p className="meta text-muted">{m.count(credits.length).replace(String(credits.length), num(credits.length))}</p>} />
      <section className="container-x pb-24">
        <SearchInput value={query} onChange={setQuery} label={m.search} className="max-w-xl" />
        {visible.length === 0 ? (
          <p className="mt-10 text-muted">{m.none}</p>
        ) : (
          <ul className="mt-8 grid gap-x-8 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((credit) => (
              <li key={credit.src} className="flex items-center gap-4 border-b border-line py-3">
                <span className="relative size-14 shrink-0 overflow-hidden bg-surface">
                  <Image src={credit.src} alt="" fill sizes="56px" quality={50} className="object-cover" loading="lazy" />
                </span>
                <span className="min-w-0 flex-1" dir="ltr">
                  <a href={credit.source} target="_blank" rel="noopener noreferrer" className="link-line block truncate text-sm font-medium">
                    {credit.title.replace(/\.(jpe?g|png|tiff?)$/i, "")}
                  </a>
                  <span className="meta block truncate text-muted">
                    {credit.author} · {credit.license}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
