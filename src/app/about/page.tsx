import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

import { MarketingShell } from "@/components/marketing/marketing-shell";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Zest",
  description:
    "How Zest is building a calm, transparent WhatsApp CRM powered directly by the official WhatsApp Cloud API.",
  alternates: { canonical: "/about" },
  robots: { index: true, follow: true },
};

export default function AboutPage() {
  return (
    <MarketingShell>
      <div className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 sm:py-24">
        <div>
          <Badge variant="default" className="mb-4">
            About Zest
          </Badge>
          <h1 className="font-serif text-4xl font-normal tracking-tight text-foreground sm:text-6xl">
            Better conversations{" "}
            <span className="italic text-[#105641] dark:text-[#BDF9B5]">
              change the way businesses grow.
            </span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
            Businesses across India close deals, book site visits, confirm coaching admissions, and
            serve repeat buyers on WhatsApp every single day—yet most teams still juggle chats on
            personal phones without shared visibility or pipeline discipline.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-foreground">Built for Direct Control</h2>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              Zest pairs a warm editorial interface with Meta&apos;s official WhatsApp Cloud API so
              organizations own their contacts, conversations, and Meta billing directly without
              hidden per-message surcharges.
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-foreground">Honest Software Principles</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-text-secondary">
              {[
                "Real Supabase Postgres tenancy and encrypted credentials.",
                "Optional customer-owned AI keys with human takeover.",
                "Open MIT software heritage preserved cleanly.",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#105641] dark:text-[#BDF9B5]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-3xl bg-[#071F19] p-8 text-[#F6F5EF] sm:p-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#BDF9B5] uppercase">
                <ShieldCheck className="size-4" />
                <span>Self-Guided Exploration</span>
              </p>
              <h2 className="mt-2 font-serif text-3xl text-white">
                Experience the Zest workflow yourself.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/demo"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "min-h-[44px] gap-2 rounded-full bg-[#BDF9B5] px-5 text-[#071F19] hover:bg-[#A4F39B]",
                )}
              >
                <span>Open interactive demo</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </MarketingShell>
  );
}
