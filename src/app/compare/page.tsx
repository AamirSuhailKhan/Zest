import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { MarketingShell } from "@/components/marketing/marketing-shell";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { COMPARISON_DATE, COMPARISON_ROWS } from "@/lib/commercial/catalogs";
import { COMPETITOR_BENCHMARKS } from "@/lib/commercial/competitor-benchmarks";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Compare WhatsApp CRM Options",
  description:
    "How Zest's customer-owned WhatsApp Cloud API architecture compares against typical message-markup platforms.",
  alternates: { canonical: "/compare" },
  robots: { index: true, follow: true },
};

export default function ComparePage() {
  return (
    <MarketingShell>
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <Badge variant="default" className="mb-3">
          Architectural Overview · {COMPARISON_DATE}
        </Badge>
        <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
          Own your Meta API connection—without per-message middleman markups.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
          Many hosted WhatsApp tools bundle messaging markups, proprietary lock-in, or per-seat AI
          fees. Here is how Zest&apos;s architecture approaches those trade-offs transparently.
        </p>

        <div className="mt-10 overflow-x-auto rounded-2xl border border-border bg-surface">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-muted/60 text-xs font-semibold tracking-wider text-text-tertiary uppercase">
                <th scope="col" className="px-5 py-4">
                  Capability
                </th>
                <th scope="col" className="px-5 py-4 text-primary">
                  Zest (Direct Cloud API Model)
                </th>
                <th scope="col" className="px-5 py-4">
                  Typical Markup Resellers
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.capability}>
                  <th scope="row" className="px-5 py-4 font-semibold text-foreground">
                    {row.capability}
                  </th>
                  <td className="px-5 py-4 text-foreground">{row.zest}</td>
                  <td className="px-5 py-4 text-text-secondary">{row.typicalResellers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-text-tertiary">
          Comparison reviewed as of {COMPARISON_DATE}. Specific third-party providers (such as
          WATI, AiSensy, Interakt, or Gallabox) vary by active plan tier and region—always verify
          current external vendor terms directly before purchasing.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {COMPETITOR_BENCHMARKS.map((comp) => (
            <Link
              key={comp.slug}
              href={`/compare/${comp.slug}`}
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}
            >
              <span>Zest vs {comp.name}</span>
              <ArrowRight className="size-3" aria-hidden="true" />
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/calculator" className={cn(buttonVariants({ size: "lg" }), "gap-2")}>
            <span>Open TCO Savings Calculator</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/pricing" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
            See INR pricing
          </Link>
        </div>
      </div>
    </MarketingShell>
  );
}
