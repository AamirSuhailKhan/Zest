import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Database, KeyRound, MessageCircle, ShieldCheck } from "lucide-react";

import { MarketingShell } from "@/components/marketing/marketing-shell";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { BILLING_TRANSPARENCY } from "@/lib/commercial/plans";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Help & Setup Center",
  description:
    "Step-by-step guides for connecting WhatsApp Business Cloud API, inviting team members, understanding Meta pricing, and running Supabase database setup.",
  alternates: { canonical: "/help" },
  robots: { index: true, follow: true },
};

export default function HelpPage() {
  return (
    <MarketingShell>
      <div className="mx-auto max-w-4xl space-y-12 px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <div>
          <Badge variant="default" className="mb-3">
            Help &amp; Setup Documentation
          </Badge>
          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-foreground">
            Get started smoothly with Zest.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-text-secondary">
            Practical answers for setting up your WhatsApp Business Cloud API connection, team
            roles, templates, and self-hosted database migrations.
          </p>
        </div>

        {/* 1. Quick onboarding overview */}
        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">
            <MessageCircle className="size-4" aria-hidden="true" />
            <span>1. Connecting Official WhatsApp Cloud API</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
            What you need from Meta for Developers
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-text-secondary">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-status-good" aria-hidden="true" />
              <span>
                <strong className="text-foreground">Phone Number ID &amp; WABA ID:</strong> Found inside
                Meta for Developers → WhatsApp → API Setup. You can test first using Meta&apos;s
                free test phone number.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-status-good" aria-hidden="true" />
              <span>
                <strong className="text-foreground">Access Token &amp; Webhook Verify Token:</strong>{" "}
                Save credentials inside <strong className="text-foreground">Settings → WhatsApp</strong>.
                Tokens are encrypted server-side using AES-256-GCM before database storage.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-status-good" aria-hidden="true" />
              <span>
                <strong className="text-foreground">Existing WhatsApp Number Rule:</strong> To move an
                existing mobile number onto Cloud API, Meta requires unregistering it from the
                standard WhatsApp Business mobile app first (or following Meta Cloud API onboarding
                steps).
              </span>
            </li>
          </ul>
        </section>

        {/* 2. Meta billing & 24h window */}
        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">
            <ShieldCheck className="size-4" aria-hidden="true" />
            <span>2. Messaging Windows &amp; Meta Pricing Rules</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
            How the 24-hour customer window works
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
            When a customer sends your business a WhatsApp message, a 24-hour free-form service
            window opens. Once 24 hours pass without another customer reply, Zest automatically
            switches the chat composer to approved Meta template mode so your business stays
            compliant.
          </p>
          <p className="mt-3 rounded-xl border border-border bg-background p-4 text-xs leading-relaxed text-text-secondary">
            {BILLING_TRANSPARENCY.metaCharges}
          </p>
        </section>

        {/* 3. Self-hosted / Supabase database setup (#database-setup) */}
        <section
          id="database-setup"
          className="scroll-mt-24 rounded-2xl border border-border bg-surface p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">
            <Database className="size-4" aria-hidden="true" />
            <span>3. Supabase Database Setup &amp; Repair</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
            Resolving missing table or permission errors on a new database
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
            If the workspace shows <code className="rounded bg-surface-muted px-1.5 py-0.5 text-xs">PGRST205</code> or{" "}
            <code className="rounded bg-surface-muted px-1.5 py-0.5 text-xs">Could not find the table &apos;public.profiles&apos;</code>,
            your Supabase project has not received the repository&apos;s SQL migrations yet. Run these
            non-destructive commands from the project root:
          </p>
          <pre className="mt-4 overflow-x-auto rounded-xl border border-border bg-surface-muted p-4 font-mono text-xs leading-relaxed text-foreground">
{`npx.cmd supabase login
npx.cmd supabase link --project-ref <your-project-ref>
npx.cmd supabase migration list --remote
npx.cmd supabase db push --remote --dry-run
npx.cmd supabase db push --remote
npm.cmd run db:check`}
          </pre>
        </section>

        {/* 4. Optional AI */}
        <section className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">
            <KeyRound className="size-4" aria-hidden="true" />
            <span>4. Optional AI Account &amp; Interactive Demo</span>
          </div>
          <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
            Explore Zest before connecting WhatsApp or AI accounts
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
            You do not need WhatsApp tokens or an AI account to preview how Zest works. Open our
            interactive browser demo anytime.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/demo" className={cn(buttonVariants({ size: "sm" }), "gap-1.5")}>
              <span>Open interactive demo</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
            <Link href="/pricing" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
              View workspace plans
            </Link>
          </div>
        </section>
      </div>
    </MarketingShell>
  );
}
