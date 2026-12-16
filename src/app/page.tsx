import type { Metadata } from "next";

import { CapabilityShowcases } from "@/components/marketing/capability-showcases";
import { HeroJourneyShowcase } from "@/components/marketing/hero-journey";
import { MarketingShell } from "@/components/marketing/marketing-shell";
import { ProblemAndStoryTour } from "@/components/marketing/problem-and-tour";
import { SolutionsTrustAndFaq } from "@/components/marketing/solutions-trust-faq";
import { BRAND } from "@/lib/brand";
import { resolveSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: {
    absolute: `${BRAND.name} — WhatsApp CRM & Shared Inbox for Growing Businesses`,
  },
  description:
    "Bring WhatsApp customer enquiries, shared team inbox, visual sales pipelines, approved campaigns, and calm follow-ups into one workspace built on the official Cloud API.",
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
    title: `${BRAND.name} — Every conversation is an opportunity`,
    description:
      "WhatsApp CRM for Indian businesses & growing teams — shared inbox, sales pipeline, campaigns & workflows.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — WhatsApp CRM & Shared Inbox`,
    description:
      "Shared team inbox, visual sales pipeline, and calm follow-up automation on Meta's official Cloud API.",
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
      "WhatsApp CRM platform uniting shared team inbox, contacts, sales pipelines, approved broadcasts, and workflows on the official WhatsApp Cloud API.",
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
      <HeroJourneyShowcase />
      <ProblemAndStoryTour />
      <CapabilityShowcases />
      <SolutionsTrustAndFaq />
    </MarketingShell>
  );
}
