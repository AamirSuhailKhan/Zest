import type { Metadata } from "next";
import { InteractiveDemoClient } from "@/components/marketing/interactive-demo-client";
import { MarketingShell } from "@/components/marketing/marketing-shell";

export const metadata: Metadata = {
  title: "Interactive Demo",
  description:
    "Explore Zest's shared inbox, Kanban pipeline, and rule automations live using synthetic sample data without signup or WhatsApp credentials.",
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
