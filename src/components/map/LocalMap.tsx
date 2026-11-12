"use client";

import dynamic from "next/dynamic";

export type { LocalMapProps, MapPoint } from "./LocalMapInner";

/**
 * Street-level map (MapLibre + OpenFreeMap tiles, with a schematic fallback).
 * Code-split and client-only; give the wrapper a size, e.g. className="aspect-[4/3]".
 */
export const LocalMap = dynamic(() => import("./LocalMapInner"), {
  ssr: false,
  loading: () => <div aria-hidden className="size-full bg-surface motion-safe:animate-pulse" />,
});
