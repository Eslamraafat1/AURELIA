"use client";

import Image from "next/image";
import { useState } from "react";
import { useI18n } from "@/i18n";
import type { ImageAsset } from "@/lib/types";
import { cn } from "@/lib/utils";

interface PictureProps {
  image: ImageAsset;
  /** Responsive sizes hint, e.g. "(min-width: 1024px) 50vw, 100vw". Always provide one. */
  sizes: string;
  /** Set on the single above-the-fold image of a page. */
  priority?: boolean;
  /** Classes for the wrapper: give it a size (aspect ratio or absolute inset). */
  className?: string;
  /** Classes for the <img> itself (object-position, hover scale, …). */
  imgClassName?: string;
  /** Decorative images get an empty alt. */
  decorative?: boolean;
  quality?: number;
}

/**
 * The one way images are rendered in AURELIA: optimised by next/image, filling a sized wrapper
 * (so there is never layout shift), graded consistently, with a graceful fallback if a file is
 * missing.
 */
export function Picture({ image, sizes, priority, className, imgClassName, decorative, quality = 72 }: PictureProps) {
  const { tx } = useI18n();
  const [failed, setFailed] = useState(false);
  const alt = decorative ? "" : tx(image.alt);

  return (
    // `relative` and `absolute` are both plain utilities, so whichever the stylesheet lists last
    // wins. Only add `relative` when the caller has not positioned the wrapper itself.
    <div className={cn(!/(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className ?? "") && "relative", "overflow-hidden bg-surface", className)}>
      {failed ? (
        <div
          role={decorative ? undefined : "img"}
          aria-label={decorative ? undefined : alt}
          className="absolute inset-0 flex items-end bg-[linear-gradient(135deg,var(--color-forest-2),var(--color-forest)_45%,var(--color-ink))] p-5"
        >
          <span className="meta text-ivory/60">{alt}</span>
        </div>
      ) : (
        <Image
          src={image.src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          quality={quality}
          onError={() => setFailed(true)}
          className={cn("img-grade object-cover", imgClassName)}
        />
      )}
    </div>
  );
}
