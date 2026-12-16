import type { MetadataRoute } from "next";
import { resolveSiteUrl } from "@/lib/site-url";

/**
 * Allow search engines to index the public landing page while keeping
 * authenticated workspace routes, auth screens, invite links, and APIs
 * out of crawler results.
 */
export default function robots(): MetadataRoute.Robots {
  const siteUrl = resolveSiteUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/dashboard",
          "/inbox",
          "/contacts",
          "/pipelines",
          "/broadcasts",
          "/automations",
          "/flows",
          "/agents",
          "/notifications",
          "/settings",
          "/login",
          "/signup",
          "/forgot-password",
          "/reset-password",
          "/join",
          "/auth",
          "/api",
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
