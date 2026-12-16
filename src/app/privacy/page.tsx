import type { Metadata } from "next";
import { MarketingShell } from "@/components/marketing/marketing-shell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Zest handles workspace credentials, customer contacts, and privacy controls.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <MarketingShell>
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6 sm:py-20">
        <h1 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
          Privacy &amp; Customer Data Practices
        </h1>
        <p className="text-sm leading-relaxed text-text-secondary">
          Zest is built on a Supabase PostgreSQL backend where contacts, conversations, and deal
          records belong to the workspace owner&apos;s organization and are protected with
          row-level database policies and private media buckets.
        </p>
        <section className="space-y-2 rounded-2xl border border-border bg-surface p-6 text-sm text-text-secondary">
          <h2 className="text-base font-semibold text-foreground">API Credentials &amp; Keys</h2>
          <p>
            WhatsApp Cloud API access tokens and optional AI provider keys are encrypted server-side
            using AES-256-GCM before storage and are never returned in plaintext inside browser API
            responses.
          </p>
        </section>
        <section className="space-y-2 rounded-2xl border border-border bg-surface p-6 text-sm text-text-secondary">
          <h2 className="text-base font-semibold text-foreground">Interactive Public Demo</h2>
          <p>
            The public sandbox at /demo executes solely on synthetic fictional examples inside your
            browser memory and never stores personal messages or connects to external tenant
            databases.
          </p>
        </section>
      </div>
    </MarketingShell>
  );
}
