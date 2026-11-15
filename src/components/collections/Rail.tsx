import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const GUTTER = "-mx-[clamp(1.25rem,4vw,4rem)] px-[clamp(1.25rem,4vw,4rem)] scroll-px-[clamp(1.25rem,4vw,4rem)]";

/**
 * A native horizontal snap rail on small screens that becomes a regular grid from `md` up.
 * Bleeds to the viewport edge inside a `container-x`. Pass the desktop grid classes in `className`
 * (e.g. "md:grid-cols-3 md:gap-x-8").
 */
export function Rail({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  return (
    <ul
      aria-label={label}
      className={cn(
        "no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:mx-0 md:grid md:gap-x-8 md:gap-y-14 md:overflow-visible md:px-0 md:pb-0",
        GUTTER,
        className,
      )}
    >
      {children}
    </ul>
  );
}

export function RailItem({ children, className }: { children: ReactNode; className?: string }) {
  return <li className={cn("w-[78vw] max-w-sm shrink-0 snap-start md:w-auto md:max-w-none", className)}>{children}</li>;
}
