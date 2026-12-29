"use client";

import type { ImageLoaderProps } from "next/image";
import resized from "./resized.json";

const sizes: Record<string, number[]> = resized;

/**
 * Image loader for next/image. Vercel's own optimizer has a monthly quota on the free plan and answers 402 for every
 * new picture once it is used up, so pictures are resized ahead of time by scripts/resize-images.mjs instead.
 */
export default function imageLoader({ src, width }: ImageLoaderProps) {
  const w = sizes[src]?.find((x) => x >= width);
  if (!w) return src; // no copy that is wide enough: serve the original
  return `/resized${src.replace(/\.\w+$/, "")}-${w}.webp`;
}
