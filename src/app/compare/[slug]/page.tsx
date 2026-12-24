import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { MarketingShell } from "@/components/marketing/marketing-shell";
import { TcoCalculator } from "@/components/marketing/tco-calculator";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  BENCHMARK_VERIFIED_DATE,
  COMPETITOR_BENCHMARKS,
  getCompetitorBySlug,
} from "@/lib/commercial/competitor-benchmarks";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return COMPETITOR_BENCHMARKS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const comp = getCompetitorBySlug(slug);
  if (!comp) return { title: "Compare" };
  return {
    title: `Zest vs ${comp.name} — Oct-2026 Pricing & Markup Comparison`,
    description: `Compare Zest (0% Meta markup) against ${comp.name}: ${comp.publishedSummary}.`,
    alternates: { canonical: `/compare/${comp.slug}` },
    robots: { index: true, follow: true },
  };
}

export default async function CompetitorComparePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const comp = getCompetitorBySlug(slug);
  if (!comp) notFound();

  return (
    <MarketingShell>
      <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="space-y-3">
          <Badge variant="default">Rates verified {BENCHMARK_VERIFIED_DATE}</Badge>
          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
            Zest vs {comp.name}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-text-secondary">
            {comp.tagline}. {comp.publishedSummary}.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-muted/60 text-xs font-semibold tracking-wider text-text-tertiary uppercase">
                <th className="px-5 py-4">Capability</th>
                <th className="px-5 py-4 text-primary">Zest (0% Markup)</th>
                <th className="px-5 py-4">{comp.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {comp.highlights.map((row) => (
                <tr key={row.capability}>
                  <th className="px-5 py-4 font-semibold text-foreground">{row.capability}</th>
                  <td className="px-5 py-4 text-foreground">{row.zest}</td>
                  <td className="px-5 py-4 text-text-secondary">{row.competitor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="text-xs leading-relaxed text-text-tertiary">{comp.caveat}</p>

        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            Run your own Oct-2026 numbers
          </h2>
          <Suspense fallback={<div className="h-48 rounded-2xl border border-border bg-surface" />}>
            <TcoCalculator compact />
          </Suspense>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link href="/signup?plan=growth" className={cn(buttonVariants({ size: "lg" }), "gap-2")}>
            <span>Start 14-day free trial</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <Link href="/settings/switch" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
            View Zest Switch checklist
          </Link>
        </div>
      </div>
    </MarketingShell>
  );
}
