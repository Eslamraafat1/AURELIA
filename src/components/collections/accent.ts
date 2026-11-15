import type { CollectionAccent } from "@/lib/types";

/**
 * How each collection accent drives the art direction of its page.
 * - `band`      full-colour band (raw palette, so it reads the same in both themes)
 * - `bandMuted` secondary text on that band
 * - `bandRule`  hairlines on that band
 * - `text`      accent type on the page surface (theme-aware, passes contrast)
 * - `onDark`    accent type on photography / ink bands
 * - `rule`      markers and rules on any surface
 * - `border`    accent borders (pull-quotes)
 * - `firstLetter` colour of the essay drop cap
 */
export const ACCENTS: Record<
  CollectionAccent,
  { band: string; bandMuted: string; bandRule: string; text: string; onDark: string; rule: string; border: string; firstLetter: string }
> = {
  coral: {
    band: "bg-coral text-ink",
    bandMuted: "text-ink/75",
    bandRule: "border-ink/25",
    text: "text-accent-text",
    onDark: "text-coral",
    rule: "bg-coral",
    border: "border-coral",
    firstLetter: "first-letter:text-accent-text",
  },
  gold: {
    band: "bg-gold text-ink",
    bandMuted: "text-ink/75",
    bandRule: "border-ink/25",
    text: "text-gold-text",
    onDark: "text-gold",
    rule: "bg-gold",
    border: "border-gold",
    firstLetter: "first-letter:text-gold-text",
  },
  sky: {
    band: "bg-sky text-ink",
    bandMuted: "text-ink/75",
    bandRule: "border-ink/25",
    text: "text-sky-text",
    onDark: "text-sky",
    rule: "bg-sky",
    border: "border-sky",
    firstLetter: "first-letter:text-sky-text",
  },
  forest: {
    band: "bg-forest text-ivory",
    bandMuted: "text-ivory/75",
    bandRule: "border-ivory/25",
    text: "text-forest dark:text-sand",
    onDark: "text-sand",
    rule: "bg-forest-2",
    border: "border-forest-2",
    firstLetter: "first-letter:text-forest dark:first-letter:text-sand",
  },
};
