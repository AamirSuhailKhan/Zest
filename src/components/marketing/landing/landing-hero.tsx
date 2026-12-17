"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Check,
  Inbox,
  Kanban,
  Pause,
  Play,
  RotateCcw,
  Tag,
  UserCheck,
} from "lucide-react";

import { NumberTicker } from "@/components/ui/number-ticker";
import { useLandingSession } from "@/hooks/use-landing-session";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";
import { DURATION, EASING, SPRING, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { HERO_CUSTOMER, HERO_SEQUENCE } from "./landing-data";

export function LandingHero() {
  const reducedMotion = useReducedMotion();
  const { isAuthenticated } = useLandingSession();
  const cta = resolveLandingAuthCta(isAuthenticated);

  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.1,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !visible || reducedMotion) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % HERO_SEQUENCE.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [playing, visible, reducedMotion]);

  const active = HERO_SEQUENCE[stepIdx];

  const handleSelectStep = (idx: number) => {
    setPlaying(false);
    setStepIdx(idx);
  };

  const handleReplay = () => {
    setStepIdx(0);
    setPlaying(true);
  };

  return (
    <section className="mx-auto max-w-[1240px] px-4 pt-8 pb-14 sm:px-6 sm:pt-12 sm:pb-20 lg:px-8">
      {/* Asymmetric Editorial Typography Header */}
      <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h1 className="font-display text-[clamp(2.25rem,4.45vw,4.1rem)] font-semibold tracking-[-0.035em] leading-[1.06] text-[#0E1116]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={reducedMotion ? false : { y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.56, ease: EASING.emphasizedOut }}
              >
                Your customers are on WhatsApp.
              </motion.span>
            </span>
            <span className="mt-1 block overflow-hidden text-[#0369A1]">
              <motion.span
                className="block"
                initial={reducedMotion ? false : { y: "100%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.58, delay: 0.08, ease: EASING.emphasizedOut }}
              >
                Your business should be too.
              </motion.span>
            </span>
          </h1>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.16, ease: EASING.emphasizedOut }}
          className="space-y-5 lg:col-span-5"
        >
          <p className="text-base leading-relaxed text-[#4B5563] sm:text-[17px]">
            Manage customer conversations, track sales opportunities and automate follow-ups from
            one connected workspace.
          </p>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.24, ease: EASING.emphasizedOut }}
            className="flex flex-wrap items-center gap-3"
          >
            <Link
              href={cta.primaryHref}
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#EAB308] bg-[#FACC15] px-5 text-sm font-semibold text-[#0E1116] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#EAB308] active:scale-[0.98]"
            >
              <span>{isAuthenticated ? "Open dashboard" : "Get started"}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#E2E6ED] bg-white px-5 text-sm font-semibold text-[#0E1116] transition-colors duration-150 hover:border-[#BAE6FD] hover:bg-[#E0F2FE]/45 hover:text-[#0369A1]"
            >
              <span>Try interactive demo</span>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Unified Product Sequence Choreography Frame */}
      <motion.div
        ref={containerRef}
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.2, ease: EASING.emphasizedOut }}
        className="mt-10 overflow-hidden rounded-2xl border border-[#E2E6ED] bg-white shadow-[0_22px_54px_-24px_rgba(14,17,22,0.12)] sm:mt-12"
      >
        {/* Top Sequence Bar with Pause & Replay */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E6ED] bg-[#F5F6F8] px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-xs font-semibold text-[#0E1116] ring-1 ring-[#E2E6ED]">
              <span
                className={cn(
                  "size-2 rounded-full",
                  playing && !reducedMotion ? "bg-[#FACC15]" : "bg-[#94A3B8]",
                )}
              />
              <span>Interactive Sequence</span>
            </span>
            <span className="text-xs text-[#4B5563]">
              Sample customer story: <strong className="text-[#0E1116]">{HERO_CUSTOMER.name}</strong>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause sequence" : "Play sequence"}
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E2E6ED] bg-white px-2.5 text-xs font-semibold text-[#0E1116] hover:border-[#BAE6FD] hover:text-[#0369A1]"
            >
              {playing ? (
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
              onClick={handleReplay}
              aria-label="Replay sequence from step 1"
              className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#E2E6ED] bg-white px-2.5 text-xs font-semibold text-[#0E1116] hover:border-[#BAE6FD] hover:text-[#0369A1]"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span>Replay</span>
            </button>
          </div>
        </div>

        {/* Interactive 5-Step Progress Track */}
        <div
          role="tablist"
          aria-label="Customer journey sequence steps"
          className="grid grid-cols-2 border-b border-[#E2E6ED] bg-white sm:grid-cols-5"
        >
          {HERO_SEQUENCE.map((item, idx) => {
            const isCurrent = stepIdx === idx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                onClick={() => handleSelectStep(idx)}
                className={cn(
                  "relative border-b border-[#E2E6ED] px-3.5 py-3 text-left transition-colors sm:border-r sm:border-b-0 sm:last:border-r-0",
                  isCurrent ? "bg-[#E0F2FE]/45" : "hover:bg-[#F5F6F8]/80",
                )}
              >
                <span className="block text-[11px] font-semibold text-[#0369A1]">
                  Step {idx + 1}
                </span>
                <span className="mt-0.5 block truncate text-xs font-semibold text-[#0E1116]">
                  {item.label}
                </span>
                {isCurrent ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "hero-step-underline"}
                    transition={SPRING.snappy}
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#FACC15]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* 3-Column Connected Workspace Preview Frame (Zero nested clutter) */}
        <div className="grid divide-y divide-[#E2E6ED] lg:grid-cols-[1.25fr_0.9fr_0.85fr] lg:divide-x lg:divide-y-0">
          {/* Column 1: Shared Inbox Conversation */}
          <div className="flex flex-col justify-between p-5 sm:p-6">
            <div>
              <div className="flex items-center justify-between gap-2 pb-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0E1116]">
                  <Inbox className="size-4 text-[#0369A1]" aria-hidden="true" />
                  <span>Shared Inbox</span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={active.unread ? "unread" : "active"}
                    initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: DURATION.fast }}
                    className={cn(
                      "rounded-md px-2 py-0.5 text-[11px] font-semibold",
                      active.unread
                        ? "bg-[#FEF9C3] text-[#0E1116] ring-1 ring-[#FDE047]"
                        : "bg-[#E0F2FE] text-[#0369A1]",
                    )}
                  >
                    {active.unread ? "1 Unread Enquiry" : active.badge}
                  </motion.span>
                </AnimatePresence>
              </div>

              <div className="space-y-2.5 border-t border-[#E2E6ED] pt-4">
                <AnimatePresence mode="popLayout" initial={false}>
                  {active.inboxMessages.map((msg) => (
                    <motion.div
                      key={`${stepIdx}-${msg.id}`}
                      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.24, ease: EASING.emphasizedOut }}
                      className={cn(
                        "rounded-xl px-3.5 py-2.5 text-xs leading-relaxed",
                        msg.sender === "customer"
                          ? "mr-8 border border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116]"
                          : msg.sender === "note"
                            ? "border border-[#FDE047] bg-[#FEF9C3]/75 text-[#0E1116]"
                            : "ml-8 border border-[#BAE6FD] bg-[#E0F2FE] text-[#0E1116]",
                      )}
                    >
                      <p>{msg.text}</p>
                      <span className="mt-1 block text-[10px] text-[#4B5563]">{msg.time}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#E2E6ED] pt-3 text-xs text-[#4B5563]">
              <span>{active.summary}</span>
            </div>
          </div>

          {/* Column 2: Customer Profile Context */}
          <div className="flex flex-col justify-between bg-[#F5F6F8]/55 p-5 sm:p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex size-8 items-center justify-center rounded-lg bg-[#E0F2FE] text-xs font-bold text-[#0369A1]">
                    RK
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0E1116]">{HERO_CUSTOMER.name}</p>
                    <p className="text-[11px] text-[#4B5563]">
                      {HERO_CUSTOMER.city} · {HERO_CUSTOMER.phone}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 border-t border-[#E2E6ED] pt-3.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-[#4B5563]">
                    <UserCheck className="size-3.5 text-[#0369A1]" aria-hidden="true" />
                    <span>Assigned owner</span>
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={active.assignee}
                      initial={reducedMotion ? false : { opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="font-semibold text-[#0E1116]"
                    >
                      {active.assignee}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <div className="space-y-1.5">
                  <span className="flex items-center gap-1.5 text-[#4B5563]">
                    <Tag className="size-3.5 text-[#0369A1]" aria-hidden="true" />
                    <span>Context tags</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {active.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        initial={reducedMotion ? false : { scale: 0.88, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={SPRING.snappy}
                        className="rounded-md border border-[#E2E6ED] bg-white px-2 py-0.5 text-[11px] font-medium text-[#0E1116]"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-4 border-t border-[#E2E6ED] pt-3 text-[11px] text-[#4B5563]">
              Sample customer record updated seamlessly beside chat history.
            </p>
          </div>

          {/* Column 3: Pipeline Opportunity & Follow-up Status */}
          <div className="flex flex-col justify-between p-5 sm:p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0E1116]">
                <Kanban className="size-4 text-[#0369A1]" aria-hidden="true" />
                <span>Sales Pipeline &amp; Follow-up</span>
              </div>

              <div className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-3.5">
                <div className="flex items-center justify-between text-[11px] text-[#4B5563]">
                  <span>Pipeline stage</span>
                  <span>Fictional example</span>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={active.pipelineStage}
                    initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm font-semibold text-[#0E1116]"
                  >
                    {active.pipelineStage}
                  </motion.p>
                </AnimatePresence>
                <p className="mt-1 font-mono text-lg font-semibold text-[#0369A1] tabular-nums">
                  <NumberTicker
                    value={active.pipelineValueInr}
                    duration={0.45}
                    format={(n) => `₹${Math.round(n).toLocaleString("en-IN")}`}
                  />
                </p>
              </div>

              <motion.div
                key={active.followUpStatus}
                initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl border p-3 text-xs font-semibold",
                  stepIdx === 4
                    ? "border-[#EAB308] bg-[#FEF9C3] text-[#0E1116]"
                    : "border-[#BAE6FD] bg-[#E0F2FE]/55 text-[#0369A1]",
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-5 shrink-0 items-center justify-center rounded-full",
                    stepIdx === 4 ? "bg-[#FACC15] text-[#0E1116]" : "bg-white text-[#0369A1]",
                  )}
                >
                  <Check className="size-3" aria-hidden="true" />
                </span>
                <span>{active.followUpStatus}</span>
              </motion.div>
            </div>

            <p className="mt-4 border-t border-[#E2E6ED] pt-3 text-[11px] text-[#4B5563]">
              Official WhatsApp Business Cloud API · Pause or replay anytime
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
