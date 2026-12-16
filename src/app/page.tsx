import type { Metadata } from "next";

import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ZeroClosingCta } from "@/components/marketing/zero-closing-cta";
import { ZeroFeatureBands } from "@/components/marketing/zero-feature-bands";
import { ZeroHero } from "@/components/marketing/zero-hero";
import { ZeroManifesto } from "@/components/marketing/zero-manifesto";
import { ZeroPillars } from "@/components/marketing/zero-pillars";
import { ZeroStoriesGrid } from "@/components/marketing/zero-stories-grid";
import { ZeroTrustMarquee } from "@/components/marketing/zero-trust-marquee";
import { ZeroWorkbench } from "@/components/marketing/zero-workbench";
import { BRAND } from "@/lib/brand";
import { resolveSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: {
    absolute: `${BRAND.name} — From first hello to closed deal.`,
  },
  description:
    "Manage WhatsApp conversations, organize your customers, track sales and automate follow-ups — all from one workspace.",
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
    title: `${BRAND.name} — From first hello to closed deal.`,
    description:
      "Shared team inbox, customer profiles, visual sales pipelines, and eligible follow-up automation on the official WhatsApp Cloud API.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — From first hello to closed deal.`,
    description:
      "Shared team inbox, sales pipelines, campaigns, and automations built on the official Cloud API.",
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
      "WhatsApp CRM, shared inbox, customer profiles, visual sales pipelines, campaigns, and workflow automations.",
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: "299",
    },
  };

  return (
    <MarketingShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <ZeroHero />
      <ZeroWorkbench />
      <ZeroTrustMarquee />
      <ZeroManifesto />
      <ZeroPillars />
      <ZeroFeatureBands />
      <ZeroStoriesGrid />
      <ZeroClosingCta />
    </MarketingShell>
  );
}
