import type { Metadata } from "next";
import { InteractiveDemoClient } from "@/components/marketing/interactive-demo-client";
import { MarketingShell } from "@/components/marketing/marketing-shell";

export const metadata: Metadata = {
  title: "Interactive Demo",
  description:
    "Try Zest's shared inbox, sales pipeline, and follow-up automation right in your browser with example business data—no signup needed.",
  alternates: { canonical: "/demo" },
  robots: { index: true, follow: true },
};

export default function DemoPage() {
  return (
    <MarketingShell>
      <InteractiveDemoClient />
    </MarketingShell>
  );
}
