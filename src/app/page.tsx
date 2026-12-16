import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { LandingPageClient } from "@/components/landing/landing-sections";
import { BRAND } from "@/lib/brand";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Landing");
  const title = t("metaTitle", { brand: BRAND.name });
  const description = t("metaDescription");

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: "/",
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
    openGraph: {
      type: "website",
      url: "/",
      siteName: BRAND.name,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function HomePage() {
  const currentYear = new Date().getUTCFullYear();
  return <LandingPageClient currentYear={currentYear} />;
}
