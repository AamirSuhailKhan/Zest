/**
 * Single source of truth for Zest product branding.
 *
 * Provisional identity — trademark and domain clearance have not been
 * completed. Centralised here so product name, titles, meta tags,
 * navigation lockups, and marketing pages stay consistent.
 */
export const BRAND = {
  name: "Zest",
  shortName: "Z",
  tagline: "Every customer conversation, organized.",
  titleTemplate: "%s — Zest",
  themeColorLight: "#FAF9F5",
  themeColorDark: "#0D0E10",
  accentLight: "#C83E0E",
  accentDark: "#FF6B3D",
  whatsappAccentLight: "#0F7A53",
  whatsappAccentDark: "#34D399",
} as const;

export const BRAND_NAME = BRAND.name;
