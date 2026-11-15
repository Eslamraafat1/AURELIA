"use client";

import { Expand } from "lucide-react";
import { useMemo } from "react";
import { Lightbox, useLightbox } from "@/components/ui/Lightbox";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import { useI18n, useMessages } from "@/i18n";
import { journalMessages } from "@/i18n/messages/journal";
import type { ArticleBlock, ImageAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Typeset article body. A ~66ch measure; the first paragraph is a larger lead (with a drop cap in
 * Latin script only); pull-quotes and photographs break out of the column; photographs open in
 * the lightbox. Arabic gets a larger size and a much more generous line-height.
 */
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  const { tx, locale } = useI18n();
  const m = useMessages(journalMessages).article;
  const latin = locale === "en";

  const images = useMemo(() => blocks.flatMap((block) => (block.type === "image" ? [block.image] : [])), [blocks]);
  const lightbox = useLightbox(images);
  const firstParagraph = blocks.findIndex((block) => block.type === "p");

  return (
    <div className="mx-auto max-w-[66ch] text-[1.0625rem] leading-[1.8] sm:text-[1.125rem] [html[lang=ar]_&]:text-[1.1875rem] [html[lang=ar]_&]:leading-[2.15]">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "p":
            return i === firstParagraph ? (
              <p
                key={i}
                className={cn(
                  "text-[1.3em] leading-[1.55] [html[lang=ar]_&]:text-[1.2em] [html[lang=ar]_&]:leading-[2]",
                  latin &&
                    "first-letter:float-start first-letter:me-3 first-letter:mt-[0.08em] first-letter:font-display first-letter:text-[4.1em] first-letter:leading-[0.74] first-letter:text-accent-text",
                )}
              >
                {tx(block.text)}
              </p>
            ) : (
              <p key={i} className="mt-[1.4em] text-fg/90">
                {tx(block.text)}
              </p>
            );
          case "h2":
            return (
              <h2 key={i} className="display mt-[2.2em] text-d4">
                {tx(block.text)}
              </h2>
            );
          case "quote":
            return (
              <Reveal key={i} className="my-[2.6em] lg:-mx-20 xl:-mx-28">
                <figure className="border-s-2 border-accent ps-6 sm:ps-10">
                  <blockquote className="display text-[clamp(1.7rem,3.4vw,3rem)]">
                    <p>{tx(block.text)}</p>
                  </blockquote>
                  {block.cite && <figcaption className="meta mt-4 text-muted">— {tx(block.cite)}</figcaption>}
                </figure>
              </Reveal>
            );
          case "image": {
            const index = images.indexOf(block.image);
            return (
              <Reveal key={i} className="my-[2.6em] lg:-mx-24 xl:-mx-40">
                <figure>
                  <button
                    type="button"
                    onClick={() => lightbox.open(index)}
                    aria-label={m.enlarge(tx(block.image.alt))}
                    className="group relative block aspect-[4/3] w-full overflow-hidden sm:aspect-[3/2]"
                  >
                    <Picture
                      image={block.image}
                      decorative
                      sizes="(min-width: 1280px) 62rem, (min-width: 1024px) 80vw, 100vw"
                      className="absolute inset-0"
                      imgClassName="transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.03]"
                    />
                    <span
                      aria-hidden
                      className="absolute bottom-3 end-3 grid size-10 place-items-center rounded-full bg-ivory text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                    >
                      <Expand className="size-4" strokeWidth={1.5} />
                    </span>
                  </button>
                  {block.image.caption && <Caption image={block.image} />}
                </figure>
              </Reveal>
            );
          }
          default:
            return null;
        }
      })}
      <Lightbox {...lightbox.props} />
    </div>
  );
}

function Caption({ image }: { image: ImageAsset }) {
  const { tx } = useI18n();
  if (!image.caption) return null;
  return (
    <figcaption className="meta mt-3 flex gap-3 text-muted">
      <span aria-hidden className="mt-[0.7em] h-px w-6 shrink-0 bg-line-strong" />
      {tx(image.caption)}
    </figcaption>
  );
}
