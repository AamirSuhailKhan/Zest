const FALLBACK_SITE_URL = "http://localhost:3000";

/**
 * Resolves the canonical public origin for metadata, sitemaps, and robots.txt.
 * Falls back safely to localhost when NEXT_PUBLIC_SITE_URL is unset or malformed.
 */
export function resolveSiteUrl(raw = process.env.NEXT_PUBLIC_SITE_URL): string {
  const trimmed = raw?.trim();
  if (!trimmed) return FALLBACK_SITE_URL;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return FALLBACK_SITE_URL;
    }
    return parsed.origin;
  } catch {
    return FALLBACK_SITE_URL;
  }
}

export function resolveMetadataBase(raw = process.env.NEXT_PUBLIC_SITE_URL): URL {
  return new URL(resolveSiteUrl(raw));
}
