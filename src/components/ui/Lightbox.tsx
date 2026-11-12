"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useI18n } from "@/i18n";
import { useFocusTrap, useLockScroll } from "@/lib/hooks";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import type { ImageAsset } from "@/lib/types";
import { cn, pad2 } from "@/lib/utils";
import { useIsClient } from "./Modal";
import { Picture } from "./Picture";

/**
 * Lightbox state for a set of images.
 *   const lightbox = useLightbox(images);
 *   <button onClick={() => lightbox.open(2)} />   …   <Lightbox {...lightbox.props} />
 */
export function useLightbox(images: ImageAsset[]) {
  const [index, setIndex] = useState<number | null>(null);
  return {
    open: (i: number) => setIndex(i),
    props: { images, index, onIndex: setIndex, onClose: () => setIndex(null) },
  };
}

interface LightboxProps {
  images: ImageAsset[];
  index: number | null;
  onIndex: (index: number) => void;
  onClose: () => void;
}

export function Lightbox({ images, index, onIndex, onClose }: LightboxProps) {
  const isClient = useIsClient();
  if (!isClient) return null;
  return createPortal(
    <AnimatePresence>{index !== null && <LightboxBody images={images} index={index} onIndex={onIndex} onClose={onClose} />}</AnimatePresence>,
    document.body,
  );
}

function LightboxBody({ images, index, onIndex, onClose }: Omit<LightboxProps, "index"> & { index: number }) {
  const { c, tx, rtl } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [direction, setDirection] = useState(0);
  const total = images.length;
  const image = images[index];

  useLockScroll(true);
  useFocusTrap(ref, true);

  const go = useCallback(
    (step: number) => {
      setDirection(step);
      onIndex((index + step + total) % total);
    },
    [index, onIndex, total],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      // Arrow keys follow the visual direction, so they swap in RTL.
      else if (event.key === "ArrowRight") go(rtl ? -1 : 1);
      else if (event.key === "ArrowLeft") go(rtl ? 1 : -1);
      else if (event.key === "Home") onIndex(0);
      else if (event.key === "End") onIndex(total - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose, onIndex, rtl, total]);

  const sign = rtl ? -1 : 1;

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${c.actions.openGallery} — ${c.labels.photo(index + 1, total)}`}
      tabIndex={-1}
      className="fixed inset-0 z-[90] flex flex-col bg-ink text-ivory outline-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: DURATION.fast }}
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-8 sm:py-5">
        <p className="meta text-ivory/70" aria-live="polite">
          <span className="text-ivory">{pad2(index + 1)}</span> / {pad2(total)}
        </p>
        <button
          type="button"
          data-autofocus
          onClick={onClose}
          aria-label={c.actions.close}
          className="grid size-11 place-items-center rounded-full border border-ivory/25 transition-colors hover:bg-ivory hover:text-ink"
        >
          <X className="size-5" strokeWidth={1.5} />
        </button>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence initial={false} custom={direction * sign} mode="popLayout">
          <motion.div
            key={image.src}
            custom={direction * sign}
            className="absolute inset-0 px-4 sm:px-20"
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 80 }),
              center: { opacity: 1, x: 0 },
              exit: (d: number) => ({ opacity: 0, x: d * -80 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: DURATION.base, ease: EASE_EXPO }}
            drag={total > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) < 60) return;
              // Swiping towards the reading-start reveals the next image.
              go((info.offset.x < 0 ? 1 : -1) * sign);
            }}
          >
            <div className="relative size-full">
              <Image src={image.src} alt={tx(image.alt)} fill sizes="100vw" quality={82} className="object-contain" draggable={false} priority />
            </div>
          </motion.div>
        </AnimatePresence>

        {total > 1 && (
          <>
            <NavButton side="start" label={c.actions.previous} onClick={() => go(-1)} />
            <NavButton side="end" label={c.actions.next} onClick={() => go(1)} />
          </>
        )}
      </div>

      <div className="min-h-[4.5rem] px-4 py-4 text-center sm:px-8 sm:py-6">
        {image.caption && <p className="mx-auto max-w-2xl text-sm text-ivory/80 sm:text-base">{tx(image.caption)}</p>}
      </div>
    </motion.div>
  );
}

function NavButton({ side, label, onClick }: { side: "start" | "end"; label: string; onClick: () => void }) {
  const Icon = side === "start" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "absolute top-1/2 z-10 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-ivory/25 bg-ink/40 backdrop-blur transition-colors hover:bg-ivory hover:text-ink",
        side === "start" ? "start-2 sm:start-6" : "end-2 sm:end-6",
      )}
    >
      <Icon className="flip-rtl size-5" strokeWidth={1.5} />
    </button>
  );
}

/**
 * Ready-made editorial gallery: an asymmetric grid of thumbnails that opens the lightbox.
 * Pages may also compose their own layout with `useLightbox` + `Lightbox`.
 */
export function Gallery({ images, className }: { images: ImageAsset[]; className?: string }) {
  const { c, tx } = useI18n();
  const lightbox = useLightbox(images);
  // Repeating rhythm of wide / tall / square tiles on a 6-column grid.
  const spans = ["md:col-span-4 aspect-[3/2]", "md:col-span-2 aspect-[3/2] md:aspect-auto", "md:col-span-2 aspect-[3/2] md:aspect-[4/5]", "md:col-span-2 aspect-[3/2] md:aspect-[4/5]", "md:col-span-2 aspect-[3/2] md:aspect-[4/5]"];
  return (
    <>
      <ul className={cn("grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-6", className)}>
        {images.map((image, i) => (
          <li key={image.src} className={cn("relative", i === 0 ? "col-span-2" : "", spans[i % spans.length])}>
            <button
              type="button"
              onClick={() => lightbox.open(i)}
              aria-label={`${c.actions.openGallery}: ${tx(image.alt)}`}
              className="group absolute inset-0 block overflow-hidden"
            >
              <Picture
                image={image}
                decorative
                sizes="(min-width: 768px) 60vw, 100vw"
                className="absolute inset-0"
                imgClassName="transition-transform duration-[1.4s] ease-expo group-hover:scale-[1.05]"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25" />
              <span className="absolute bottom-3 end-3 grid size-10 place-items-center rounded-full bg-ivory text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="size-4" strokeWidth={1.5} />
              </span>
              <span className="meta absolute start-3 top-3 text-ivory mix-blend-difference">{pad2(i + 1)}</span>
            </button>
          </li>
        ))}
      </ul>
      <Lightbox {...lightbox.props} />
    </>
  );
}
