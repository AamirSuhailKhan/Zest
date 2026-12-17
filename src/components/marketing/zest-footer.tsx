import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PixelTransitionStrip } from "@/components/brand/zest-graphics";
import { ZestLogo } from "@/components/brand/zest-logo";
import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";

export function ZestFooter() {
  const year = new Date().getUTCFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#E2E6ED] bg-[#F5F6F8]/85 text-[#0E1116]">
      <div className="mx-auto max-w-[1280px] px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="grid gap-12 border-b border-[#E2E6ED] pb-14 lg:grid-cols-[1.35fr_2fr]">
          <div className="max-w-sm space-y-4">
            <Link
              href="/"
              aria-label="Go to Zest homepage"
              className="inline-flex w-fit items-center rounded-md focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:outline-none"
            >
              <ZestLogo size="lg" />
            </Link>
            <p className="text-sm leading-relaxed text-[#4B5563]">
              Shared WhatsApp team inbox, organized buyer records, visual sales pipelines, and
              automated follow-ups connected via the official WhatsApp Cloud API.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3 py-1 font-mono text-[11px] font-semibold text-[#0369A1]">
              <span className="size-2 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              <span>Early-Access Validation Pricing · Billing Off</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div className="space-y-3 text-sm">
              <p className="font-mono text-xs font-bold tracking-wider text-[#0E1116] uppercase">
                Product
              </p>
              <ul className="space-y-2.5 text-[#4B5563]">
                <li>
                  <Link href="/#connect" className="hover:text-[#0E1116]">
                    01 · Connect Inbox
                  </Link>
                </li>
                <li>
                  <Link href="/#organize" className="hover:text-[#0E1116]">
                    02 · Organize CRM
                  </Link>
                </li>
                <li>
                  <Link href="/#convert" className="hover:text-[#0E1116]">
                    03 · Convert Pipelines
                  </Link>
                </li>
                <li>
                  <Link href="/#automate" className="hover:text-[#0E1116]">
                    04 · Automate Flows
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
                    Help &amp; Setup
                  </Link>
                </li>
                <li>
                  <Link href="/compare" className="hover:text-[#0E1116]">
                    Compare Tools
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#0E1116]">
                    About Zest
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
                  <Link href="/contact" className="hover:text-[#0E1116]">
                    Contact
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
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-6 font-mono text-xs text-[#64748B] sm:flex-row sm:items-center">
          <p>© {year} Zest · Open MIT core notice preserved (Arnas Donauskas).</p>
          <p>Official WhatsApp Cloud API · Provisional Brand</p>
        </div>

        {/* Original pixelated/halftone closing graphic horizon */}
        <PixelTransitionStrip density="medium" className="mt-8 opacity-85" />
      </div>
    </footer>
  );
}
