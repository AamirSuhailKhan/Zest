"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  CheckCheck,
  GitBranch,
  Inbox,
  Kanban,
  Play,
} from "lucide-react";

import {
  DotMatrixCanvas,
  MagneticWrap,
  MaskedLineReveal,
} from "@/components/marketing/motion-primitives";
import { useLandingSession } from "@/hooks/use-landing-session";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";
import { EASING, useReducedMotion } from "@/lib/motion";

const LIVE_SIGNAL_CARDS = [
  {
    id: "inbox",
    index: "01",
    badge: "Shared Inbox · Open 22h",
    title: "Rohan Deshmukh · Whitefield 3BHK",
    meta: "Assigned to Ananya · Internal note added",
    tone: "blue" as const,
    icon: Inbox,
    delay: 0.24,
    floatDuration: 6.2,
  },
  {
    id: "pipeline",
    index: "02",
    badge: "Pipeline · Site Visit",
    title: "Deal moved to Scheduled",
    meta: "₹1,45,00,000 · Kanban column synced",
    tone: "yellow" as const,
    icon: Kanban,
    delay: 0.34,
    floatDuration: 7.4,
  },
  {
    id: "flow",
    index: "03",
    badge: "Template · Delivered ✓✓",
    title: "Evening Batch Fee Schedule sent",
    meta: "0% Zest markup · Direct Cloud API",
    tone: "blue" as const,
    icon: GitBranch,
    delay: 0.44,
    floatDuration: 6.8,
  },
] as const;

export function ZeroHero() {
  const reducedMotion = useReducedMotion();
  const { isAuthenticated } = useLandingSession();
  const authCta = resolveLandingAuthCta(isAuthenticated);

  return (
    <section className="relative overflow-hidden border-b border-[#E2E6ED] bg-[#F5F6F8]">
      {/* 60fps interactive pointer-reactive dot matrix backdrop */}
      <DotMatrixCanvas />

      {/* Architectural vertical framing lines matching Swiss-grid rhythm */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[1280px] -translate-x-1/2 border-x border-[#E2E6ED]/70 xl:block"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8 lg:pt-24 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          {/* Announcement Pill (Light Blue tint + Signal Yellow live dot) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: EASING.emphasizedOut }}
            className="inline-flex justify-center"
          >
            <Link
              href="/pricing"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-4 py-1.5 text-xs font-medium text-[#0369A1] transition-colors hover:border-[#38BDF8] hover:bg-[#EFF6FF]"
            >
              <span className="relative flex size-2.5 items-center justify-center" aria-hidden="true">
                {!reducedMotion ? (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FACC15] opacity-80" />
                ) : null}
                <span className="relative inline-flex size-2 rounded-full bg-[#FACC15] ring-1 ring-[#0E1116]/30" />
              </span>
              <span className="font-mono tracking-tight">
                Direct Meta Cloud API · 0% markup · From ₹299/mo
              </span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </motion.div>

          {/* Editorial Headline with Masked Line-by-Line Reveal */}
          <h1 className="mt-8 text-4xl font-bold tracking-[-0.04em] text-[#0E1116] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.04]">
            <MaskedLineReveal
              lines={["Every WhatsApp chat,", "turned into closed revenue."]}
              highlightIndices={[1]}
              className="items-center"
            />
          </h1>

          {/* Subheadline */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18, ease: EASING.emphasizedOut }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-lg"
          >
            Bring your team&apos;s shared WhatsApp inbox, buyer profiles, Kanban deal pipelines,
            approved broadcasts, and visual conversation Flows into one Swiss-grid workspace.
          </motion.p>

          {/* Dual Magnetic CTAs */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.26, ease: EASING.emphasizedOut }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <MagneticWrap>
              <Link
                href={authCta.primaryHref}
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#0E1116] px-7 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(14,17,22,0.38)] transition-colors duration-200 hover:bg-[#FACC15] hover:text-[#0E1116] focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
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
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#EFF6FF] px-6 text-sm font-semibold text-[#0369A1] transition-colors duration-200 hover:border-[#38BDF8] hover:bg-[#E0F2FE] focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
              >
                <Play className="size-3.5 fill-current" aria-hidden="true" />
                <span>Explore live workbench</span>
              </Link>
            </MagneticWrap>
          </motion.div>

          {/* Quick factual metadata strip */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.34 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs text-[#4B5563]"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCheck className="size-3.5 text-[#0369A1]" aria-hidden="true" />
              AES-256-GCM token vault
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCheck className="size-3.5 text-[#0369A1]" aria-hidden="true" />
              24h Meta policy window guard
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCheck className="size-3.5 text-[#0369A1]" aria-hidden="true" />
              Optional BYO AI + wacrm-mcp
            </span>
          </motion.div>
        </div>

        {/* 3 Floating Live Activity Signal Cards */}
        <div className="mt-14 grid gap-4 md:grid-cols-3 lg:gap-5">
          {LIVE_SIGNAL_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.id}
                initial={reducedMotion ? false : { opacity: 0, y: 22, scale: 0.96 }}
                animate={
                  reducedMotion
                    ? { opacity: 1, y: 0, scale: 1 }
                    : {
                        opacity: 1,
                        y: [0, i === 1 ? -6 : -4, 0],
                        scale: 1,
                      }
                }
                transition={{
                  opacity: { duration: 0.45, delay: card.delay },
                  scale: { type: "spring", stiffness: 260, damping: 24, delay: card.delay },
                  y: reducedMotion
                    ? { duration: 0.01 }
                    : {
                        delay: card.delay + 0.3,
                        duration: card.floatDuration,
                        repeat: Infinity,
                        repeatType: "mirror",
                        ease: "easeInOut",
                      },
                }}
                className="flex items-start gap-3.5 rounded-2xl border border-[#E2E6ED] bg-white/95 p-4 shadow-[0_14px_34px_-16px_rgba(14,17,22,0.1)] backdrop-blur-sm transition-colors hover:border-[#CBD3DF]"
              >
                <span
                  className={
                    card.tone === "yellow"
                      ? "inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#FDE047] bg-[#FEF9C3] text-[#0E1116]"
                      : "inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] text-[#0369A1]"
                  }
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>

                <div className="min-w-0 flex-1 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={
                        card.tone === "yellow"
                          ? "rounded-full bg-[#FEF9C3] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0E1116] ring-1 ring-[#FDE047]"
                          : "rounded-full bg-[#EFF6FF] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0369A1] ring-1 ring-[#BAE6FD]"
                      }
                    >
                      {card.badge}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#8A94A6] tabular-nums">
                      {card.index}
                    </span>
                  </div>
                  <p className="mt-2 truncate text-sm font-semibold text-[#0E1116]">
                    {card.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#4B5563]">{card.meta}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
