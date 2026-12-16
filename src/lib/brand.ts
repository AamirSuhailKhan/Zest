/**
 * Single source of truth for Zest product branding & centralized palette tokens.
 *
 * Provisional identity — trademark and domain clearance have not been
 * completed. Underlying MIT open-source notices (Arnas Donauskas) remain preserved.
 */
export const BRAND = {
  name: "Zest",
  shortName: "Z",
  tagline: "From first hello to closed deal.",
  titleTemplate: "%s — Zest",
  themeColorLight: "#F5F6F8",
  themeColorDark: "#0B0E14",
  signalYellow: "#FACC15",
  yellowHover: "#EAB308",
  softYellow: "#FEF9C3",
  lightGrey: "#F5F6F8",
  surfaceGrey: "#EBEEF2",
  borderGrey: "#E2E6ED",
  iceBlue: "#E0F2FE",
  skyBlue: "#38BDF8",
  accessibleBlue: "#0369A1",
  deepInk: "#0E1116",
} as const;

export const BRAND_NAME = BRAND.name;
