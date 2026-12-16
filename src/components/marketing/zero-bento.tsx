"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import {
  ArrowRight,
  Bot,
  Clock,
  Lock,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

import {
  AnimatedMetricValue,
  SpotlightCard,
} from "@/components/marketing/motion-primitives";
import { BILLING_TRANSPARENCY, PRICING_PLANS, recommendPlan } from "@/lib/commercial/plans";
import { EASING, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const TELEMETRY_DAYS = [
  { day: "D-01", messages: 140, delivered: 136, medianSec: 48 },
  { day: "D-05", messages: 195, delivered: 190, medianSec: 41 },
  { day: "D-10", messages: 260, delivered: 254, medianSec: 36 },
  { day: "D-15", messages: 225, delivered: 220, medianSec: 34 },
  { day: "D-20", messages: 340, delivered: 332, medianSec: 29 },
  { day: "D-25", messages: 390, delivered: 382, medianSec: 24 },
  { day: "D-30", messages: 465, delivered: 456, medianSec: 19 },
] as const;

const AUTOMATION_RULES = [
  {
    id: "welcome",
    name: "Welcome Auto-Triage",
    trigger: "First inbound WhatsApp",
    action: "Tag source + assign open broker",
    defaultOn: true,
  },
  {
    id: "ooo",
    name: "After-Hours SLA Note",
    trigger: "Message outside 9 AM – 7 PM",
    action: "Queue morning follow-up alert",
    defaultOn: true,
  },
  {
    id: "followup",
    name: "Site Visit Reminder",
    trigger: "Stage → Scheduled",
    action: "Queue Meta template pre-visit",
    defaultOn: false,
  },
] as const;

export function ZeroBento() {
  const reducedMotion = useReducedMotion();

  // Bento Card 1: 24h Meta Service Window state
  const [windowPreset, setWindowPreset] = useState<"open" | "warning" | "expired">("open");

  // Bento Card 2: AI Draft Ghost Replay
  const [aiMode, setAiMode] = useState<"streaming" | "draft" | "human">("draft");

  // Bento Card 4: Automation Rules Toggle state
  const [enabledRules, setEnabledRules] = useState<Record<string, boolean>>({
    welcome: true,
    ooo: true,
    followup: false,
  });

  // Bento Card 5: Mini Plan Estimator
  const [seatCount, setSeatCount] = useState<number>(5);
  const estPlan = recommendPlan({ seats: seatCount, contacts: seatCount * 750 });

  // Bento Card 6: Scroll-triggered 30-day SVG chart hover
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInView = useInView(chartRef, { once: true, amount: 0.35 });
  const [hoverDayIdx, setHoverDayIdx] = useState<number>(TELEMETRY_DAYS.length - 1);
  const activeDay = TELEMETRY_DAYS[hoverDayIdx] ?? TELEMETRY_DAYS[0];

  return (
    <section className="border-b border-[#E2E6ED] bg-[#F5F6F8] py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
            Everything else teams rely on daily
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.04em] text-[#0E1116] sm:text-5xl">
            Built for compliance, speed, and zero surprises.
          </h2>
        </div>

        {/* 12-Column Interactive Bento Grid */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Card 1: 24-Hour Customer Window Guard */}
          <SpotlightCard accent="yellow" className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0369A1] uppercase">
                    <Clock className="size-3.5" aria-hidden="true" />
                    24h Policy Guard
                  </span>
                  <span className="font-mono text-[11px] text-[#8A94A6]">session-window-bar</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#0E1116]">
                  Live 24-hour Meta reply countdown
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                  Watch how the composer adapts as a customer&apos;s session window winds down—shifting
                  to Meta-approved template mode automatically at expiry.
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {[
                    { id: "open", label: "22h Left" },
                    { id: "warning", label: "3h Left" },
                    { id: "expired", label: "Expired" },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setWindowPreset(opt.id as typeof windowPreset)}
                      className={cn(
                        "rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors",
                        windowPreset === opt.id
                          ? "bg-[#0E1116] text-white"
                          : "border border-[#E2E6ED] bg-[#F5F6F8] text-[#4B5563] hover:text-[#0E1116]",
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-4">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#0E1116]">
                    {windowPreset === "open"
                      ? "Free-form composer active"
                      : windowPreset === "warning"
                        ? "Follow up soon (<6h remaining)"
                        : "Template Mode Enforced"}
                  </span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 font-mono text-[10px] font-bold",
                      windowPreset === "open"
                        ? "bg-[#E0F2FE] text-[#0369A1]"
                        : windowPreset === "warning"
                          ? "bg-[#FEF9C3] text-[#0E1116] ring-1 ring-[#FDE047]"
                          : "bg-[#0E1116] text-[#FACC15]",
                    )}
                  >
                    {windowPreset === "open"
                      ? "91% left"
                      : windowPreset === "warning"
                        ? "14% left"
                        : "Use Approved Template"}
                  </span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white ring-1 ring-[#E2E6ED]">
                  <div
                    className={cn(
                      "h-full transition-all duration-300",
                      windowPreset === "open"
                        ? "w-[90%] bg-[#38BDF8]"
                        : windowPreset === "warning"
                          ? "w-[18%] bg-[#FACC15]"
                          : "w-[100%] bg-[#0E1116]",
                    )}
                  />
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: AI Suggestion Ghost & Human Takeover */}
          <SpotlightCard accent="blue" className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0369A1] uppercase">
                    <Bot className="size-3.5" aria-hidden="true" />
                    BYO AI Draft Ghost · Ctrl+Enter
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setAiMode("streaming");
                        window.setTimeout(() => setAiMode("draft"), 450);
                      }}
                      className="rounded-full border border-[#E2E6ED] bg-[#F5F6F8] px-2.5 py-1 font-mono text-[10px] font-semibold text-[#0E1116] hover:bg-[#E0F2FE]"
                    >
                      Replay draft
                    </button>
                    <button
                      type="button"
                      onClick={() => setAiMode(aiMode === "human" ? "draft" : "human")}
                      className="rounded-full bg-[#FACC15] px-2.5 py-1 font-mono text-[10px] font-bold text-[#0E1116] ring-1 ring-[#EAB308]"
                    >
                      {aiMode === "human" ? "Resume AI assist" : "Human takeover"}
                    </button>
                  </div>
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#0E1116]">
                  Optional AI drafts grounded in your Knowledge Base
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                  Uses your own OpenAI or Anthropic key cleanly in Settings—zero mandatory AI add-on,
                  with instant agent control above every composer.
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-dashed border-[#38BDF8] bg-[#EFF6FF] p-4">
                <div className="flex items-center justify-between font-mono text-[11px] text-[#0369A1]">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Sparkles className="size-3.5" aria-hidden="true" />
                    {aiMode === "streaming"
                      ? "Drafting reply from brochure FAQ..."
                      : aiMode === "human"
                        ? "Agent took over — AI paused cleanly"
                        : "Suggested reply ready · Ctrl+Enter to insert"}
                  </span>
                  {aiMode === "streaming" && !reducedMotion ? (
                    <span className="inline-flex gap-1" aria-hidden="true">
                      {[0, 1, 2].map((dot) => (
                        <motion.span
                          key={dot}
                          className="size-1.5 rounded-full bg-[#0369A1]"
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{
                            duration: 1.2,
                            repeat: Infinity,
                            delay: dot * 0.2,
                          }}
                        />
                      ))}
                    </span>
                  ) : null}
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-[#0E1116]">
                  {aiMode === "human"
                    ? "Composer unlocked for manual agent typing. Internal notes remain team-only."
                    : "Hi Meera! Foundation Evening Batch starts Monday at 5:30 PM (₹68,000 inclusive). Would you like me to reserve a weekend demo seat?"}
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 3: Security & Webhook Radar */}
          <SpotlightCard accent="blue" className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0369A1] uppercase">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  Webhook &amp; Vault Pulse
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#0E1116]">
                  Verified HMAC &amp; AES-256-GCM
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B5563]">
                  Webhook payloads validate signatures server-side before touching row-level isolated
                  Postgres records.
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between rounded-2xl border border-[#E2E6ED] bg-[#0E1116] px-4 py-4 text-white">
                {[
                  { label: "Meta Hook", active: "blue" },
                  { label: "HMAC", active: "yellow" },
                  { label: "Vault", active: "blue" },
                  { label: "RLS", active: "yellow" },
                ].map((node, i) => (
                  <div key={node.label} className="flex flex-col items-center gap-1.5">
                    <span className="relative flex size-4 items-center justify-center">
                      {!reducedMotion ? (
                        <motion.span
                          className={cn(
                            "absolute inline-flex size-full rounded-full opacity-50",
                            node.active === "yellow" ? "bg-[#FACC15]" : "bg-[#38BDF8]",
                          )}
                          animate={{ scale: [1, 1.75, 1], opacity: [0.6, 0, 0.6] }}
                          transition={{
                            duration: 2.2,
                            repeat: Infinity,
                            delay: i * 0.45,
                          }}
                        />
                      ) : null}
                      <span
                        className={cn(
                          "relative size-2 rounded-full",
                          node.active === "yellow" ? "bg-[#FACC15]" : "bg-[#38BDF8]",
                        )}
                      />
                    </span>
                    <span className="font-mono text-[10px] text-white/80">{node.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Card 4: Automation Rules Switchboard */}
          <SpotlightCard accent="mixed" className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0369A1] uppercase">
                  <Zap className="size-3.5" aria-hidden="true" />
                  Rule Automations
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#0E1116]">
                  Trigger → Condition → Action
                </h3>
              </div>

              <div className="mt-4 space-y-2">
                {AUTOMATION_RULES.map((rule) => {
                  const isOn = Boolean(enabledRules[rule.id]);
                  return (
                    <button
                      key={rule.id}
                      type="button"
                      aria-pressed={isOn}
                      onClick={() =>
                        setEnabledRules((prev) => ({ ...prev, [rule.id]: !prev[rule.id] }))
                      }
                      className="flex w-full items-center justify-between gap-2 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-3 text-left transition-colors hover:border-[#38BDF8]"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#0E1116]">{rule.name}</p>
                        <p className="truncate text-[11px] text-[#4B5563]">{rule.action}</p>
                      </div>
                      <span
                        className={cn(
                          "shrink-0 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold transition-colors",
                          isOn
                            ? "bg-[#FACC15] text-[#0E1116] ring-1 ring-[#EAB308]"
                            : "bg-white text-[#8A94A6] ring-1 ring-[#E2E6ED]",
                        )}
                      >
                        {isOn ? "ON" : "PAUSED"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </SpotlightCard>

          {/* Card 5: Provisional INR Pricing Preview */}
          <SpotlightCard accent="yellow" className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0369A1] uppercase">
                    <Lock className="size-3.5" aria-hidden="true" />
                    Provisional Pricing
                  </span>
                  <span className="rounded-full bg-[#FEF9C3] px-2 py-0.5 font-mono text-[10px] font-bold text-[#0E1116] ring-1 ring-[#FDE047]">
                    {estPlan.name}
                  </span>
                </div>

                <div className="mt-3 flex items-baseline gap-1.5">
                  <AnimatedMetricValue
                    value={estPlan.monthlyPriceInr}
                    prefix="₹"
                    className="text-3xl font-bold tracking-tight text-[#0E1116]"
                  />
                  <span className="text-xs text-[#4B5563]">/ mo + GST</span>
                </div>
                <p className="mt-1 text-xs text-[#4B5563]">
                  Up to {estPlan.seats} team seats · {estPlan.maxContacts.toLocaleString("en-IN")}{" "}
                  contacts · {estPlan.activeAutomations} rules
                </p>

                <label className="mt-4 block text-[11px] font-semibold text-[#0E1116]">
                  Team size simulator: <span className="font-mono text-[#0369A1]">{seatCount} seats</span>
                  <input
                    type="range"
                    min={1}
                    max={25}
                    value={seatCount}
                    onChange={(e) => setSeatCount(Number(e.target.value))}
                    className="mt-2 w-full accent-[#0E1116]"
                  />
                </label>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#E2E6ED] pt-3 text-[11px] text-[#4B5563]">
                <span>{PRICING_PLANS.length} plans · Validation mode</span>
                <Link href="/pricing" className="font-semibold text-[#0369A1] hover:underline">
                  Full calculator →
                </Link>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 6: Scroll-Drawn 30-Day Activity & Response Chart */}
          <SpotlightCard accent="mixed" className="lg:col-span-12">
            <div ref={chartRef} className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E6ED] pb-4">
                <div>
                  <span className="font-mono text-xs font-semibold text-[#0369A1] uppercase">
                    30-Day Workspace Telemetry
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-[#0E1116]">
                    Hover any checkpoint to inspect delivery rate &amp; response speed
                  </h3>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <div className="rounded-xl border border-[#BAE6FD] bg-[#EFF6FF] px-3.5 py-2 font-mono">
                    <span className="text-[#4B5563]">{activeDay.day} Delivered: </span>
                    <strong className="text-[#0369A1] tabular-nums">
                      {activeDay.delivered}/{activeDay.messages}
                    </strong>
                  </div>
                  <div className="rounded-xl border border-[#FDE047] bg-[#FEF9C3] px-3.5 py-2 font-mono">
                    <span className="text-[#4B5563]">Median reply: </span>
                    <strong className="text-[#0E1116] tabular-nums">{activeDay.medianSec}s</strong>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid items-center gap-6 lg:grid-cols-[1.6fr_0.9fr]">
                {/* Animated SVG Line Chart */}
                <div className="rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-4">
                  <svg viewBox="0 0 600 130" className="h-36 w-full overflow-visible" aria-label="Sample 30-day delivery trend">
                    <line x1="20" y1="30" x2="580" y2="30" stroke="#E2E6ED" strokeDasharray="4 4" />
                    <line x1="20" y1="70" x2="580" y2="70" stroke="#E2E6ED" strokeDasharray="4 4" />
                    <line x1="20" y1="110" x2="580" y2="110" stroke="#E2E6ED" />

                    {/* Animated curve drawing once on viewport enter */}
                    <motion.path
                      d="M 24 102 C 95 96, 120 76, 200 72 C 280 68, 305 56, 390 44 C 465 34, 515 24, 576 18"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="3"
                      strokeLinecap="round"
                      initial={reducedMotion ? false : { pathLength: 0 }}
                      animate={chartInView ? { pathLength: 1 } : undefined}
                      transition={{ duration: 0.9, ease: EASING.emphasizedOut }}
                    />

                    {TELEMETRY_DAYS.map((pt, idx) => {
                      const cx = 24 + idx * 92;
                      const cy = 104 - (pt.delivered / 480) * 86;
                      const isHovered = idx === hoverDayIdx;
                      return (
                        <g
                          key={pt.day}
                          className="cursor-pointer"
                          onMouseEnter={() => setHoverDayIdx(idx)}
                          onClick={() => setHoverDayIdx(idx)}
                        >
                          <circle cx={cx} cy={cy} r={16} fill="transparent" />
                          <circle
                            cx={cx}
                            cy={cy}
                            r={isHovered ? 6 : 4}
                            fill={isHovered ? "#FACC15" : "#FFFFFF"}
                            stroke={isHovered ? "#0E1116" : "#0369A1"}
                            strokeWidth="2"
                          />
                          <text
                            x={cx}
                            y="126"
                            textAnchor="middle"
                            fontSize="10"
                            fill="#8A94A6"
                            fontFamily="monospace"
                          >
                            {pt.day}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>

                {/* Honest disclosure beside telemetry preview */}
                <div className="space-y-3">
                  <p className="font-mono text-xs font-semibold text-[#0E1116]">
                    Sample telemetry view · Dashboard &amp; Analytics
                  </p>
                  <p className="text-xs leading-relaxed text-[#4B5563]">
                    Inside Zest&apos;s workspace dashboard, your team monitors unread response speed,
                    daily WhatsApp volume, pipeline stage value, and active campaigns in real time.
                  </p>
                  <p className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-3 text-[11px] leading-relaxed text-[#4B5563]">
                    {BILLING_TRANSPARENCY.billingStatus}
                  </p>
                  <Link
                    href="/help"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0369A1] hover:underline"
                  >
                    <span>Read setup &amp; health documentation</span>
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
