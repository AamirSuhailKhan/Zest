"use client";

import Link from "next/link";
import { useEffect, useReducer, useRef, useState, type KeyboardEvent } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Info,
  Pause,
  Play,
  Plus,
} from "lucide-react";

import { ZestLogo } from "@/components/brand/zest-logo";
import { NumberTicker } from "@/components/ui/number-ticker";
import { useLandingSession } from "@/hooks/use-landing-session";
import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";
import {
  BILLING_TRANSPARENCY,
  PRICING_PLANS,
  formatInr,
  getPlanPriceInr,
} from "@/lib/commercial/plans";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";
import { EASING, SPRING, VIEWPORT_REVEAL, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { INDUSTRY_SHOWCASES, VERIFIED_FAQS } from "./landing-data";

interface IndustryState {
  selectedIdx: number;
  workflowStep: 0 | 1 | 2 | 3;
  playing: boolean;
}

type IndustryAction =
  | { type: "TICK" }
  | { type: "SELECT"; index: number; finalStep?: boolean }
  | { type: "STEP"; delta: -1 | 1; finalStep?: boolean }
  | { type: "TOGGLE_PLAY" };

function industryReducer(state: IndustryState, action: IndustryAction): IndustryState {
  switch (action.type) {
    case "TICK": {
      if (state.workflowStep < 3) {
        return { ...state, workflowStep: (state.workflowStep + 1) as 0 | 1 | 2 | 3 };
      }
      return {
        ...state,
        selectedIdx: (state.selectedIdx + 1) % INDUSTRY_SHOWCASES.length,
        workflowStep: 0,
      };
    }
    case "SELECT":
      return {
        ...state,
        selectedIdx:
          ((action.index % INDUSTRY_SHOWCASES.length) + INDUSTRY_SHOWCASES.length) %
          INDUSTRY_SHOWCASES.length,
        workflowStep: action.finalStep ? 3 : 0,
      };
    case "STEP":
      return {
        ...state,
        selectedIdx:
          (state.selectedIdx + action.delta + INDUSTRY_SHOWCASES.length) %
          INDUSTRY_SHOWCASES.length,
        workflowStep: action.finalStep ? 3 : 0,
      };
    case "TOGGLE_PLAY":
      return { ...state, playing: !state.playing };
  }
}

export function LandingIndustries() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [hoverPaused, setHoverPaused] = useState(false);

  const [state, dispatch] = useReducer(industryReducer, {
    selectedIdx: 0,
    workflowStep: 0,
    playing: true,
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const raf = window.requestAnimationFrame(() => setInView(true));
      return () => window.cancelAnimationFrame(raf);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setInView(entries[0].isIntersecting);
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const onVis = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const canAutoRotate = !reducedMotion && state.playing && !hoverPaused && inView && tabVisible;

  useEffect(() => {
    if (!canAutoRotate) return;
    // 1.55s per step; hold 2.2s on final completed step before rotating (~6.85s per industry)
    const delayMs = state.workflowStep === 3 ? 2200 : 1550;
    const timer = window.setTimeout(() => dispatch({ type: "TICK" }), delayMs);
    return () => window.clearTimeout(timer);
  }, [canAutoRotate, state.selectedIdx, state.workflowStep]);

  const { selectedIdx, workflowStep: rawWorkflowStep } = state;
  const workflowStep = reducedMotion ? 3 : rawWorkflowStep;
  const current = INDUSTRY_SHOWCASES[selectedIdx];
  const progressFraction = (workflowStep + 1) / 4;

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      dispatch({ type: "STEP", delta: 1, finalStep: reducedMotion });
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      dispatch({ type: "STEP", delta: -1, finalStep: reducedMotion });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="solutions"
      aria-label="Industry workflows"
      className="py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
              Tailored Workflows
            </p>
            <motion.h2
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REVEAL}
              transition={{ duration: 0.48, ease: EASING.emphasizedOut }}
              className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1116] sm:text-4xl"
            >
              Your business. Your way of working.
            </motion.h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-1 rounded-lg border border-[#E2E6ED] bg-white p-1">
              <button
                type="button"
                data-testid="industry-prev-btn"
                onClick={() => dispatch({ type: "STEP", delta: -1, finalStep: reducedMotion })}
                aria-label="Previous industry"
                className="inline-flex size-7 items-center justify-center rounded-md text-[#4B5563] transition-colors hover:bg-[#F5F6F8] hover:text-[#0E1116]"
              >
                <ChevronLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                data-testid="industry-pause-btn"
                onClick={() => dispatch({ type: "TOGGLE_PLAY" })}
                aria-label={!reducedMotion && state.playing ? "Pause industry showcase" : "Play industry showcase"}
                className="inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold text-[#0E1116] transition-colors hover:bg-[#F5F6F8]"
              >
                {!reducedMotion && state.playing ? (
                  <>
                    <Pause className="size-3.5" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3.5" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                data-testid="industry-next-btn"
                onClick={() => dispatch({ type: "STEP", delta: 1, finalStep: reducedMotion })}
                aria-label="Next industry"
                className="inline-flex size-7 items-center justify-center rounded-md text-[#4B5563] transition-colors hover:bg-[#F5F6F8] hover:text-[#0E1116]"
              >
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>

            <Link
              href="/solutions"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:underline"
            >
              <span>Explore all industries</span>
              <ArrowRight
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Left Industry Directory + Right Dynamic Scenario Visual */}
        <div
          className="mt-10 grid gap-8 lg:grid-cols-[0.65fr_1.35fr]"
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocus={() => setHoverPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              setHoverPaused(false);
            }
          }}
        >
          <div
            role="tablist"
            aria-label="Industries"
            onKeyDown={handleTabKeyDown}
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {INDUSTRY_SHOWCASES.map((item, idx) => {
              const active = selectedIdx === idx;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  data-testid={`industry-tab-${item.slug}`}
                  aria-selected={active}
                  onClick={() => dispatch({ type: "SELECT", index: idx, finalStep: reducedMotion })}
                  className={cn(
                    "relative shrink-0 overflow-hidden rounded-xl border px-4 py-3 text-left transition-colors",
                    active
                      ? "border-[#EAB308] bg-[#FEF9C3] text-[#0E1116]"
                      : "border-[#E2E6ED] bg-white text-[#4B5563] hover:border-[#CBD5E1] hover:text-[#0E1116]",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId={reducedMotion ? undefined : "industry-bar"}
                      transition={SPRING.snappy}
                      className="hidden lg:block lg:absolute lg:top-2 lg:bottom-2 lg:left-0 lg:w-1 lg:rounded-r bg-[#0E1116]"
                    />
                  ) : null}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="block text-sm font-semibold">{item.label}</span>
                    {active ? (
                      <span className="font-mono text-[10px] font-bold text-[#0E1116]">
                        0{idx + 1}/05
                      </span>
                    ) : null}
                  </div>
                  <span className="relative z-10 mt-0.5 hidden text-[11px] text-[#4B5563] lg:block">
                    {item.customerContext}
                  </span>
                  {active ? (
                    <span
                      aria-hidden="true"
                      className="relative z-10 mt-2 hidden h-1 w-full overflow-hidden rounded-full bg-[#0E1116]/10 lg:block"
                    >
                      <motion.span
                        className="block h-full origin-left rounded-full bg-[#0E1116]"
                        animate={{ scaleX: progressFraction }}
                        transition={{ duration: 0.3, ease: EASING.emphasizedOut }}
                      />
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          <div
            data-testid="industry-panel"
            data-industry={current.slug}
            data-step={workflowStep}
            data-playing={canAutoRotate ? "true" : "false"}
            className="rounded-2xl border border-[#E2E6ED] bg-white p-6 shadow-[0_20px_48px_-24px_rgba(14,17,22,0.09)] sm:p-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: EASING.emphasizedOut }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-xl">
                    <span className="inline-flex rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-xs font-semibold text-[#0369A1]">
                      {current.label} · Example workflow
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#0E1116]">
                      {current.headline}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                      {current.description}
                    </p>
                  </div>
                </div>

                {/* Bespoke Customer Conversation + Industry Workspace Visual */}
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-4 text-xs">
                    <div className="flex items-center justify-between border-b border-[#E2E6ED] pb-2">
                      <div>
                        <span className="font-semibold text-[#0E1116]">{current.customerName}</span>
                        <p className="text-[11px] text-[#4B5563]">{current.customerContext}</p>
                      </div>
                      <span className="rounded bg-[#FEF9C3] px-2 py-0.5 text-[10px] font-semibold text-[#0E1116] ring-1 ring-[#FDE047]">
                        {current.customerTag}
                      </span>
                    </div>

                    <div className="mt-3 space-y-2">
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.24 }}
                        className="rounded-lg border border-[#E2E6ED] bg-white px-3 py-2 text-[#0E1116]"
                      >
                        &ldquo;{current.sampleQuestion}&rdquo;
                      </motion.div>
                      <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{
                          opacity: workflowStep >= 1 ? 1 : 0.35,
                          y: 0,
                        }}
                        transition={{ duration: 0.26 }}
                        className="ml-6 rounded-lg border border-[#BAE6FD] bg-[#E0F2FE] px-3 py-2 text-[#0E1116]"
                      >
                        {current.sampleReply}
                      </motion.div>
                    </div>
                  </div>

                  {/* Industry-Specific Visual Board */}
                  <div className="flex flex-col justify-between rounded-xl border border-[#E2E6ED] bg-white p-4 text-xs">
                    <div className="space-y-2.5">
                      <span className="text-[11px] font-semibold text-[#0369A1]">
                        Inside your Zest workspace
                      </span>
                      {current.visualRows.map((row, idx) => (
                        <motion.div
                          key={row.title}
                          initial={reducedMotion ? false : { opacity: 0, x: 8 }}
                          animate={{
                            opacity: workflowStep >= idx + 1 ? 1 : 0.45,
                            x: 0,
                          }}
                          transition={{ delay: idx * 0.08, duration: 0.25 }}
                          className="flex items-center justify-between gap-2 rounded-lg border border-[#E2E6ED] bg-[#F5F6F8] px-3 py-2.5"
                        >
                          <div>
                            <p className="font-semibold text-[#0E1116]">{row.title}</p>
                            <p className="text-[11px] text-[#4B5563]">{row.meta}</p>
                          </div>
                          <span className="shrink-0 rounded bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#15803D] ring-1 ring-[#E2E6ED]">
                            {row.status}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    <div
                      className={cn(
                        "mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-[11.5px] font-semibold transition-colors",
                        workflowStep >= 3
                          ? "bg-[#FEF9C3] text-[#0E1116] ring-1 ring-[#FDE047]"
                          : "bg-[#F5F6F8] text-[#4B5563]",
                      )}
                    >
                      <CheckCircle2 className="size-3.5 shrink-0 text-[#0E1116]" aria-hidden="true" />
                      <span>{current.outcomeLabel}</span>
                    </div>
                  </div>
                </div>

                {/* Animated Sequential 4-Step Flow Strip */}
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {current.steps.map((step, i) => {
                    const stepActive = workflowStep >= i;
                    const stepCurrent = workflowStep === i;
                    return (
                      <motion.div
                        key={step.title}
                        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                        animate={{
                          opacity: stepActive ? 1 : 0.55,
                          y: 0,
                          scale: !reducedMotion && stepCurrent ? 1.015 : 1,
                        }}
                        transition={{ delay: i * 0.035, duration: 0.2 }}
                        className={cn(
                          "rounded-xl border p-3.5 transition-colors",
                          stepCurrent
                            ? "border-[#EAB308] bg-white ring-2 ring-[#FEF9C3]"
                            : stepActive
                              ? "border-[#BAE6FD] bg-[#F5F6F8]"
                              : "border-[#E2E6ED] bg-[#F5F6F8]/70",
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-semibold text-[#0369A1]">
                            Step 0{i + 1}
                          </span>
                          {stepActive ? (
                            <Check className="size-3 text-[#15803D]" aria-hidden="true" />
                          ) : null}
                        </div>
                        <p className="mt-1 text-xs font-semibold text-[#0E1116]">{step.title}</p>
                        <p className="mt-1 text-[11px] leading-snug text-[#4B5563]">{step.note}</p>
                      </motion.div>
                    );
                  })}
                </div>

                <Link
                  href={`/solutions/${current.slug}`}
                  data-testid="industry-cta"
                  className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:underline"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-150 group-hover/link:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingPricingOverview() {
  const reducedMotion = useReducedMotion();
  const [interval, setInterval] = useState<"monthly" | "annual">("monthly");

  return (
    <section
      id="pricing"
      className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
            Transparent Software Plans
          </p>
          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REVEAL}
            transition={{ duration: 0.48, ease: EASING.emphasizedOut }}
            className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1116] sm:text-4xl"
          >
            Simple plans. Clear costs.
          </motion.h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
            {BILLING_TRANSPARENCY.summary} {BILLING_TRANSPARENCY.metaCharges}
          </p>
        </div>

        <div className="inline-flex w-fit rounded-xl border border-[#E2E6ED] bg-white p-1">
          {(["monthly", "annual"] as const).map((mode) => {
            const active = interval === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setInterval(mode)}
                className={cn(
                  "relative rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  active ? "text-[#0E1116]" : "text-[#4B5563] hover:text-[#0E1116]",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "landing-pricing-interval"}
                    transition={SPRING.snappy}
                    className="absolute inset-0 rounded-lg bg-[#FACC15]"
                  />
                ) : null}
                <span className="relative z-10">
                  {mode === "monthly" ? "Monthly" : "Annual (Save ~17%)"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {PRICING_PLANS.map((plan) => {
          const price = getPlanPriceInr(plan, interval);
          return (
            <div
              key={plan.id}
              className={cn(
                "flex flex-col justify-between rounded-2xl border p-5 transition-colors",
                plan.highlighted
                  ? "border-[#EAB308] bg-white ring-1 ring-[#FDE047]"
                  : "border-[#E2E6ED] bg-white hover:border-[#BAE6FD]",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[#0E1116]">{plan.name}</h3>
                  {plan.highlighted ? (
                    <span className="rounded bg-[#FEF9C3] px-2 py-0.5 text-[11px] font-semibold text-[#0E1116]">
                      Popular
                    </span>
                  ) : null}
                </div>
                <p className="mt-1.5 min-h-[38px] text-xs leading-relaxed text-[#4B5563]">
                  {plan.tagline}
                </p>

                <div className="mt-4 border-y border-[#E2E6ED] py-4">
                  <p className="font-display text-3xl font-bold tracking-tight text-[#0E1116] tabular-nums">
                    <NumberTicker value={price} duration={0.4} format={formatInr} />
                    <span className="ml-1 text-xs font-normal text-[#4B5563]">/mo</span>
                  </p>
                  <p className="mt-1 text-[11px] text-[#64748B]">
                    {plan.seats} team seats · {plan.maxContacts.toLocaleString("en-IN")} contacts ·{" "}
                    {plan.activeAutomations} automations
                  </p>
                </div>

                <ul className="mt-4 space-y-2 text-xs text-[#4B5563]">
                  {plan.features.slice(0, 4).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 size-3.5 shrink-0 text-[#0369A1]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4">
                <Link
                  href="/signup"
                  className={cn(
                    "inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors",
                    plan.highlighted
                      ? "border border-[#EAB308] bg-[#FACC15] text-[#0E1116] hover:bg-[#EAB308]"
                      : "border border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116] hover:bg-[#E0F2FE]/55",
                  )}
                >
                  <span>Start early access</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E2E6ED] bg-white px-5 py-3.5 text-xs text-[#4B5563]">
        <p className="flex items-center gap-2">
          <Info className="size-4 shrink-0 text-[#0369A1]" aria-hidden="true" />
          <span>{BILLING_TRANSPARENCY.aiCharges}</span>
        </p>
        <Link href="/pricing" className="font-semibold text-[#0369A1] hover:underline">
          Open full plan calculator &amp; Meta billing details →
        </Link>
      </div>
    </section>
  );
}

export function LandingFaqSection() {
  const reducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>("meta-pricing");

  return (
    <section
      id="faq"
      className="border-t border-[#E2E6ED] py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
            Clear Answers
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1116]">
            Helpful details before you connect WhatsApp.
          </h2>
          <p className="text-sm leading-relaxed text-[#4B5563]">
            Straightforward answers about official WhatsApp billing, 24-hour reply rules, optional
            AI accounts, and workspace setup.
          </p>
          <Link
            href="/help"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:underline"
          >
            <span>Read setup guide</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y divide-[#E2E6ED] rounded-2xl border border-[#E2E6ED] bg-white px-6 py-2">
          {VERIFIED_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-semibold text-[#0E1116] transition-colors hover:text-[#0369A1]"
                >
                  <span>{item.question}</span>
                  <motion.span
                    animate={reducedMotion ? undefined : { rotate: isOpen ? 45 : 0 }}
                    transition={SPRING.snappy}
                    className="inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116]"
                  >
                    <Plus className="size-3.5" aria-hidden="true" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={reducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.18, ease: EASING.emphasizedOut }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 pr-8 text-sm leading-relaxed text-[#4B5563]">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LandingClosingAndFooter() {
  const reducedMotion = useReducedMotion();
  const { isAuthenticated } = useLandingSession();
  const cta = resolveLandingAuthCta(isAuthenticated);

  const ctaRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ["start end", "end start"],
  });
  const graphicShiftX = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  return (
    <>
      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div
          ref={ctaRef}
          className="relative overflow-hidden rounded-2xl border border-[#EAB308] bg-[#FACC15] p-8 sm:p-14"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(14, 17, 22, 0.22) 1.2px, transparent 1.2px)",
              backgroundSize: "20px 20px",
            }}
          />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <motion.h2
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REVEAL}
                transition={{ duration: 0.48, ease: EASING.emphasizedOut }}
                className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1116] sm:text-5xl"
              >
                Make every conversation count.
              </motion.h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#0E1116]/85">
                Walk through the example workspace in your browser or set up your shared WhatsApp
                inbox when your team is ready.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={cta.primaryHref}
                  className="group inline-flex h-11 items-center gap-2 rounded-lg bg-[#0E1116] px-5 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <span>{isAuthenticated ? "Open dashboard" : "Get started"}</span>
                  <ArrowRight
                    className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex h-11 items-center rounded-lg border border-[#0E1116]/25 bg-white/90 px-5 text-sm font-semibold text-[#0E1116] hover:bg-white"
                >
                  Try interactive demo
                </Link>
              </div>
            </div>

            <motion.div
              style={reducedMotion ? undefined : { x: graphicShiftX }}
              className="hidden rounded-xl border border-[#0E1116]/15 bg-white/90 p-5 backdrop-blur-sm lg:block"
              aria-hidden="true"
            >
              <div className="space-y-3 text-xs">
                {[
                  { label: "New customer message received", tag: "Inbox" },
                  { label: "Teammate replies with context", tag: "Profile" },
                  { label: "Deal updated & follow-up ready", tag: "Pipeline" },
                ].map((step) => (
                  <div
                    key={step.label}
                    className="flex items-center justify-between rounded-lg border border-[#E2E6ED] bg-white px-3.5 py-2.5"
                  >
                    <span className="font-semibold text-[#0E1116]">{step.label}</span>
                    <span className="rounded bg-[#E0F2FE] px-2 py-0.5 text-[11px] font-semibold text-[#0369A1]">
                      {step.tag}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E2E6ED] bg-[#F5F6F8]/90 text-[#0E1116]">
        <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1.8fr]">
            <div className="max-w-sm space-y-4">
              <Link
                href="/"
                aria-label="Go to Zest homepage"
                className="inline-flex w-fit flex-col gap-3 rounded-md focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:outline-none"
              >
                <span className="font-display text-4xl font-bold tracking-[-0.04em] text-[#0E1116]">
                  Zest<span className="text-[#EAB308]">.</span>
                </span>
                <ZestLogo variant="horizontal" size="sm" />
              </Link>
              <p className="text-sm leading-relaxed text-[#4B5563]">
                Shared WhatsApp inbox, customer profiles, sales pipelines, and consent-aware
                follow-ups connected through the official WhatsApp Business Cloud API.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div className="space-y-3 text-sm">
                <p className="text-xs font-semibold tracking-wider text-[#0E1116] uppercase">
                  Product
                </p>
                <ul className="space-y-2 text-[#4B5563]">
                  <li>
                    <a href="#connect" className="hover:text-[#0369A1]">
                      Shared Inbox
                    </a>
                  </li>
                  <li>
                    <a href="#organize" className="hover:text-[#0369A1]">
                      Customer Profiles
                    </a>
                  </li>
                  <li>
                    <a href="#convert" className="hover:text-[#0369A1]">
                      Sales Pipeline
                    </a>
                  </li>
                  <li>
                    <a href="#automate" className="hover:text-[#0369A1]">
                      Automations &amp; Flows
                    </a>
                  </li>
                  <li>
                    <Link href="/demo" className="font-semibold text-[#0369A1] hover:underline">
                      Interactive Demo
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-3 text-sm">
                <p className="text-xs font-semibold tracking-wider text-[#0E1116] uppercase">
                  Solutions
                </p>
                <ul className="space-y-2 text-[#4B5563]">
                  {SOLUTIONS_CATALOG.map((v) => (
                    <li key={v.slug}>
                      <Link href={`/solutions/${v.slug}`} className="hover:text-[#0369A1]">
                        {v.shortLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 text-sm">
                <p className="text-xs font-semibold tracking-wider text-[#0E1116] uppercase">
                  Resources
                </p>
                <ul className="space-y-2 text-[#4B5563]">
                  <li>
                    <Link href="/pricing" className="hover:text-[#0369A1]">
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link href="/help" className="hover:text-[#0369A1]">
                      Help &amp; Setup
                    </Link>
                  </li>
                  <li>
                    <Link href="/compare" className="hover:text-[#0369A1]">
                      Compare Options
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-[#0369A1]">
                      About Zest
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-3 text-sm">
                <p className="text-xs font-semibold tracking-wider text-[#0E1116] uppercase">
                  Account
                </p>
                <ul className="space-y-2 text-[#4B5563]">
                  <li>
                    <Link href="/login" className="hover:text-[#0369A1]">
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link href="/signup" className="hover:text-[#0369A1]">
                      Get started
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:text-[#0369A1]">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy" className="hover:text-[#0369A1]">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="hover:text-[#0369A1]">
                      Terms
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#E2E6ED] pt-6 text-xs text-[#4B5563] sm:flex-row sm:items-center">
            <span>
              © {new Date().getUTCFullYear()} Zest · Independent commercial build · Built on the
              MIT-licensed WACRM foundation (Arnas Donauskas).
            </span>
            <span>Early-access validation pricing · Live subscription billing disabled</span>
          </div>
        </div>
      </footer>
    </>
  );
}
