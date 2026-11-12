"use client";

import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

export type { GlobeMarker, GlobeProps } from "./Globe";

/** Quiet placeholder with the globe's silhouette, so nothing jumps when the real one mounts. */
export function GlobePlaceholder({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("grid size-full place-items-center", className)}>
      <div className="aspect-square h-[90%] max-w-[90%] rounded-full bg-[radial-gradient(circle_at_32%_30%,#2f5f50,#183c32_55%,#0d221c)] opacity-80 motion-safe:animate-pulse" />
    </div>
  );
}

/**
 * The interactive globe, code-split and client-only: its code and the land dataset are fetched
 * only when a page that shows it is rendered. The wrapper must have a size.
 */
export const Globe = dynamic(() => import("./Globe"), {
  ssr: false,
  loading: () => <GlobePlaceholder />,
});
