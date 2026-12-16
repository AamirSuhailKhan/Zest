import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertCircle, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";

import { MarketingShell } from "@/components/marketing/marketing-shell";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getSolutionBySlug, SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return SOLUTIONS_CATALOG.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) return { title: "Solution Not Found" };

  return {
    title: `${solution.shortLabel} WhatsApp CRM`,
    description: solution.summary,
    alternates: { canonical: `/solutions/${solution.slug}` },
    robots: { index: true, follow: true },
  };
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) notFound();

  return (
    <MarketingShell>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.9fr]">
          <div>
            <Badge variant="default" className="mb-4">
              {solution.shortLabel} · {solution.audience}
            </Badge>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
              {solution.headline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
              {solution.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/demo"
                className={cn(buttonVariants({ size: "lg" }), "min-h-[46px] gap-2 px-5")}
              >
                <span>Explore interactive demo</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/pricing"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "min-h-[46px] px-5",
                )}
              >
                View INR plans
              </Link>
            </div>
          </div>

          {/* Sample industry enquiry card */}
          <div className="rounded-2xl border border-border bg-surface p-6 shadow-soft-2">
            <div className="flex items-center justify-between border-b border-border pb-3 text-xs">
              <span className="font-semibold text-foreground">
                Sample Enquiry (Synthetic Preview)
              </span>
              <Badge variant="outline">{solution.sampleEnquiry.tag}</Badge>
            </div>

            <div className="mt-4 rounded-xl bg-surface-muted p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">
                  {solution.sampleEnquiry.customerName}
                </span>
                <span className="inline-flex items-center gap-1 text-status-good">
                  <MessageCircle className="size-3.5" aria-hidden="true" />
                  WhatsApp
                </span>
              </div>
              <p className="mt-2 text-sm text-foreground">{solution.sampleEnquiry.message}</p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl border border-border bg-background p-3">
                <span className="text-text-tertiary">Pipeline stage</span>
                <p className="mt-1 font-semibold text-foreground">
                  {solution.sampleEnquiry.pipelineStage}
                </p>
              </div>
              <div className="rounded-xl border border-border bg-background p-3">
                <span className="text-text-tertiary">Deal value</span>
                <p className="mt-1 font-mono font-semibold text-primary tabular-nums">
                  {solution.sampleEnquiry.dealValueInr}
                </p>
              </div>
            </div>

            <div className="mt-3 rounded-xl border border-primary/20 bg-primary-soft/50 p-3 text-xs text-foreground">
              <span className="font-semibold text-primary">Next step:</span>{" "}
              {solution.sampleEnquiry.followUpNote}
            </div>
          </div>
        </div>

        {/* Pain points vs Workflow */}
        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface-muted/60 p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Common WhatsApp bottlenecks in {solution.shortLabel.toLowerCase()}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-text-secondary">
              {solution.painPoints.map((pain) => (
                <li key={pain} className="flex items-start gap-2.5">
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
                  <span>{pain}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-foreground">
              How Zest streamlines the team workflow
            </h2>
            <div className="mt-5 space-y-4">
              {solution.workflowSteps.map((step) => (
                <div key={step.step} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-status-good" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-foreground">{step.step}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-text-secondary">
                      {step.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </MarketingShell>
  );
}
