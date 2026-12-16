import type { Metadata } from "next";

import { FaqAndClosingCta } from "@/components/marketing/faq-and-closing";
import { HeroEmeraldWorld } from "@/components/marketing/hero-emerald-world";
import { JourneyAndIndustries } from "@/components/marketing/journey-and-industries";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { PlatformAndTabs } from "@/components/marketing/platform-and-tabs";
import { ProblemAndStatement } from "@/components/marketing/problem-editorial";
import { UpdatesCarousel } from "@/components/marketing/updates-carousel";
import { BRAND } from "@/lib/brand";
import { resolveSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: {
    absolute: `${BRAND.name} — More conversations. More customers.`,
  },
  description:
    "Bring WhatsApp conversations, customer relationships, sales pipelines, and business automations together in one intelligent workspace.",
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
    title: `${BRAND.name} — More conversations. More customers.`,
    description:
      "WhatsApp CRM, shared team inbox, visual sales pipelines, and calm business automations.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — More conversations. More customers.`,
    description:
      "Shared team inbox, sales pipelines, campaigns, and automations built cleanly on the Cloud API.",
  },
};

export default function HomePage() {
  const siteUrl = resolveSiteUrl();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: BRAND.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: siteUrl,
    description:
      "WhatsApp CRM, shared inbox, customer profiles, sales pipelines, campaigns, and workflow automations.",
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: "299",
    },
  };

  return (
    <MarketingShell heroOverlay>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <HeroEmeraldWorld />
      <UpdatesCarousel />
      <ProblemAndStatement />
      <PlatformAndTabs />
      <JourneyAndIndustries />
      <FaqAndClosingCta />
    </MarketingShell>
  );
}
