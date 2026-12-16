"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

import { DotMatrixCanvas, MagneticWrap } from "@/components/marketing/motion-primitives";
import { useLandingSession } from "@/hooks/use-landing-session";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";

export function ZeroClosingCta() {
  const { isAuthenticated } = useLandingSession();
  const authCta = resolveLandingAuthCta(isAuthenticated);

  return (
    <section className="relative overflow-hidden border-b border-[#E2E6ED] bg-white py-24 sm:py-32">
      {/* Subtle 60fps Yellow + Sky Blue cursor canvas backdrop */}
      <DotMatrixCanvas intensity="subtle" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(224,242,254,0.55) 0%, rgba(254,249,195,0.28) 45%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FDE047] bg-[#FEF9C3] px-3.5 py-1 font-mono text-xs font-semibold text-[#0E1116]">
          Built cleanly on Next.js, Supabase &amp; Meta Cloud API
        </span>

        <h2 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-[-0.04em] text-[#0E1116] sm:text-6xl">
          Own every customer conversation on WhatsApp.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
          One shared inbox, visual rupee pipelines, and compliant automations—without middleman
          message markups.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <MagneticWrap>
            <Link
              href={authCta.primaryHref}
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#FACC15] px-7 text-sm font-bold text-[#0E1116] ring-1 ring-[#EAB308] shadow-[0_14px_30px_-12px_rgba(234,179,8,0.55)] transition-colors duration-200 hover:bg-[#EAB308] focus-visible:ring-2 focus-visible:ring-[#0E1116] focus-visible:outline-none"
            >
              <span>
                {authCta.mode === "signedIn" ? "Open workspace dashboard" : "Start free workspace"}
              </span>
              <ArrowRight
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </MagneticWrap>

          <MagneticWrap strength={0.18}>
            <Link
              href="/demo"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#E2E6ED] bg-[#F5F6F8] px-6 text-sm font-semibold text-[#0E1116] transition-colors hover:border-[#38BDF8] hover:bg-[#E0F2FE] hover:text-[#0369A1]"
            >
              <Play className="size-3.5 fill-current" aria-hidden="true" />
              <span>Try interactive demo</span>
            </Link>
          </MagneticWrap>
        </div>
      </div>
    </section>
  );
}
