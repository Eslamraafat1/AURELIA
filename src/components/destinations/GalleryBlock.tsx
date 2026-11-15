"use client";

import { Expand } from "lucide-react";
import { Gallery, Lightbox, useLightbox } from "@/components/ui/Lightbox";
import { Picture } from "@/components/ui/Picture";
import { useI18n, useMessages } from "@/i18n";
import { destinationsMessages } from "@/i18n/messages/destinations";
import type { Destination, ImageAsset } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";

function Thumb({ image, index, total, onOpen, className, sizes }: { image: ImageAsset; index: number; total: number; onOpen: () => void; className?: string; sizes: string }) {
  const { tx } = useI18n();
  const m = useMessages(destinationsMessages).detail;
  return (
    <button type="button" onClick={onOpen} aria-label={`${m.openPhoto(index + 1, total)}: ${tx(image.alt)}`} className={cn("group relative block w-full overflow-hidden", className)}>
      <Picture image={image} decorative sizes={sizes} className="absolute inset-0" imgClassName="transition-transform duration-[1.6s] ease-expo group-hover:scale-[1.06]" />
      <span aria-hidden className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25" />
      <span aria-hidden className="meta absolute start-3 top-3 bg-ink/55 px-1.5 py-0.5 text-ivory">
        {pad2(index + 1)}
      </span>
      <span
        aria-hidden
        className="absolute bottom-3 end-3 grid size-10 place-items-center rounded-full bg-ivory text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
      >
        <Expand className="size-4" strokeWidth={1.5} />
      </span>
    </button>
  );
}

/**
 * The destination's photographs in one of four hangs, all opening the shared lightbox
 * (next/previous, keyboard, swipe, captions, count).
 */
export function GalleryBlock({
  destination,
  variant,
  className,
}: {
  destination: Destination;
  /** filmstrip = tall horizontal rail · grid = strict uniform grid · crops = small off-axis crops · mosaic = shared asymmetric gallery */
  variant: "filmstrip" | "grid" | "crops" | "mosaic";
  className?: string;
}) {
  const { tx } = useI18n();
  const images = destination.gallery;
  const lightbox = useLightbox(images);
  if (!images.length) return null;

  if (variant === "mosaic") return <Gallery images={images} className={className} />;

  const caption = (image: ImageAsset) => image.caption && <p className="meta mt-2.5 text-muted">{tx(image.caption)}</p>;

  if (variant === "filmstrip") {
    return (
      <>
        <ul
          className={cn("no-scrollbar flex snap-x gap-3 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-2 sm:gap-5", className)}
          style={{ scrollPaddingInline: "clamp(1.25rem,4vw,4rem)" }}
        >
          {images.map((image, i) => (
            <li key={image.src} className={cn("shrink-0 snap-start", i % 2 === 0 ? "w-[82vw] sm:w-[58vw] lg:w-[46vw]" : "w-[62vw] sm:w-[34vw] lg:w-[26vw]")}>
              <Thumb image={image} index={i} total={images.length} onOpen={() => lightbox.open(i)} className="h-[52svh] min-h-[18rem] max-h-[40rem]" sizes="(min-width: 1024px) 46vw, 82vw" />
              {caption(image)}
            </li>
          ))}
        </ul>
        <Lightbox {...lightbox.props} />
      </>
    );
  }

  if (variant === "grid") {
    return (
      <>
        <ul className={cn("grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-8", className)}>
          {images.map((image, i) => (
            <li key={image.src}>
              <Thumb image={image} index={i} total={images.length} onOpen={() => lightbox.open(i)} className="aspect-[4/5]" sizes="(min-width: 768px) 30vw, 50vw" />
              {caption(image)}
            </li>
          ))}
        </ul>
        <Lightbox {...lightbox.props} />
      </>
    );
  }

  const slots = [
    { wrap: "col-span-2 md:col-span-5", aspect: "aspect-[5/4] md:aspect-[4/5]" },
    { wrap: "md:col-span-3 md:col-start-7 md:mt-32", aspect: "aspect-square" },
    { wrap: "mt-8 md:col-span-3 md:mt-8", aspect: "aspect-[3/4]" },
    { wrap: "md:col-span-4 md:col-start-3 md:mt-12", aspect: "aspect-square" },
    { wrap: "mt-8 md:col-span-4 md:mt-28", aspect: "aspect-[3/4] md:aspect-[5/4]" },
  ];
  return (
    <>
      <ul className={cn("grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-12 md:gap-x-8 md:gap-y-0", className)}>
        {images.map((image, i) => {
          const slot = slots[i % slots.length];
          return (
            <li key={image.src} className={slot.wrap}>
              <Thumb image={image} index={i} total={images.length} onOpen={() => lightbox.open(i)} className={slot.aspect} sizes="(min-width: 768px) 40vw, 100vw" />
              {caption(image)}
            </li>
          );
        })}
      </ul>
      <Lightbox {...lightbox.props} />
    </>
  );
}
