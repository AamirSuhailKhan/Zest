/**
 * Single source of truth for product branding.
 *
 * Centralised here so renaming the product (title, metadata, sidebar,
 * auth screens, marketing pages) requires changing one constant.
 */
export const BRAND = {
  name: "wacrm",
  shortName: "wa",
  titleTemplate: "%s — wacrm",
  themeColorLight: "#FAFAF9",
  themeColorDark: "#0B0D0E",
} as const;

export const BRAND_NAME = BRAND.name;
