import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ZestLogo } from "@/components/brand/zest-logo";
import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";

export function ZestFooter() {
  const year = new Date().getUTCFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Bold closing brand row */}
        <div className="grid gap-10 border-b border-border pb-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm space-y-4">
            <ZestLogo size="lg" />
            <p className="text-sm leading-relaxed text-text-secondary">
              Calm, fast WhatsApp CRM built for Indian SMBs and customer teams—uniting shared
              inbox replies, customer history, sales pipelines, and automated follow-ups directly on
              Meta&apos;s Cloud API.
            </p>
            <p className="text-xs leading-relaxed text-text-tertiary">
              Zest branding is provisional. Meta WhatsApp Business API messaging charges are billed
              directly by Meta without Zest markups.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div className="space-y-3 text-sm">
              <p className="font-semibold text-foreground">Product</p>
              <ul className="space-y-2.5 text-text-secondary">
                <li>
                  <Link href="/#inbox-showcase" className="hover:text-foreground">
                    Shared Inbox
                  </Link>
                </li>
                <li>
                  <Link href="/#pipeline-showcase" className="hover:text-foreground">
                    Sales CRM
                  </Link>
                </li>
                <li>
                  <Link href="/#automation-showcase" className="hover:text-foreground">
                    Automations &amp; Flows
                  </Link>
                </li>
                <li>
                  <Link href="/#campaigns-showcase" className="hover:text-foreground">
                    Campaigns
                  </Link>
                </li>
                <li>
                  <Link href="/demo" className="inline-flex items-center gap-1 font-medium text-primary hover:underline">
                    <span>Interactive Demo</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-sm">
              <p className="font-semibold text-foreground">Solutions</p>
              <ul className="space-y-2.5 text-text-secondary">
                {SOLUTIONS_CATALOG.map((vertical) => (
                  <li key={vertical.slug}>
                    <Link href={`/solutions/${vertical.slug}`} className="hover:text-foreground">
                      {vertical.shortLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 text-sm">
              <p className="font-semibold text-foreground">Resources</p>
              <ul className="space-y-2.5 text-text-secondary">
                <li>
                  <Link href="/pricing" className="hover:text-foreground">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/help" className="hover:text-foreground">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/compare" className="hover:text-foreground">
                    Compare Tools
                  </Link>
                </li>
                <li>
                  <Link href="/concepts" className="hover:text-foreground">
                    Concept Prototypes
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-sm">
              <p className="font-semibold text-foreground">Company &amp; App</p>
              <ul className="space-y-2.5 text-text-secondary">
                <li>
                  <Link href="/login" className="hover:text-foreground">
                    Login
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:text-foreground">
                    Create Account
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-foreground">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-foreground">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-text-tertiary sm:flex-row sm:items-center">
          <p>© {year} Zest. Built on an MIT-licensed Next.js &amp; Supabase core.</p>
          <p>Provisional SaaS preview · Sandbox billing mode</p>
        </div>
      </div>
    </footer>
  );
}
