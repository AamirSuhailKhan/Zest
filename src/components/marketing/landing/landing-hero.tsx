"use client";

import Link from "next/link";
import {
  useEffect,
  useReducer,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  Columns3,
  Inbox,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Tag,
  UserCheck,
  Zap,
} from "lucide-react";

import { ZestMark } from "@/components/brand/zest-logo";
import { NumberTicker } from "@/components/ui/number-ticker";
import { useLandingSession } from "@/hooks/use-landing-session";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";
import { DURATION, EASING, SPRING, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { HERO_CUSTOMER, JOURNEY_STAGES } from "./landing-data";

interface JourneyState {
  stepIdx: number;
  playing: boolean;
  replayKey: number;
  showDraft: boolean;
}

type JourneyAction =
  | { type: "ADVANCE" }
  | { type: "SELECT_STEP"; index: number }
  | { type: "TOGGLE_PLAY" }
  | { type: "REPLAY" }
  | { type: "TOGGLE_DRAFT" };

const INITIAL_JOURNEY_STATE: JourneyState = {
  stepIdx: 0,
  playing: true,
  replayKey: 0,
  showDraft: false,
};

function journeyReducer(state: JourneyState, action: JourneyAction): JourneyState {
  switch (action.type) {
    case "ADVANCE":
      return {
        ...state,
        stepIdx: (state.stepIdx + 1) % JOURNEY_STAGES.length,
      };
    case "SELECT_STEP":
      return {
        ...state,
        playing: false,
        stepIdx: Math.max(0, Math.min(JOURNEY_STAGES.length - 1, action.index)),
      };
    case "TOGGLE_PLAY":
      return {
        ...state,
        playing: !state.playing,
      };
    case "REPLAY":
      return {
        stepIdx: 0,
        playing: true,
        replayKey: state.replayKey + 1,
        showDraft: false,
      };
    case "TOGGLE_DRAFT":
      return {
        ...state,
        playing: false,
        showDraft: !state.showDraft,
      };
  }
}

const STEP_WIRE_PROGRESS = [0.22, 0.45, 0.62, 0.84, 1] as const;
const STEP_SIGNAL_POSITIONS = [
  { x: 325, y: 156 },
  { x: 432, y: 156 },
  { x: 500, y: 156 },
  { x: 642, y: 156 },
  { x: 705, y: 156 },
] as const;

export function LandingHero() {
  const reducedMotion = useReducedMotion();
  const { isAuthenticated } = useLandingSession();
  const cta = resolveLandingAuthCta(isAuthenticated);

  const [state, dispatch] = useReducer(journeyReducer, INITIAL_JOURNEY_STATE);
  const [isVisible, setIsVisible] = useState(true);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  // Pause timers when hero leaves viewport
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Pause timers when browser tab is hidden
  useEffect(() => {
    if (typeof document === "undefined") return;
    const syncVisibility = () => {
      setIsTabHidden(document.visibilityState === "hidden");
    };
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  // Single synchronized interval advancing stages 0..4 cleanly
  useEffect(() => {
    if (!state.playing || !isVisible || isTabHidden || reducedMotion) return;
    const id = window.setInterval(() => {
      dispatch({ type: "ADVANCE" });
    }, 3200);
    return () => window.clearInterval(id);
  }, [state.playing, isVisible, isTabHidden, reducedMotion, state.replayKey]);

  const active = JOURNEY_STAGES[state.stepIdx];
  const wireProgress = STEP_WIRE_PROGRESS[state.stepIdx];
  const packetPos = STEP_SIGNAL_POSITIONS[state.stepIdx];

  const handleTabKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      dispatch({
        type: "SELECT_STEP",
        index: (state.stepIdx + 1) % JOURNEY_STAGES.length,
      });
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      dispatch({
        type: "SELECT_STEP",
        index: (state.stepIdx - 1 + JOURNEY_STAGES.length) % JOURNEY_STAGES.length,
      });
    } else if (e.key === "Home") {
      e.preventDefault();
      dispatch({ type: "SELECT_STEP", index: 0 });
    } else if (e.key === "End") {
      e.preventDefault();
      dispatch({ type: "SELECT_STEP", index: JOURNEY_STAGES.length - 1 });
    }
  };

  return (
    <section className="mx-auto max-w-[1240px] px-4 pt-7 pb-14 sm:px-6 sm:pt-11 sm:pb-20 lg:px-8">
      {/* Editorial Asymmetric Hero Header */}
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DURATION.state, ease: EASING.emphasizedOut }}
          className="inline-flex items-center gap-2 rounded-full border border-[#E2E6ED] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0E1116]"
        >
          <span className="size-2 rounded-full bg-[#FACC15] ring-2 ring-[#FEF9C3]" />
          <span>WhatsApp Workspace for Growing Businesses</span>
        </motion.div>

        <h1 className="mt-5 font-display text-[clamp(2.25rem,4.9vw,4.25rem)] font-semibold tracking-[-0.035em] leading-[1.05] text-[#0E1116]">
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={reducedMotion ? false : { y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.52, ease: EASING.emphasizedOut }}
            >
              Every conversation.
            </motion.span>
          </span>
          <span className="mt-1 block overflow-hidden">
            <motion.span
              className="inline-block text-[#0369A1]"
              initial={reducedMotion ? false : { y: "100%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.56, delay: 0.08, ease: EASING.emphasizedOut }}
            >
              A new opportunity.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42, delay: 0.16, ease: EASING.emphasizedOut }}
          className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563] sm:text-[17.5px]"
        >
          Manage customer messages, organize your sales and follow up with the right people — all
          from one simple workspace.
        </motion.p>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.34, delay: 0.22, ease: EASING.emphasizedOut }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href={cta.primaryHref}
            className="group inline-flex h-11 items-center gap-2 rounded-full border border-[#EAB308] bg-[#FACC15] px-6 text-sm font-semibold text-[#0E1116] transition-colors duration-150 hover:bg-[#EAB308] active:scale-[0.98]"
          >
            <span>{isAuthenticated ? "Open dashboard" : "Get started"}</span>
            <ArrowRight
              className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="/demo"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-[#E2E6ED] bg-white px-6 text-sm font-semibold text-[#0E1116] transition-colors duration-150 hover:border-[#BAE6FD] hover:bg-[#E0F2FE]/45 hover:text-[#0369A1]"
          >
            <span>Try interactive demo</span>
          </Link>
        </motion.div>
      </div>

      {/* Restored Connected Workflow Canvas + Synchronized 5-Stage Journey */}
      <motion.div
        ref={stageRef}
        data-testid="hero-stage"
        data-step={state.stepIdx}
        data-playing={state.playing ? "true" : "false"}
        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.62, delay: 0.24, ease: EASING.emphasizedOut }}
        className="mt-10 overflow-hidden rounded-[26px] border border-[#D5E2EC] bg-white shadow-[0_24px_56px_-26px_rgba(14,17,22,0.14)] sm:mt-12"
      >
        {/* Top Journey Control Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E6ED] bg-[#F5F6F8] px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 font-semibold text-[#0E1116] ring-1 ring-[#E2E6ED]">
              <span
                className={cn(
                  "size-2 rounded-full",
                  state.playing && !reducedMotion ? "bg-[#FACC15]" : "bg-[#94A3B8]",
                )}
              />
              <span>Live customer journey</span>
            </span>
            <span className="text-[#4B5563]">
              Example: <strong className="text-[#0E1116]">{HERO_CUSTOMER.name}</strong> ·{" "}
              <span aria-live="polite">{active.headline}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="hero-pause-btn"
              onClick={() => dispatch({ type: "TOGGLE_PLAY" })}
              aria-label={state.playing ? "Pause sequence" : "Resume sequence"}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#E2E6ED] bg-white px-3 text-xs font-semibold text-[#0E1116] transition-colors hover:border-[#BAE6FD] hover:text-[#0369A1]"
            >
              {state.playing ? (
                <>
                  <Pause className="size-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="size-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </>
              )}
            </button>
            <button
              type="button"
              data-testid="hero-replay-btn"
              onClick={() => dispatch({ type: "REPLAY" })}
              aria-label="Replay journey from step 1"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#E2E6ED] bg-white px-3 text-xs font-semibold text-[#0E1116] transition-colors hover:border-[#BAE6FD] hover:text-[#0369A1]"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span>Replay</span>
            </button>
          </div>
        </div>

        {/* 5-Stage Keyboard-Accessible Journey Tabs */}
        <div
          role="tablist"
          aria-label="Customer journey stages"
          onKeyDown={handleTabKeyDown}
          className="grid grid-cols-2 border-b border-[#E2E6ED] bg-white sm:grid-cols-5"
        >
          {JOURNEY_STAGES.map((stage, idx) => {
            const isSelected = state.stepIdx === idx;
            const isDone = idx < state.stepIdx;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                data-testid={`hero-step-${idx}`}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => dispatch({ type: "SELECT_STEP", index: idx })}
                className={cn(
                  "relative border-b border-[#E2E6ED] px-3.5 py-2.5 text-left transition-colors sm:border-r sm:border-b-0 sm:last:border-r-0",
                  isSelected
                    ? "bg-[#E0F2FE]/45"
                    : "hover:bg-[#F5F6F8]/80",
                )}
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                  <span className={isSelected || isDone ? "text-[#0369A1]" : "text-[#64748B]"}>
                    Stage {stage.stepNumber}
                  </span>
                  {isDone ? (
                    <Check className="size-3 text-[#15803D]" aria-hidden="true" />
                  ) : null}
                </div>
                <span className="mt-0.5 block truncate text-xs font-semibold text-[#0E1116]">
                  {stage.label}
                </span>
                {isSelected ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "hero-journey-bar"}
                    transition={SPRING.snappy}
                    className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#FACC15]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Restored Visual Connected Flow Surface (Inbox -> Zest Hub -> Sales Pipeline) */}
        <div className="zl-stage" data-playing={state.playing && !reducedMotion ? "true" : "false"}>
          {/* Full-width Desktop SVG Bezier Flow Paths + Luminous Traveling Signal Packet */}
          <svg
            viewBox="0 0 1000 310"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="zl-stage-svg hidden lg:block"
          >
            {/* Base architectural bezier track (identical geometry to active glow path) */}
            <path
              d="M 296 156 C 365 156, 410 156, 500 156 C 585 156, 635 156, 704 156"
              stroke="#CBD5E1"
              strokeWidth="1.75"
              strokeDasharray="6 6"
            />

            {/* Animated active flow line synced to stage 0..4 */}
            <motion.path
              key={`wire-${state.replayKey}`}
              d="M 296 156 C 365 156, 410 156, 500 156 C 585 156, 635 156, 704 156"
              stroke="#0369A1"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={reducedMotion ? false : { pathLength: 0.08 }}
              animate={{ pathLength: wireProgress }}
              transition={{ duration: 0.55, ease: EASING.emphasizedOut }}
            />

            {/* Visible animated Signal Packet moving cleanly across left -> hub -> right */}
            <motion.circle
              data-testid="hero-signal-packet"
              cx={packetPos.x}
              cy={packetPos.y}
              r={state.playing ? 6.5 : 5.5}
              fill="#FACC15"
              stroke="#0E1116"
              strokeWidth="2"
              initial={false}
              animate={{
                cx: packetPos.x,
                cy: packetPos.y,
                scale: state.playing && !reducedMotion ? [1, 1.22, 1] : 1,
              }}
              transition={{
                cx: { duration: 0.52, ease: EASING.emphasizedOut },
                cy: { duration: 0.52, ease: EASING.emphasizedOut },
                scale: { duration: 1.4, repeat: state.playing && !reducedMotion ? Infinity : 0 },
              }}
            />
          </svg>

          <div className="zl-stage-grid">
            {/* LEFT CARD: Shared Inbox + Live Customer Info Strip */}
            <div className="zl-stage-card">
              <div className="zl-stage-card-head">
                <Inbox className="size-4 text-[#0369A1]" aria-hidden="true" />
                <span>Shared Inbox</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={active.badge}
                    initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: DURATION.fast }}
                    className={cn(
                      "zl-stage-card-pill",
                      active.unread
                        ? "!border-[#FDE047] !bg-[#FEF9C3] !text-[#0E1116]"
                        : "",
                    )}
                  >
                    {active.badge}
                  </motion.span>
                </AnimatePresence>
              </div>

              {/* Compact Customer Details & Assignment Bar */}
              <div className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] px-3 py-2.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-[#0E1116]">{HERO_CUSTOMER.name}</span>
                  {active.unread ? (
                    <span className="zl-dot" title="New unread message" aria-hidden="true" />
                  ) : (
                    <span className="inline-flex items-center gap-1 font-medium text-[#0369A1]">
                      <UserCheck className="size-3" aria-hidden="true" />
                      <span>{active.assignee}</span>
                    </span>
                  )}
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  <Tag className="size-3 text-[#64748B]" aria-hidden="true" />
                  {active.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-[#0E1116] ring-1 ring-[#E2E6ED]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Live Message Sequence */}
              <div className="space-y-1.5">
                <AnimatePresence mode="popLayout" initial={false}>
                  {active.inboxMessages.map((msg) => (
                    <motion.div
                      key={`${state.stepIdx}-${msg.id}`}
                      initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.22, ease: EASING.emphasizedOut }}
                      className={cn(
                        "rounded-xl px-3 py-2 text-[11.5px] leading-snug",
                        msg.sender === "customer"
                          ? "mr-4 border border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116]"
                          : msg.sender === "note"
                            ? "border border-[#FDE047] bg-[#FEF9C3]/80 text-[#0E1116]"
                            : "ml-4 border border-[#BAE6FD] bg-[#E0F2FE] text-[#0E1116]",
                      )}
                    >
                      <p>{msg.text}</p>
                      <span className="mt-0.5 block text-[10px] text-[#4B5563]">{msg.time}</span>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <button
                type="button"
                onClick={() => dispatch({ type: "TOGGLE_DRAFT" })}
                aria-expanded={state.showDraft}
                className="zl-ai-pill"
              >
                <Sparkles className="size-3 text-[#FACC15]" aria-hidden="true" />
                <span>Suggested reply ready</span>
              </button>

              <AnimatePresence initial={false}>
                {state.showDraft ? (
                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="zl-ai-draft-box"
                  >
                    {active.suggestedReply}
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Mobile Vertical Arrow Connector */}
            <div className="zl-mobile-connector" aria-hidden="true">
              <ArrowDown className="size-4" />
            </div>

            {/* CENTER HUB: Plain-English Action Pill + Tilted Zest Engine + Output Pill */}
            <div className="zl-hub-zone">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`evt-${active.engineEvent}`}
                  className="zl-node-pill"
                  initial={reducedMotion ? false : { opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.96 }}
                  transition={SPRING.snappy}
                >
                  <Zap className="size-3.5 text-[#0369A1]" aria-hidden="true" />
                  <span>{active.engineEvent}</span>
                </motion.div>
              </AnimatePresence>

              <motion.div
                className="zl-hub-core"
                whileHover={reducedMotion ? undefined : { scale: 1.05, rotate: -2 }}
                animate={
                  reducedMotion || !state.playing
                    ? { rotate: -6, y: 0 }
                    : { rotate: [-6, -3, -6], y: [0, -3, 0] }
                }
                transition={
                  reducedMotion
                    ? undefined
                    : { duration: 4.4, repeat: state.playing ? Infinity : 0, ease: "easeInOut" }
                }
                title="Zest Connected Workspace"
              >
                <ZestMark className="size-11 border-0 bg-transparent shadow-none" />
              </motion.div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`out-${active.engineOutput}`}
                  className="zl-node-pill"
                  initial={reducedMotion ? false : { opacity: 0, y: 6, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.96 }}
                  transition={SPRING.snappy}
                >
                  <span className="zl-check">
                    <Check className="size-2.5" aria-hidden="true" />
                  </span>
                  <span>{active.engineOutput}</span>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Mobile Vertical Arrow Connector */}
            <div className="zl-mobile-connector" aria-hidden="true">
              <ArrowDown className="size-4" />
            </div>

            {/* RIGHT CARD: Sales Pipeline + Follow-Up Status */}
            <div className="zl-stage-card">
              <div className="zl-stage-card-head">
                <Columns3 className="size-4 text-[#0369A1]" aria-hidden="true" />
                <span>Sales Pipeline</span>
                <span className="ml-auto text-[11px] font-medium text-[#64748B]">Example data</span>
              </div>

              <div className="zl-pipeline-pair">
                <button
                  type="button"
                  onClick={() => dispatch({ type: "SELECT_STEP", index: 0 })}
                  aria-pressed={active.pipelineStage === "New enquiry"}
                  className="zl-pipeline-box"
                >
                  <span className="zl-pipeline-bar" />
                  <small>New enquiry</small>
                  <b>₹48,000</b>
                </button>

                <button
                  type="button"
                  onClick={() => dispatch({ type: "SELECT_STEP", index: 3 })}
                  aria-pressed={active.pipelineStage !== "New enquiry"}
                  className="zl-pipeline-box"
                >
                  <span className="zl-pipeline-bar" />
                  <small>{active.pipelineStage === "Visit scheduled" ? "Visit slot" : "Qualified"}</small>
                  <b>
                    <NumberTicker
                      value={active.pipelineValueInr}
                      duration={0.4}
                      format={(n) => `₹${Math.round(n).toLocaleString("en-IN")}`}
                    />
                  </b>
                </button>
              </div>

              <div className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-3 text-xs">
                <div className="flex items-center justify-between text-[11px] text-[#4B5563]">
                  <span>Current stage</span>
                  <span className="font-semibold text-[#0E1116]">{active.pipelineStage}</span>
                </div>
                <p className="mt-1 text-[11px] text-[#4B5563]">{active.summary}</p>
              </div>

              <motion.div
                key={active.followUpStatus}
                initial={reducedMotion ? false : { opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold",
                  active.followUpReady
                    ? "border-[#EAB308] bg-[#FEF9C3] text-[#0E1116]"
                    : "border-[#BAE6FD] bg-[#E0F2FE]/65 text-[#0369A1]",
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-5 shrink-0 items-center justify-center rounded-full",
                    active.followUpReady
                      ? "bg-[#FACC15] text-[#0E1116]"
                      : "bg-white text-[#0369A1]",
                  )}
                >
                  <Check className="size-3" aria-hidden="true" />
                </span>
                <span>{active.followUpStatus}</span>
              </motion.div>
            </div>
          </div>

          {/* Subtle Stage Footer Strip */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#D5E2EC] pt-3 text-xs text-[#4B5563]">
            <span>Official WhatsApp Business Cloud API · Optional AI · Pause or replay anytime</span>
            <Link href="/demo" className="font-semibold text-[#0369A1] hover:underline">
              Open interactive workspace →
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
