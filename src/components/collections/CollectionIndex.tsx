"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Picture } from "@/components/ui/Picture";
import { useI18n, useMessages } from "@/i18n";
import { collectionsMessages } from "@/i18n/messages/collections";
import { useFinePointer, useIsDesktop } from "@/lib/hooks";
import type { Collection } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";
import { ACCENTS } from "./accent";

/**
 * Typographic index of every collection on a dark band. On desktop with a fine pointer, hovering or
 * focusing a title cross-fades the band's background to that collection's cover.
 */
export function CollectionIndex({ collections }: { collections: Collection[] }) {
  const { tx } = useI18n();
  const m = useMessages(collectionsMessages);
  const [active, setActive] = useState(0);
  const desktop = useIsDesktop();
  const fine = useFinePointer();
  const withImagery = desktop && fine;

  return (
    <section aria-labelledby="collection-index" className="relative overflow-hidden bg-ink text-ivory">
      {withImagery && (
        <div aria-hidden className="absolute inset-0">
          {collections.map((collection, i) => (
            <div key={collection.slug} className={cn("absolute inset-0 transition-opacity duration-1000 ease-soft", i === active ? "opacity-100" : "opacity-0")}>
              <Picture image={collection.cover} decorative sizes="100vw" quality={60} className="absolute inset-0 bg-ink" imgClassName="scale-105" />
            </div>
          ))}
          <div className="absolute inset-0 bg-ink/70" />
        </div>
      )}

      <div className="container-x relative py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-5 flex items-center gap-4 text-ivory/70">
              <span aria-hidden className="h-px w-10 bg-coral" />
              {m.indexEyebrow}
            </p>
            <h2 id="collection-index" className="display text-d3">
              {m.indexTitle}
            </h2>
          </div>
          <p className="meta hidden text-ivory/60 lg:block">{m.indexHint}</p>
        </div>

        <ol className="mt-12 border-t border-ivory/25">
          {collections.map((collection, i) => (
            <li key={collection.slug} className="border-b border-ivory/25">
              <Link
                href={`/collections/${collection.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-5 transition-opacity duration-500 sm:py-6 lg:grid-cols-[4rem_1fr_minmax(0,22rem)_auto] lg:gap-x-8",
                  withImagery && i !== active && "lg:opacity-55",
                )}
              >
                <span className="meta text-ivory/60">{pad2(i + 1)}</span>
                <span className="display text-d4 transition-[padding] duration-700 ease-expo lg:text-d3 lg:group-hover:ps-3 lg:group-focus-visible:ps-3">
                  {tx(collection.title)}
                </span>
                <span className={cn("eyebrow hidden lg:block", ACCENTS[collection.accent].onDark)}>{tx(collection.kicker)}</span>
                <ArrowUpRight aria-hidden className="flip-rtl size-5 self-center text-ivory/70 transition-colors group-hover:text-ivory" strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
