"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";

import { ZestLogo } from "@/components/brand/zest-logo";
import { DotMatrixCanvas } from "@/components/marketing/motion-primitives";
import { createFadeUpVariants, TRANSITION, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Split-screen authentication shell styled with Zest's Zero.inc-inspired
 * Light Grey / Signal Yellow / Ice Blue architectural system while keeping
 * existing Supabase auth logic & flows cleanly untouched.
 */
export function AuthScreen({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const variants = createFadeUpVariants(reducedMotion, 8);

  return (
    <div className="zest-marketing grid min-h-screen bg-[#F5F6F8] text-[#0E1116] lg:grid-cols-[1.05fr_0.95fr]">
      {/* Left column: Crisp Swiss-grid accessible form */}
      <div className="flex flex-col justify-between px-4 py-8 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-md px-1 focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
          >
            <ZestLogo size="md" />
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#E2E6ED] bg-white px-3.5 text-xs font-semibold text-[#4B5563] transition-colors hover:border-[#38BDF8] hover:text-[#0E1116]"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>

        <motion.div
          variants={variants}
          initial="hidden"
          animate="visible"
          className="mx-auto my-8 w-full max-w-md"
        >
          {children}
        </motion.div>

        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#8A94A6]">
          <span>AES-256-GCM credentials · Postgres RLS</span>
          <Link href="/demo" className="font-semibold text-[#0369A1] hover:underline">
            Explore sandbox demo →
          </Link>
        </div>
      </div>

      {/* Right column: Signal Obsidian & Dot-Matrix architectural canvas */}
      <aside
        aria-hidden="true"
        className="relative hidden flex-col justify-between overflow-hidden border-l border-[#E2E6ED] bg-[#FFFFFF] p-12 text-[#0E1116] lg:flex"
      >
        <DotMatrixCanvas intensity="subtle" />

        <div
          className="pointer-events-none absolute -top-24 right-[-12%] h-[420px] w-[420px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(224,242,254,0.85) 0%, rgba(254,249,195,0.45) 50%, transparent 74%)",
          }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#EFF6FF] px-3 py-1 font-mono text-[11px] font-semibold text-[#0369A1]">
            <span className="size-2 rounded-full bg-[#FACC15] ring-1 ring-[#0E1116]/30" />
            <span>Official WhatsApp Cloud API · 0% Markup</span>
          </span>
          <span className="font-mono text-xs text-[#8A94A6]">01 — 04</span>
        </div>

        <div className="relative z-10 my-auto max-w-md space-y-6">
          <div className="rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-5 shadow-sm">
            <div className="flex items-center justify-between font-mono text-[11px] text-[#4B5563]">
              <span>zest.app / inbox</span>
              <span className="rounded bg-[#FEF9C3] px-2 py-0.5 font-semibold text-[#0E1116] ring-1 ring-[#FDE047]">
                22h 40m open
              </span>
            </div>
            <p className="mt-3 text-sm font-semibold text-[#0E1116]">
              Rohan Deshmukh · Whitefield 3BHK
            </p>
            <p className="mt-1 text-xs text-[#4B5563]">
              Assigned to Ananya · Kanban Stage: Site Visit · ₹1,45,00,000
            </p>
          </div>

          <h2 className="text-4xl leading-[1.08] font-bold tracking-[-0.04em] text-[#0E1116]">
            Every WhatsApp chat,{" "}
            <span className="rounded-lg bg-[#FEF9C3] px-2 py-0.5 ring-1 ring-[#FDE047]">
              turned into closed revenue.
            </span>
          </h2>
          <p className="text-sm leading-relaxed text-[#4B5563]">
            Manage incoming enquiries together from one shared workspace, sync deal progress cleanly,
            and automate follow-ups without message markups.
          </p>

          <ul className="space-y-2.5 text-xs font-medium text-[#0E1116]">
            {[
              "Shared multi-agent team inbox with internal notes",
              "Country-aware CSV customer profiles beside every chat",
              "Kanban sales pipelines, Meta templates & visual Flows",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-[#0369A1]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[#E2E6ED] pt-5 text-xs text-[#4B5563]">
          <span className="font-mono">MIT Core · Plans from ₹299/mo</span>
          <Link
            href="/demo"
            className="inline-flex items-center gap-1.5 font-semibold text-[#0369A1] hover:underline"
          >
            <PlayCircle className="size-3.5" />
            <span>Preview interactive sandbox</span>
          </Link>
        </div>
      </aside>
    </div>
  );
}

/**
 * Inline form/auth feedback banner with a 4px fade/slide entrance
 * (opacity-only under prefers-reduced-motion) and high light-mode contrast.
 */
export function InlineAlert({
  message,
  tone = "error",
  className,
}: {
  message: string | null | undefined;
  tone?: "error" | "warning";
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const isWarning = tone === "warning";
  const Icon = isWarning ? AlertTriangle : AlertCircle;

  return (
    <AnimatePresence initial={false}>
      {message ? (
        <motion.div
          key={message}
          role={isWarning ? "status" : "alert"}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={TRANSITION.fast}
          className={cn(
            "flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-sm",
            isWarning
              ? "border-[#FDE047] bg-[#FEF9C3] text-[#0E1116]"
              : "border-red-500/30 bg-red-500/10 text-red-700",
            className,
          )}
        >
          <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
