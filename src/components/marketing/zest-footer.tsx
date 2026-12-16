import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { ZestLogo } from "@/components/brand/zest-logo";
import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";

export function ZestFooter() {
  const year = new Date().getUTCFullYear();

  return (
    <footer className="relative overflow-hidden bg-[#F5F6F8] text-[#0E1116]">
      <div className="mx-auto max-w-[1280px] px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid gap-12 border-b border-[#E2E6ED] pb-14 lg:grid-cols-[1.35fr_2fr]">
          <div className="max-w-sm space-y-4">
            <ZestLogo size="lg" />
            <p className="text-sm leading-relaxed text-[#4B5563]">
              WhatsApp CRM, shared team inbox, Kanban pipelines, and automated Flows built directly
              on Meta&apos;s official Cloud API.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#EFF6FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#0369A1]">
              <span className="size-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              <span>Cloud API Direct · Sandbox Billing Mode</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div className="space-y-3 text-sm">
              <p className="font-mono text-xs font-bold tracking-wider text-[#0E1116] uppercase">
                Platform
              </p>
              <ul className="space-y-2.5 text-[#4B5563]">
                <li>
                  <Link href="/#workbench" className="hover:text-[#0E1116]">
                    01 · Shared Inbox
                  </Link>
                </li>
                <li>
                  <Link href="/#pillars" className="hover:text-[#0E1116]">
                    02 · Contacts &amp; Pipelines
                  </Link>
                </li>
                <li>
                  <Link href="/#workbench" className="hover:text-[#0E1116]">
                    03 · Campaigns &amp; Flows
                  </Link>
                </li>
                <li>
                  <Link href="/#pillars" className="hover:text-[#0E1116]">
                    04 · Cloud API &amp; MCP
                  </Link>
                </li>
                <li>
                  <Link
                    href="/demo"
                    className="inline-flex items-center gap-1 font-semibold text-[#0369A1] hover:underline"
                  >
                    <span>Interactive Demo</span>
                    <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-sm">
              <p className="font-mono text-xs font-bold tracking-wider text-[#0E1116] uppercase">
                Solutions
              </p>
              <ul className="space-y-2.5 text-[#4B5563]">
                {SOLUTIONS_CATALOG.map((vertical) => (
                  <li key={vertical.slug}>
                    <Link href={`/solutions/${vertical.slug}`} className="hover:text-[#0E1116]">
                      {vertical.shortLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 text-sm">
              <p className="font-mono text-xs font-bold tracking-wider text-[#0E1116] uppercase">
                Resources
              </p>
              <ul className="space-y-2.5 text-[#4B5563]">
                <li>
                  <Link href="/pricing" className="hover:text-[#0E1116]">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="/help" className="hover:text-[#0E1116]">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="/compare" className="hover:text-[#0E1116]">
                    Compare Resellers
                  </Link>
                </li>
                <li>
                  <Link href="/concepts" className="hover:text-[#0E1116]">
                    Studio Archive
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 text-sm">
              <p className="font-mono text-xs font-bold tracking-wider text-[#0E1116] uppercase">
                Company
              </p>
              <ul className="space-y-2.5 text-[#4B5563]">
                <li>
                  <Link href="/about" className="hover:text-[#0E1116]">
                    About Zest
                  </Link>
                </li>
                <li>
                  <Link href="/login" className="hover:text-[#0E1116]">
                    Login
                  </Link>
                </li>
                <li>
                  <Link href="/signup" className="hover:text-[#0E1116]">
                    Get started
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-[#0E1116]">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-[#0E1116]">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#0E1116]">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 font-mono text-xs text-[#8A94A6] sm:flex-row sm:items-center">
          <p>© {year} Zest · Built atop MIT-licensed Next.js &amp; Supabase open core (Arnas Donauskas).</p>
          <p>Zero per-message markup · Direct Meta Cloud API</p>
        </div>

        {/* Oversized subtle low-contrast architectural wordmark along bottom edge */}
        <div
          aria-hidden="true"
          className="mt-10 select-none overflow-hidden text-center text-[clamp(4.5rem,18vw,13rem)] leading-[0.82] font-extrabold tracking-[-0.06em] text-[#0E1116]/[0.045]"
        >
          ZEST
        </div>
      </div>
    </footer>
  );
}
