"use client";

import { useEffect, useState } from "react";
import { useMessages } from "@/i18n";
import { destinationsMessages } from "@/i18n/messages/destinations";
import { cn, pad2 } from "@/lib/utils";

export interface SectionNavItem {
  id: string;
  label: string;
}

/** In-page navigation that tracks the section currently being read. Plain anchors — works without JS. */
export function SectionNav({ items, className, accent = "text-accent-text" }: { items: SectionNavItem[]; className?: string; accent?: string }) {
  const m = useMessages(destinationsMessages).detail;
  const [active, setActive] = useState<string | null>(null);
  const key = items.map((item) => item.id).join("|");

  useEffect(() => {
    const ids = key.split("|");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [key]);

  return (
    <nav aria-label={m.nav} className={className}>
      <p className="eyebrow mb-4 text-muted">{m.nav}</p>
      <ol className="border-t border-line">
        {items.map((item, i) => {
          const current = item.id === active;
          return (
            <li key={item.id} className="border-b border-line">
              <a
                href={`#${item.id}`}
                aria-current={current ? "location" : undefined}
                className={cn("flex items-baseline gap-3 py-2.5 text-sm transition-colors duration-300", current ? "text-fg" : "text-muted hover:text-fg")}
              >
                <span className={cn("meta", current ? accent : "")}>{pad2(i + 1)}</span>
                <span className="flex-1">{item.label}</span>
                <span aria-hidden className={cn("size-1.5 self-center rounded-full bg-current transition-opacity", current ? cn("opacity-100", accent) : "opacity-0")} />
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
