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
  tagline: "Better conversations change the way businesses grow.",
  titleTemplate: "%s — Zest",
  themeColorLight: "#F6F5EF",
  themeColorDark: "#071F19",
  midnightEmerald: "#071F19",
  deepEmerald: "#105641",
  jade: "#45A982",
  mintHighlight: "#BDF9B5",
  warmIvory: "#F6F5EF",
} as const;

export const BRAND_NAME = BRAND.name;
