/**
 * Single source of truth for Zest product branding.
 *
 * Provisional identity — trademark and domain clearance have not been
 * completed. Centralized here so product name, titles, meta tags,
 * navigation lockups, and marketing pages stay consistent.
 */
export const BRAND = {
  name: "Zest",
  shortName: "Z",
  tagline: "Every WhatsApp chat, turned into closed revenue.",
  titleTemplate: "%s — Zest",
  themeColorLight: "#F5F6F8",
  themeColorDark: "#0E1116",
  signalYellow: "#FACC15",
  iceBlue: "#E0F2FE",
  skyBlue: "#38BDF8",
  deepInk: "#0E1116",
  surfaceGrey: "#F5F6F8",
} as const;

export const BRAND_NAME = BRAND.name;
