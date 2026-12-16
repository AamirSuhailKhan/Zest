import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ZestLogo } from "@/components/brand/zest-logo";
import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";

export function ZestFooter() {
  const year = new Date().getUTCFullYear();

  return (
    <footer className="bg-[#071F19] text-[#F6F5EF]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 border-b border-white/10 pb-12 lg:grid-cols-[1.35fr_2fr]">
          <div className="max-w-sm space-y-4">
            <ZestLogo size="lg" tone="inverse" />
            <p className="text-sm leading-relaxed text-[#B6C7BE]">
              Customer relationship management, shared WhatsApp team inbox, sales pipelines, and
              automated follow-ups—built cleanly on Meta&apos;s official Cloud API.
            </p>
            <p className="text-xs leading-relaxed text-[#829B8E]">
              Provisional Zest identity. Official Meta WhatsApp Business Platform per-message rates
              apply directly on your account without third-party markups.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div className="space-y-3 text-sm">
              <p className="font-semibold text-[#BDF9B5]">Platform</p>
              <ul className="space-y-2.5 text-[#D8E1D8]">
                <li>
                  <Link href="/#platform-architecture" className="hover:text-[#BDF9B5]">
                    Architecture
                  </Link>
                </li>
                <li>
                  <Link href="/#feature-tabs" className="hover:text-[#BDF9B5]">
                    Shared Inbox
                  </Link>
                </li>
                <li>
                  <Link href="/#feature-tabs" className="hover:text-[#BDF9B5]">
                    Sales CRM
                  </Link>
                </li>
                <li>
                  <Link href="/#feature-tabs" className="hover:text-[#BDF9B5]">
                    Automations &amp; Flows
                  </Link>
                </li>
                <li>
                  <Link
                    href="/demo"
                    className="inline-flex items-center gap-1 font-medium text-[#BDF9B5] hover:underline"
                  >
                    <span>Interactive Demo</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-sm">
              <p className="font-semibold text-[#BDF9B5]">Solutions</p>
              <ul className="space-y-2.5 text-[#D8E1D8]">
                {SOLUTIONS_CATALOG.map((vertical) => (
                  <li key={vertical.slug}>
                    <Link href={`/solutions/${vertical.slug}`} className="hover:text-[#BDF9B5]">
                      {vertical.shortLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 text-sm">
              <p className="font-semibold text-[#BDF9B5]">Resources</p>
              <ul className="space-y-2.5 text-[#D8E1D8]">
                <li>
                  <Link href="/pricing" className="hover:text-[#BDF9B5]">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/help" className="hover:text-[#BDF9B5]">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/compare" className="hover:text-[#BDF9B5]">
                    Compare Tools
                  </Link>
                </li>
                <li>
                  <Link href="/concepts" className="hover:text-[#BDF9B5]">
                    Studio Concepts
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-sm">
              <p className="font-semibold text-[#BDF9B5]">Company</p>
              <ul className="space-y-2.5 text-[#D8E1D8]">
                <li>
                  <Link href="/about" className="hover:text-[#BDF9B5]">
                    About Zest
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-[#BDF9B5]">
                    Login
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:text-[#BDF9B5]">
                    Get started
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-[#BDF9B5]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[#BDF9B5]">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#BDF9B5]">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 text-xs text-[#829B8E] sm:flex-row sm:items-center">
          <p>© {year} Zest. Built atop an MIT-licensed Next.js &amp; Supabase foundation.</p>
          <p>Midnight Emerald Edition · Sandbox Billing Mode</p>
        </div>
      </div>
    </footer>
  );
}
