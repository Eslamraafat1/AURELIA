"use client";

import { Images } from "lucide-react";
import { Lightbox, useLightbox } from "@/components/ui/Lightbox";
import { Picture } from "@/components/ui/Picture";
import { MaskReveal } from "@/components/ui/Reveal";
import { useI18n, useMessages } from "@/i18n";
import { staysMessages } from "@/i18n/messages/stays";
import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

const tile = "group absolute inset-0 block overflow-hidden";
const zoom = "transition-transform duration-[1.6s] ease-expo group-hover:scale-[1.04]";

/**
 * Lead mosaic for a property: one large frame and up to two supporting frames, each opening the
 * full set in the lightbox. Re-composes to a tall lead image with a two-up strip on small screens.
 */
export function StayGallery({ images, className }: { images: ImageAsset[]; className?: string }) {
  const { tx } = useI18n();
  const m = useMessages(staysMessages).detail;
  const lightbox = useLightbox(images);
  if (!images.length) return null;

  const [lead, ...rest] = images;
  const side = rest.slice(0, 2);
  const total = images.length;

  return (
    <div className={className} role="group" aria-label={m.galleryLabel}>
      <div className="grid gap-2 sm:gap-3 md:grid-cols-12">
        <MaskReveal immediate delay={0.3} className={cn("relative aspect-[4/5] sm:aspect-[16/10]", side.length ? "md:col-span-8" : "md:col-span-12 md:aspect-[21/9]")}>
          <button type="button" onClick={() => lightbox.open(0)} aria-label={`${m.openPhoto(1, total)}: ${tx(lead.alt)}`} className={tile}>
            <Picture image={lead} decorative priority sizes={side.length ? "(min-width: 768px) 66vw, 100vw" : "100vw"} quality={78} className="absolute inset-0" imgClassName={zoom} />
          </button>
        </MaskReveal>

        {side.length > 0 && (
          <div className={cn("grid gap-2 sm:gap-3 md:col-span-4", side.length === 2 ? "grid-cols-2 md:grid-cols-1 md:grid-rows-2" : "grid-cols-1")}>
            {side.map((image, i) => (
              <MaskReveal key={image.src} immediate delay={0.45 + i * 0.12} className={cn("relative md:aspect-auto", side.length === 2 ? "aspect-square" : "aspect-[16/9]")}>
                <button type="button" onClick={() => lightbox.open(i + 1)} aria-label={`${m.openPhoto(i + 2, total)}: ${tx(image.alt)}`} className={tile}>
                  <Picture image={image} decorative sizes="(min-width: 768px) 33vw, 50vw" className="absolute inset-0" imgClassName={zoom} />
                </button>
              </MaskReveal>
            ))}
          </div>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="meta text-muted">{m.illustrative}</p>
        {total > 1 && (
          <button type="button" onClick={() => lightbox.open(0)} className="label-caps inline-flex min-h-11 items-center gap-2.5 !text-[0.6875rem] hover:text-accent-text">
            <Images aria-hidden className="size-4" strokeWidth={1.5} />
            {m.viewPhotos(total)}
          </button>
        )}
      </div>

      <Lightbox {...lightbox.props} />
    </div>
  );
}
