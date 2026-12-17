"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  AlertTriangle,
  BarChart2,
  Check,
  Users,
} from "lucide-react";

import { ZestGlobalBackground } from "@/components/marketing/zest-global-background";
import { ZestLogo } from "@/components/brand/zest-logo";
import { createFadeUpVariants, TRANSITION, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Centered split-card authentication shell matching Zest's bright editorial
 * Login/Signup showcase: clean white form workspace on the left and Ice Blue
 * grid + Signal Yellow relay emblem + floating workspace cards on the right.
 */
export function AuthScreen({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const variants = createFadeUpVariants(reducedMotion, 8);

  return (
    <div className="zest-marketing relative isolate flex min-h-screen items-center justify-center bg-[#F4F3F1] px-4 py-6 text-[#0E1116] sm:px-8 sm:py-10">
      <ZestGlobalBackground subtle />

      <div className="relative z-10 grid w-full max-w-[460px] overflow-hidden rounded-[24px] border border-[#E5E7EB] bg-white shadow-[0_24px_60px_-15px_rgba(14,17,22,0.10)] lg:min-h-[640px] lg:max-w-[1040px] lg:grid-cols-[0.94fr_1.06fr]">
        {/* Left column: Pure white form workspace */}
        <div className="flex flex-col justify-center bg-white px-7 py-8 sm:px-11 sm:py-10 lg:px-12 lg:py-11">
          <div className="mx-auto w-full max-w-[360px]">
            <Link
              href="/"
              aria-label="Go to Zest homepage"
              className="mb-7 inline-flex items-center rounded-lg focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none"
            >
              <ZestLogo size="md" />
            </Link>

            <motion.div variants={variants} initial="hidden" animate="visible">
              {children}
            </motion.div>
          </div>
        </div>

        {/* Right column: Ice Blue grid showcase with halftone yellow accents & floating workspace cards */}
        <aside
          aria-hidden="true"
          className="relative hidden overflow-hidden border-l border-[#E2EBF6] bg-[#E2F0FE] lg:block"
        >
          {/* Fine Ice Blue architectural square grid */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(59, 130, 246, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(59, 130, 246, 0.09) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Top-right dotted yellow quarter circle */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[#FACC15]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(161, 98, 7, 0.24) 2px, transparent 2px)",
              backgroundSize: "16px 16px",
            }}
          />

          {/* Bottom-left smooth organic yellow blob */}
          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-64 rounded-[58%] bg-[#FACC15]" />

          {/* Bottom-right subtle slate dot grid (6 x 3) */}
          <div
            className="pointer-events-none absolute right-9 bottom-7 grid grid-cols-6 gap-2.5 opacity-55"
          >
            {Array.from({ length: 18 }).map((_, idx) => (
              <span
                key={idx}
                className="size-1.5 rounded-full bg-[#94A3B8]"
              />
            ))}
          </div>

          {/* Geometric orbital lines + small dark/yellow accents */}
          <svg
            viewBox="0 0 540 640"
            fill="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {/* Outer & inner tilted dashed orbits */}
            <ellipse
              cx="272"
              cy="326"
              rx="206"
              ry="136"
              transform="rotate(-14 272 326)"
              stroke="#0E1116"
              strokeOpacity="0.16"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <circle
              cx="270"
              cy="318"
              r="182"
              stroke="#93C5FD"
              strokeOpacity="0.45"
              strokeWidth="1"
            />

            {/* Small dark circle dot upper-left */}
            <circle cx="82" cy="116" r="5.5" fill="#0E1116" />

            {/* Subtle slate-blue plus symbol on right */}
            <path
              d="M472 362V382M462 372H482"
              stroke="#93A3D8"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {/* Small yellow orbital satellite node */}
            <circle
              cx="424"
              cy="432"
              r="6.5"
              fill="#FACC15"
              stroke="#0E1116"
              strokeWidth="1.8"
            />

            {/* Three Signal Yellow spark streaks near emblem upper-left */}
            <path
              d="M110 176L128 190M126 154L138 176M94 202L118 205"
              stroke="#FACC15"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </svg>

          {/* Center scene container */}
          <div className="relative z-10 flex h-full w-full items-center justify-center p-8">
            {/* Floating Card 1: Top — Team conversation */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -5, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 6, repeat: Infinity, ease: "easeInOut" }
              }
              className="absolute top-[11%] right-[12%] z-20 w-[236px] -rotate-[6deg] rounded-2xl border border-[#DCE8F5] bg-white px-4 py-3.5 shadow-[0_14px_30px_-10px_rgba(14,17,22,0.12)]"
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0369A1]">
                  <Users className="size-4" strokeWidth={2} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="truncate text-[12px] font-bold text-[#0E1116]">
                      Team conversation
                    </span>
                    <span className="shrink-0 text-[10px] font-medium text-[#64748B]">
                      2m ago
                    </span>
                  </div>
                  <div className="mt-2 space-y-1.5">
                    <div className="h-1.5 w-28 rounded-full bg-[#CBD5E1]" />
                    <div className="h-1.5 w-20 rounded-full bg-[#E2E8F0]" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Center Emblem: Tilted Signal Yellow chat bubbles card with offset black shadow */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.4 }
              }
              className="relative z-10 flex size-[186px] -rotate-[8deg] items-center justify-center rounded-[28px] border-[2.5px] border-[#0E1116] bg-[#FACC15] shadow-[7px_8px_0px_#0E1116]"
            >
              <svg
                viewBox="0 0 120 120"
                fill="none"
                className="size-[118px]"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Upper-left chat bubble */}
                <path
                  d="M16 28C16 22.477 20.477 18 26 18H70C75.523 18 80 22.477 80 28V54C80 59.523 75.523 64 70 64H36L20 75V64H26C20.477 64 16 59.523 16 54V28Z"
                  fill="#F8FAFF"
                  stroke="#0E1116"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <line
                  x1="28"
                  y1="35"
                  x2="64"
                  y2="35"
                  stroke="#0E1116"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
                <line
                  x1="28"
                  y1="47"
                  x2="50"
                  y2="47"
                  stroke="#0E1116"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />

                {/* Lower-right overlapping chat bubble */}
                <path
                  d="M44 54C44 48.477 48.477 44 54 44H96C101.523 44 106 48.477 106 54V82C106 87.523 101.523 92 96 92H88V102L73 92H54C48.477 92 44 87.523 44 82V54Z"
                  fill="#F8FAFF"
                  stroke="#0E1116"
                  strokeWidth="3.2"
                  strokeLinejoin="round"
                />
                <line
                  x1="57"
                  y1="62"
                  x2="90"
                  y2="62"
                  stroke="#0E1116"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
                <line
                  x1="57"
                  y1="74"
                  x2="77"
                  y2="74"
                  stroke="#0E1116"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>

            {/* Floating Card 2: Bottom-left — Pipeline +12 */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }
              }
              className="absolute bottom-[13%] left-[9%] z-20 flex -rotate-[4deg] items-center gap-2.5 rounded-2xl border border-[#DCE8F5] bg-white px-3.5 py-2.5 shadow-[0_14px_30px_-10px_rgba(14,17,22,0.12)]"
            >
              <span className="inline-flex size-7 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0369A1]">
                <BarChart2 className="size-3.5" strokeWidth={2.2} />
              </span>
              <span className="text-[12px] font-bold text-[#0E1116]">
                Pipeline
              </span>
              <span className="rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[11px] font-bold text-[#15803D] tabular-nums">
                +12
              </span>
            </motion.div>

            {/* Floating Card 3: Bottom-right — Follow-up Today */}
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 6.8, repeat: Infinity, ease: "easeInOut", delay: 1.1 }
              }
              className="absolute right-[7%] bottom-[10%] z-20 w-[238px] rotate-[4deg] rounded-2xl border border-[#DCE8F5] bg-white px-4 py-3 shadow-[0_14px_30px_-10px_rgba(14,17,22,0.12)]"
            >
              <div className="flex items-start gap-2.5">
                <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-[#FEF08A] text-[#0E1116]">
                  <Check className="size-3.5" strokeWidth={2.5} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[12px] font-bold text-[#0E1116]">
                      Follow-up
                    </span>
                    <span className="text-[10px] font-medium text-[#64748B]">
                      Today
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#4B5563]">
                    Reply to 3 conversations
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </aside>
      </div>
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
