import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, PlayCircle } from "lucide-react";

import { MarketingShell } from "@/components/marketing/marketing-shell";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact & Walkthroughs",
  description:
    "Explore the Zest interactive sandbox, onboarding help center, or create your workspace.",
  alternates: { canonical: "/contact" },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  return (
    <MarketingShell>
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-20">
        <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-foreground">
          Try Zest yourself before booking a call.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
          Rather than gating features behind forced sales demos, our full interactive sandbox and
          setup guides are open immediately.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <PlayCircle className="size-6 text-primary" aria-hidden="true" />
            <h2 className="mt-4 font-display text-xl font-semibold text-foreground">
              Self-Guided Product Sandbox
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Test inbox filtering, deal movement, and automation simulation with fictional sample
              Indian SMB records.
            </p>
            <Link href="/demo" className={cn(buttonVariants({ size: "sm" }), "mt-5 gap-1.5")}>
              <span>Launch sandbox</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-6">
            <BookOpen className="size-6 text-primary" aria-hidden="true" />
            <h2 className="mt-4 font-display text-xl font-semibold text-foreground">
              Setup &amp; Troubleshooting Docs
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Step-by-step Meta Cloud API pairing, template setup, and Supabase database repair
              instructions.
            </p>
            <Link
              href="/help"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "mt-5 gap-1.5")}
            >
              <span>Open Help Center</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </MarketingShell>
  );
}
