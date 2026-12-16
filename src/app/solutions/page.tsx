import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { MarketingShell } from "@/components/marketing/marketing-shell";
import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";

export const metadata: Metadata = {
  title: "Industry Solutions",
  description:
    "WhatsApp CRM workflows tailored for Indian real estate teams, coaching institutes, digital agencies, e-commerce brands, and local service businesses.",
  alternates: { canonical: "/solutions" },
  robots: { index: true, follow: true },
};

export default function SolutionsIndexPage() {
  return (
    <MarketingShell>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            Industry Solutions
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
            How growing Indian teams turn WhatsApp chats into structured sales.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">
            Explore dedicated workflows built around how real estate desks, education counsellors,
            agencies, retailers, and clinics manage high-intent customer enquiries.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS_CATALOG.map((vertical) => (
            <Link
              key={vertical.slug}
              href={`/solutions/${vertical.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/40"
            >
              <div>
                <p className="text-xs font-semibold text-primary uppercase">
                  {vertical.shortLabel}
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold text-foreground">
                  {vertical.headline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {vertical.summary}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                <span>View workflow</span>
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </MarketingShell>
  );
}
