"use client";

import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

import { HeroHalftoneCanvas } from "@/components/brand/zest-graphics";
import { MagneticWrap } from "@/components/marketing/motion-primitives";
import { useLandingSession } from "@/hooks/use-landing-session";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";

export function ZeroClosingCta() {
  const { isAuthenticated } = useLandingSession();
  const authCta = resolveLandingAuthCta(isAuthenticated);

  return (
    <section className="relative overflow-hidden border-b border-[#E2E6ED] bg-white py-24 sm:py-32">
      <HeroHalftoneCanvas variant="closing" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(224,242,254,0.48) 0%, rgba(254,249,195,0.28) 45%, transparent 75%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 text-center sm:px-6 lg:px-8">
        <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3.5 py-1 font-mono text-xs font-semibold text-[#0369A1]">
          Organized WhatsApp CRM for your team
        </span>

        <h2 className="mx-auto mt-6 max-w-3xl text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.04] font-bold tracking-[-0.04em] text-[#0E1116]">
          Make every conversation count.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
          Shared team inbox, customer history, sales pipelines, and eligible follow-ups in one
          workspace.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <MagneticWrap>
            <Link
              href={authCta.primaryHref}
              className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#FACC15] px-7 text-sm font-bold text-[#0E1116] ring-1 ring-[#EAB308] shadow-[0_14px_30px_-12px_rgba(234,179,8,0.55)] transition-colors duration-150 hover:bg-[#EAB308] focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
            >
              <span>
                {authCta.mode === "signedIn" ? "Open dashboard" : "Get started"}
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
              <Play className="size-3.5 fill-current text-[#0369A1]" aria-hidden="true" />
              <span>Explore demo</span>
            </Link>
          </MagneticWrap>
        </div>
      </div>
    </section>
  );
}
