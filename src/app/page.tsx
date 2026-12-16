import type { Metadata } from "next";

import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ZeroBento } from "@/components/marketing/zero-bento";
import { ZeroClosingCta } from "@/components/marketing/zero-closing-cta";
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
    absolute: `${BRAND.name} — Every WhatsApp chat, turned into closed revenue.`,
  },
  description:
    "Bring WhatsApp conversations, customer profiles, Kanban sales pipelines, approved campaigns, and automated Flows into one light, Swiss-grid workspace.",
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
    title: `${BRAND.name} — Every WhatsApp chat, turned into closed revenue.`,
    description:
      "Shared team inbox, visual ₹ sales pipelines, campaigns, and Flows built directly on the WhatsApp Cloud API with 0% markup.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — Every WhatsApp chat, turned into closed revenue.`,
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
      "WhatsApp CRM, shared inbox, customer profiles, Kanban pipelines, campaigns, and workflow automations.",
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
      <ZeroStoriesGrid />
      <ZeroBento />
      <ZeroClosingCta />
    </MarketingShell>
  );
}
