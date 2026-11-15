import type { ReactNode } from "react";

/**
 * Page transition. A template re-mounts on every navigation, so each route enters with a forest
 * curtain lifting away. The curtain is a pure CSS animation: it lifts even if JavaScript is slow
 * or fails, it never intercepts input, and reduced-motion users skip straight to the page.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[45] origin-top bg-forest [animation:aurelia-curtain_0.8s_cubic-bezier(0.65,0,0.35,1)_both]" />
      {children}
    </>
  );
}
