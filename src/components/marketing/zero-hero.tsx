"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  GitBranch,
  Inbox,
  Kanban,
  Play,
} from "lucide-react";

import {
  HeroConversationSculpture,
  HeroHalftoneCanvas,
} from "@/components/brand/zest-graphics";
import {
  MagneticWrap,
  MaskedLineReveal,
} from "@/components/marketing/motion-primitives";
import { useLandingSession } from "@/hooks/use-landing-session";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";
import { EASING, SPRING, useReducedMotion } from "@/lib/motion";

export function ZeroHero() {
  const reducedMotion = useReducedMotion();
  const { isAuthenticated } = useLandingSession();
  const authCta = resolveLandingAuthCta(isAuthenticated);

  return (
    <section className="relative overflow-hidden bg-[#F5F6F8] pt-8 pb-8 sm:pt-12 sm:pb-10">
      {/* Flanking Yellow Halftone Waves & Ice Blue Center Corona */}
      <HeroHalftoneCanvas variant="hero" />

      {/* Subtle architectural Swiss grid framing rails */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[1280px] -translate-x-1/2 border-x border-[#E2E6ED]/65 xl:block"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Stack */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASING.emphasizedOut }}
            className="inline-flex justify-center"
          >
            <Link
              href="/pricing"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#BAE6FD] bg-white px-3.5 py-1 text-xs font-medium text-[#0E1116] shadow-[0_2px_10px_-4px_rgba(14,17,22,0.08)] transition-colors hover:border-[#38BDF8]"
            >
              <span className="inline-flex items-center rounded-full bg-[#E0F2FE] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0369A1]">
                WhatsApp CRM
              </span>
              <span className="text-[#4B5563]">
                Built for growing Indian businesses · From ₹299/mo
              </span>
              <ArrowRight
                className="size-3.5 text-[#0369A1] transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </motion.div>

          {/* Oversized Geometric Typography (up to 104px on large screens) */}
          <h1 className="mt-6 text-[clamp(2.5rem,6.3vw,6.4rem)] leading-[0.98] font-bold tracking-[-0.045em] text-[#0E1116]">
            <MaskedLineReveal
              lines={["From first hello", "to closed deal."]}
              className="items-center"
            />
          </h1>

          {/* Plain SMB-Friendly Supporting Copy */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.16, ease: EASING.emphasizedOut }}
            className="mx-auto mt-5 max-w-2xl text-[17px] leading-relaxed text-[#4B5563] sm:text-[19px]"
          >
            Manage WhatsApp conversations, organize your customers, track sales and automate
            follow-ups — all from one workspace.
          </motion.p>

          {/* Dual Auth-Aware CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.24, ease: EASING.emphasizedOut }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <MagneticWrap>
              <Link
                href={authCta.primaryHref}
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#FACC15] px-7 text-sm font-bold text-[#0E1116] ring-1 ring-[#EAB308] shadow-[0_12px_28px_-10px_rgba(234,179,8,0.5)] transition-colors duration-150 hover:bg-[#EAB308] focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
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
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#E2E6ED] bg-white px-6 text-sm font-semibold text-[#0E1116] shadow-xs transition-colors hover:border-[#38BDF8] hover:bg-[#E0F2FE] hover:text-[#0369A1] focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
              >
                <Play className="size-3.5 fill-current text-[#0369A1]" aria-hidden="true" />
                <span>Explore demo</span>
              </Link>
            </MagneticWrap>
          </motion.div>
        </div>

        {/* Art-Directed Sculptural Stage: Asymmetric Floating Notifications + Core Object */}
        <div className="relative mx-auto mt-10 flex max-w-5xl flex-col items-center justify-center gap-5 py-2 md:min-h-[260px] md:flex-row md:py-4">
          {/* Left Floating CRM Notification Pill */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: -20, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ ...SPRING.soft, delay: 0.3 }}
            className="w-full max-w-[300px] md:absolute md:top-6 md:left-0 lg:left-4"
          >
            <div className="flex items-start gap-3 rounded-2xl border border-[#E2E6ED] bg-white/95 p-3.5 shadow-[0_16px_36px_-14px_rgba(14,17,22,0.12)] backdrop-blur-sm">
              <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0369A1]">
                <Inbox className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 text-left">
                <p className="truncate text-xs font-bold text-[#0E1116]">
                  Rohan asked about Whitefield 3BHK
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#4B5563]">
                  <span className="size-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                  <span>Assigned to Ananya · Just now</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Central Dimensional Zest Conversation Core */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.22, ease: EASING.emphasizedOut }}
            className="relative z-10"
          >
            <HeroConversationSculpture />
          </motion.div>

          {/* Right Floating Notification Pills */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, x: 20, y: 12 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ ...SPRING.soft, delay: 0.38 }}
            className="flex w-full max-w-[300px] flex-col gap-3 md:absolute md:right-0 md:bottom-4 lg:right-4"
          >
            <div className="flex items-start gap-3 rounded-2xl border border-[#FDE047] bg-white/95 p-3.5 shadow-[0_16px_36px_-14px_rgba(14,17,22,0.12)] backdrop-blur-sm">
              <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#0E1116] ring-1 ring-[#FDE047]">
                <Kanban className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 text-left">
                <p className="truncate text-xs font-bold text-[#0E1116]">
                  Site Visit moved to Scheduled
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[11px] text-[#4B5563]">
                  <span className="size-1.5 rounded-full bg-[#FACC15]" aria-hidden="true" />
                  <span>Pipeline · ₹1,45,00,000</span>
                </p>
              </div>
            </div>

            <div className="hidden items-center gap-2.5 self-end rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3.5 py-1.5 text-[11px] font-semibold text-[#0369A1] shadow-xs sm:inline-flex">
              <GitBranch className="size-3.5" aria-hidden="true" />
              <span>Follow-up reminder scheduled · 24h window</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
