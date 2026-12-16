"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  CalendarClock,
  CheckCheck,
  Inbox,
  Kanban,
  MessageCircle,
  Pause,
  Play,
  Sparkles,
  UserCheck,
} from "lucide-react";

import { useLandingSession } from "@/hooks/use-landing-session";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";
import { EASING, TRANSITION, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface HeroStoryStep {
  step: number;
  label: string;
  node: "enquiry" | "inbox" | "profile" | "team" | "pipeline";
  headline: string;
  detail: string;
  chip: string;
  value: string;
}

const HERO_STORY: readonly HeroStoryStep[] = [
  {
    step: 1,
    label: "1. Enquiry arrives",
    node: "enquiry",
    headline: "New WhatsApp message received",
    detail: "Rohan Deshmukh asks about 3BHK availability near Whitefield.",
    chip: "Inbound WhatsApp",
    value: "24h window open",
  },
  {
    step: 2,
    label: "2. Shared inbox",
    node: "inbox",
    headline: "Surfaced cleanly in shared queue",
    detail: "Unread badge triggers without locking messages on one salesperson's phone.",
    chip: "Shared Inbox",
    value: "Queue: Open",
  },
  {
    step: 3,
    label: "3. Profile built",
    node: "profile",
    headline: "Contact card & source tags created",
    detail: "Phone number, city tag, and custom budget fields appear beside the chat.",
    chip: "Customer Profile",
    value: "Whitefield · 3BHK",
  },
  {
    step: 4,
    label: "4. Team assigned",
    node: "team",
    headline: "Routed to specialist Ananya",
    detail: "Ananya replies promptly from her browser while internal notes stay team-only.",
    chip: "Owner: Ananya",
    value: "Delivered ✓✓",
  },
  {
    step: 5,
    label: "5. Enters pipeline",
    node: "pipeline",
    headline: "Qualified opportunity linked",
    detail: "Deal card enters Sales Pipeline alongside live conversation history.",
    chip: "Stage: Qualified",
    value: "₹1,45,00,000",
  },
  {
    step: 6,
    label: "6. Follow-up set",
    node: "team",
    headline: "Site visit & reminder scheduled",
    detail: "Follow-up task ensures Saturday viewing confirmation is never forgotten.",
    chip: "Follow-up",
    value: "Sat · 11:00 AM",
  },
  {
    step: 7,
    label: "7. Deal progresses",
    node: "pipeline",
    headline: "Closes into organized growth",
    detail: "Stage advances from Negotiation to Won with complete team auditability.",
    chip: "Customer Won",
    value: "Pipeline updated",
  },
] as const;

export function HeroEmeraldWorld() {
  const reducedMotion = useReducedMotion();
  const { isAuthenticated } = useLandingSession();
  const authCta = resolveLandingAuthCta(isAuthenticated);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (reducedMotion || !playing) return;
    const id = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % HERO_STORY.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [playing, reducedMotion]);

  const active = HERO_STORY[idx];

  return (
    <section className="relative overflow-hidden bg-[#071F19] text-[#F6F5EF]">
      {/* Multi-layered Midnight Emerald atmospheric horizon gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className={cn(
            "absolute -top-40 right-[-12%] h-[620px] w-[620px] rounded-full opacity-55 blur-3xl",
            !reducedMotion && "animate-[pulse_12s_ease-in-out_infinite]",
          )}
          style={{
            background:
              "radial-gradient(circle, rgba(69,169,130,0.34) 0%, rgba(16,86,65,0.22) 45%, transparent 72%)",
          }}
        />
        <div
          className="absolute -bottom-56 -left-32 h-[540px] w-[540px] rounded-full opacity-45 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(189,249,181,0.16) 0%, rgba(16,86,65,0.2) 45%, transparent 72%)",
          }}
        />
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.06]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="zest-hero-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="#BDF9B5"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#zest-hero-grid)" />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-20 sm:px-6 sm:pt-16 sm:pb-24 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:px-8 lg:pt-20 lg:pb-28">
        {/* Left-aligned editorial typography */}
        <div>
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASING.emphasizedOut }}
            className="inline-flex items-center gap-2 rounded-full border border-[#45A982]/35 bg-[#10392E]/70 px-3.5 py-1.5 text-xs font-medium text-[#BDF9B5]"
          >
            <span className="size-1.5 rounded-full bg-[#BDF9B5]" aria-hidden="true" />
            <span>Official WhatsApp Cloud API · Built for Teams</span>
          </motion.div>

          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06, ease: EASING.emphasizedOut }}
            className="mt-6 text-5xl leading-[1.02] font-medium tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.85rem]"
          >
            <span className="block">More conversations.</span>
            <span className="mt-1 block font-serif italic font-normal text-[#BDF9B5]">
              More customers.
            </span>
          </motion.h1>

          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EASING.emphasizedOut }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#D8E1D8] sm:text-xl"
          >
            Bring your WhatsApp conversations, customer relationships, sales pipelines, and
            business automations together in one intelligent workspace.
          </motion.p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2, ease: EASING.emphasizedOut }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            {authCta.mode === "signedIn" ? (
              <Link
                href="/dashboard"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#BDF9B5] px-6 text-sm font-semibold text-[#071F19] transition-colors hover:bg-[#A4F39B] focus-visible:ring-2 focus-visible:ring-[#BDF9B5] focus-visible:outline-none"
              >
                <span>Open dashboard</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                href="/signup"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#BDF9B5] px-6 text-sm font-semibold text-[#071F19] transition-colors hover:bg-[#A4F39B] focus-visible:ring-2 focus-visible:ring-[#BDF9B5] focus-visible:outline-none"
              >
                <span>Get started</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}

            <Link
              href="#platform-architecture"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#45A982]/45 bg-white/5 px-6 text-sm font-medium text-[#F6F5EF] transition-colors hover:border-[#BDF9B5]/60 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#BDF9B5] focus-visible:outline-none"
            >
              <span>Explore the platform</span>
            </Link>
          </motion.div>

          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6 text-xs text-[#A8BDB2]">
            <div>
              <p className="font-semibold text-[#F6F5EF]">Direct Meta API</p>
              <p className="mt-0.5">0% Zest message markup</p>
            </div>
            <div>
              <p className="font-semibold text-[#F6F5EF]">Plans from ₹299</p>
              <p className="mt-0.5">INR SMB pricing tiers</p>
            </div>
            <div>
              <p className="font-semibold text-[#F6F5EF]">Try without signup</p>
              <p className="mt-0.5">
                <Link href="/demo" className="text-[#BDF9B5] underline underline-offset-4">
                  Live sandbox →
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Original Illustrated Connected-Conversations Network Environment */}
        <div className="relative rounded-3xl border border-[#45A982]/25 bg-[#0A261F]/90 p-5 shadow-soft-2 backdrop-blur-sm sm:p-6">
          <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-2 text-xs font-medium text-[#BDF9B5]">
              <Sparkles className="size-3.5" aria-hidden="true" />
              <span>Zest Customer Flow (Synthetic Demo)</span>
            </div>

            {!reducedMotion ? (
              <button
                type="button"
                onClick={() => setPlaying((v) => !v)}
                aria-label={playing ? "Pause hero journey" : "Play hero journey"}
                className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 text-[11px] font-medium text-[#F6F5EF] hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[#BDF9B5] focus-visible:outline-none"
              >
                {playing ? (
                  <>
                    <Pause className="size-3" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>
            ) : null}
          </div>

          {/* Illuminated geometric conversation node constellation SVG */}
          <div className="relative mt-4 overflow-hidden rounded-2xl border border-[#1D483B] bg-[#071F19] p-4">
            <svg
              viewBox="0 0 500 220"
              className="h-auto w-full"
              role="img"
              aria-label="Animated Zest network diagram connecting WhatsApp enquiry, Shared Inbox, Customer Profile, Sales Rep, and Pipeline"
            >
              <defs>
                <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#BDF9B5" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#071F19" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft ambient horizon rings */}
              <ellipse
                cx="250"
                cy="115"
                rx="210"
                ry="86"
                fill="none"
                stroke="#45A982"
                strokeOpacity="0.16"
                strokeDasharray="4 6"
              />
              <ellipse
                cx="250"
                cy="115"
                rx="130"
                ry="54"
                fill="none"
                stroke="#BDF9B5"
                strokeOpacity="0.14"
              />

              {/* Connection paths */}
              <motion.path
                d="M 65 115 C 120 45, 185 45, 250 115"
                fill="none"
                stroke="#45A982"
                strokeWidth="2"
                strokeOpacity="0.6"
                initial={reducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: EASING.emphasizedOut }}
              />
              <motion.path
                d="M 65 115 C 120 185, 185 185, 250 115"
                fill="none"
                stroke="#45A982"
                strokeWidth="2"
                strokeOpacity="0.45"
                initial={reducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.3, delay: 0.15, ease: EASING.emphasizedOut }}
              />
              <motion.path
                d="M 250 115 C 315 45, 380 45, 435 115"
                fill="none"
                stroke="#BDF9B5"
                strokeWidth="2"
                strokeOpacity="0.7"
                initial={reducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 0.25, ease: EASING.emphasizedOut }}
              />
              <motion.path
                d="M 250 115 C 315 185, 380 185, 435 115"
                fill="none"
                stroke="#45A982"
                strokeWidth="2"
                strokeOpacity="0.5"
                initial={reducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.3, delay: 0.35, ease: EASING.emphasizedOut }}
              />

              {/* Nodes */}
              {(
                [
                  { id: "enquiry", x: 65, y: 115, title: "Enquiry" },
                  { id: "inbox", x: 158, y: 63, title: "Inbox" },
                  { id: "profile", x: 158, y: 167, title: "Profile" },
                  { id: "team", x: 342, y: 63, title: "Team" },
                  { id: "pipeline", x: 435, y: 115, title: "Pipeline" },
                ] as const
              ).map((n) => {
                const isActive = active.node === n.id;
                return (
                  <g key={n.id}>
                    {isActive ? <circle cx={n.x} cy={n.y} r="32" fill="url(#nodeGlow)" /> : null}
                    <circle
                      cx={n.x}
                      cy={n.y}
                      r={isActive ? 18 : 15}
                      fill={isActive ? "#BDF9B5" : "#10392E"}
                      stroke={isActive ? "#BDF9B5" : "#45A982"}
                      strokeWidth="1.5"
                    />
                    <text
                      x={n.x}
                      y={n.y + 34}
                      textAnchor="middle"
                      fill={isActive ? "#BDF9B5" : "#A8BDB2"}
                      fontSize="11"
                      fontWeight={isActive ? "600" : "500"}
                    >
                      {n.title}
                    </text>
                  </g>
                );
              })}

              {/* Center Zest Hub */}
              <circle cx="250" cy="115" r="24" fill="#105641" stroke="#BDF9B5" strokeWidth="1.75" />
              <path
                d="M242 108 H258 L244 122 H258"
                fill="none"
                stroke="#BDF9B5"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          {/* 7-step clickable story selector */}
          <div className="mt-4 grid grid-cols-7 gap-1.5" role="tablist" aria-label="Customer flow sequence">
            {HERO_STORY.map((s, index) => (
              <button
                key={s.step}
                type="button"
                role="tab"
                aria-selected={idx === index}
                aria-label={s.label}
                onClick={() => {
                  setIdx(index);
                  setPlaying(false);
                }}
                className={cn(
                  "flex min-h-[34px] items-center justify-center rounded-lg border font-mono text-[11px] font-semibold tabular-nums transition-colors focus-visible:ring-2 focus-visible:ring-[#BDF9B5] focus-visible:outline-none",
                  idx === index
                    ? "border-[#BDF9B5] bg-[#BDF9B5] text-[#071F19]"
                    : index < idx
                      ? "border-[#45A982]/40 bg-[#105641]/60 text-[#BDF9B5]"
                      : "border-white/10 bg-white/5 text-[#A8BDB2] hover:bg-white/10",
                )}
              >
                0{s.step}
              </button>
            ))}
          </div>

          {/* Animated active step status card */}
          <div className="mt-4 min-h-[126px] rounded-2xl border border-white/10 bg-[#071F19]/85 p-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.step}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={TRANSITION.fast}
                className="space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#BDF9B5]">
                    {active.node === "enquiry" ? (
                      <MessageCircle className="size-3.5" aria-hidden="true" />
                    ) : active.node === "inbox" ? (
                      <Inbox className="size-3.5" aria-hidden="true" />
                    ) : active.node === "team" ? (
                      <UserCheck className="size-3.5" aria-hidden="true" />
                    ) : active.node === "pipeline" ? (
                      <Kanban className="size-3.5" aria-hidden="true" />
                    ) : (
                      <CalendarClock className="size-3.5" aria-hidden="true" />
                    )}
                    <span>{active.chip}</span>
                  </span>

                  <span className="inline-flex items-center gap-1 rounded-full border border-[#45A982]/35 bg-[#10392E] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#BDF9B5] tabular-nums">
                    <CheckCheck className="size-3" aria-hidden="true" />
                    <span>{active.value}</span>
                  </span>
                </div>

                <p className="text-sm font-semibold text-white">{active.headline}</p>
                <p className="text-xs leading-relaxed text-[#B6C7BE]">{active.detail}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
