"use client";

import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useI18n } from "@/i18n";
import { useEscape, useFocusTrap, useLockScroll } from "@/lib/hooks";
import { DURATION, EASE_EXPO } from "@/lib/motion";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};
/** True only in the browser — lets portals render after hydration without an effect. */
export const useIsClient = () => useSyncExternalStore(subscribe, () => true, () => false);

interface ModalProps {
  open: boolean;
  onClose: () => void;
  /** Accessible name of the dialog. */
  label: string;
  children: ReactNode;
  /** "center" = card dialog · "sheet" = slides from the inline-end edge · "top" = drops from the top */
  placement?: "center" | "sheet" | "top";
  className?: string;
  /** Render the default close button in the corner. */
  closeButton?: boolean;
}

/**
 * Accessible modal dialog: portal, scrim, focus trap with restore, Escape to close, scroll lock.
 * Put `data-autofocus` on the element that should receive focus when it opens.
 */
export function Modal({ open, onClose, label, children, placement = "center", className, closeButton = true }: ModalProps) {
  const isClient = useIsClient();
  if (!isClient) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <ModalBody onClose={onClose} label={label} placement={placement} className={className} closeButton={closeButton}>
          {children}
        </ModalBody>
      )}
    </AnimatePresence>,
    document.body,
  );
}

function ModalBody({ onClose, label, children, placement, className, closeButton }: Omit<ModalProps, "open">) {
  const { c, rtl } = useI18n();
  const panelRef = useRef<HTMLDivElement>(null);
  useLockScroll(true);
  useFocusTrap(panelRef, true);
  useEscape(onClose);

  const sheetX = rtl ? "-100%" : "100%";
  const motionProps = {
    center: { initial: { opacity: 0, y: 32, scale: 0.98 }, animate: { opacity: 1, y: 0, scale: 1 }, exit: { opacity: 0, y: 16, scale: 0.98 } },
    sheet: { initial: { x: sheetX }, animate: { x: 0 }, exit: { x: sheetX } },
    top: { initial: { opacity: 0, y: -24 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -16 } },
  }[placement ?? "center"];

  return (
    <div
      className={cn(
        "fixed inset-0 z-[80] flex",
        placement === "center" && "items-end justify-center sm:items-center sm:p-6",
        placement === "sheet" && "justify-end",
        placement === "top" && "items-start justify-center",
      )}
    >
      <motion.div
        aria-hidden
        className="absolute inset-0 bg-scrim backdrop-blur-[2px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: DURATION.fast }}
        onClick={onClose}
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={cn(
          "relative bg-elevated text-fg shadow-lift outline-none",
          placement === "center" && "max-h-[92dvh] w-full overflow-y-auto sm:max-w-xl",
          placement === "sheet" && "h-full w-full max-w-lg overflow-y-auto",
          placement === "top" && "w-full",
          className,
        )}
        {...motionProps}
        transition={{ duration: DURATION.base, ease: EASE_EXPO }}
      >
        {closeButton && (
          <button
            type="button"
            onClick={onClose}
            aria-label={c.actions.close}
            className="absolute end-3 top-3 z-10 grid size-11 place-items-center text-fg transition-colors hover:text-accent-text"
          >
            <X className="size-5" strokeWidth={1.5} />
          </button>
        )}
        {children}
      </motion.div>
    </div>
  );
}
