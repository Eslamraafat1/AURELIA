"use client";

/** Ephemeral UI state (never persisted): hydration flag, theme mirror, overlays and toasts. */
import { useEffect } from "react";
import { create } from "zustand";
import { THEME_COOKIE, type Theme } from "@/i18n/config";
import { uid } from "@/lib/utils";
import { useStore } from "./index";

export interface Toast {
  id: string;
  message: string;
  tone: "default" | "success";
  action?: { label: string; href: string };
}

interface UIState {
  hydrated: boolean;
  theme: Theme;
  searchOpen: boolean;
  menuOpen: boolean;
  toasts: Toast[];
}

export const useUI = create<UIState>(() => ({
  hydrated: false,
  theme: "light",
  searchOpen: false,
  menuOpen: false,
  toasts: [],
}));

/** True once the visitor's saved state has been loaded from localStorage. */
export const useHydrated = () => useUI((s) => s.hydrated);

export const openSearch = () => useUI.setState({ searchOpen: true, menuOpen: false });
export const closeSearch = () => useUI.setState({ searchOpen: false });
export const setMenuOpen = (menuOpen: boolean) => useUI.setState({ menuOpen });

export function toast(message: string, options: { tone?: Toast["tone"]; action?: Toast["action"]; duration?: number } = {}) {
  const id = uid("t_");
  useUI.setState((s) => ({ toasts: [...s.toasts.slice(-2), { id, message, tone: options.tone ?? "default", action: options.action }] }));
  window.setTimeout(() => dismissToast(id), options.duration ?? 4200);
}

export function dismissToast(id: string) {
  useUI.setState((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
}

export function setTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.cookie = `${THEME_COOKIE}=${theme}; path=/; max-age=31536000; samesite=lax`;
  useUI.setState({ theme });
}

export const useTheme = () => useUI((s) => s.theme);

/** Mount once near the root: loads persisted state and mirrors the theme set by the inline script. */
export function StoreHydrator() {
  useEffect(() => {
    const theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    useUI.setState({ theme });
    Promise.resolve(useStore.persist.rehydrate()).finally(() => useUI.setState({ hydrated: true }));
  }, []);
  return null;
}
