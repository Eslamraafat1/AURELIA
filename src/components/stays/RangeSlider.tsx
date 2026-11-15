"use client";

import { useId, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Accessible single-thumb range slider built on the native control, so keyboard, touch, RTL and
 * assistive technology all work without custom handling. `valueText` is what screen readers
 * announce and what is shown next to the label.
 */
export function RangeSlider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  valueText,
  hideLabel,
  className,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
  valueText: string;
  hideLabel?: boolean;
  className?: string;
}) {
  const id = useId();
  const percent = max > min ? ((value - min) / (max - min)) * 100 : 0;
  return (
    <div className={cn("min-w-0", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className={cn("eyebrow text-muted", hideLabel && "sr-only")}>
          {label}
        </label>
        <output htmlFor={id} className="meta ms-auto text-fg">
          {valueText}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={valueText}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ "--fill": `${percent}%` } as CSSProperties}
        className={cn(
          "mt-1 block h-11 w-full cursor-pointer appearance-none bg-transparent",
          // Track: a hairline that fills from the reading-start edge up to the thumb.
          "[&::-webkit-slider-runnable-track]:h-0.5 [&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_right,var(--fg)_var(--fill),var(--line-strong)_var(--fill))] rtl:[&::-webkit-slider-runnable-track]:bg-[linear-gradient(to_left,var(--fg)_var(--fill),var(--line-strong)_var(--fill))]",
          "[&::-moz-range-track]:h-0.5 [&::-moz-range-track]:bg-[var(--line-strong)] [&::-moz-range-progress]:h-0.5 [&::-moz-range-progress]:bg-[var(--fg)]",
          // Thumb
          "[&::-webkit-slider-thumb]:-mt-[9px] [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[var(--fg)] [&::-webkit-slider-thumb]:bg-[var(--bg)] [&::-webkit-slider-thumb]:transition-transform hover:[&::-webkit-slider-thumb]:scale-110",
          "[&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-[var(--fg)] [&::-moz-range-thumb]:bg-[var(--bg)]",
        )}
      />
    </div>
  );
}
