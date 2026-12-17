"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  AlertTriangle,
  ArrowDown,
  CheckCircle2,
  GitBranch,
  Pause,
  Play,
  RotateCcw,
  UserCheck,
} from "lucide-react";

import { EASING, SPRING, VIEWPORT_REVEAL, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type WindowMode = "open" | "closed";

interface AutoDemoState {
  windowMode: WindowMode;
  flowStep: 0 | 1 | 2 | 3;
  playing: boolean;
  cycleCount: number;
}

type AutoDemoAction =
  | { type: "TICK" }
  | { type: "SELECT_SCENARIO"; mode: WindowMode; immediateFinal?: boolean }
  | { type: "REPLAY"; immediateFinal?: boolean }
  | { type: "TOGGLE_PLAY" };

function autoDemoReducer(state: AutoDemoState, action: AutoDemoAction): AutoDemoState {
  switch (action.type) {
    case "TICK": {
      if (state.flowStep < 3) {
        return { ...state, flowStep: (state.flowStep + 1) as 0 | 1 | 2 | 3 };
      }
      // After reading pause at step 3, switch seamlessly to alternate scenario
      return {
        ...state,
        windowMode: state.windowMode === "open" ? "closed" : "open",
        flowStep: 0,
        cycleCount: state.cycleCount + 1,
      };
    }
    case "SELECT_SCENARIO":
      return {
        ...state,
        windowMode: action.mode,
        flowStep: action.immediateFinal ? 3 : 0,
        playing: !action.immediateFinal,
      };
    case "REPLAY":
      return {
        ...state,
        flowStep: action.immediateFinal ? 3 : 0,
        playing: !action.immediateFinal,
        cycleCount: state.cycleCount + 1,
      };
    case "TOGGLE_PLAY":
      return {
        ...state,
        playing: !state.playing,
      };
  }
}

export function LandingAutomationSection() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);

  const [state, dispatch] = useReducer(autoDemoReducer, {
    windowMode: "open",
    flowStep: 0,
    playing: true,
    cycleCount: 0,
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
      { threshold: 0.22 },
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

  const canAutoRun = !reducedMotion && state.playing && inView && tabVisible;

  useEffect(() => {
    if (!canAutoRun) return;
    // Step timings: 0->1 (700ms), 1->2 (950ms), 2->3 (900ms), hold on 3 before rotating scenario (2600ms)
    const delayMs =
      state.flowStep === 0
        ? 700
        : state.flowStep === 1
          ? 950
          : state.flowStep === 2
            ? 900
            : 2600;
    const timer = window.setTimeout(() => dispatch({ type: "TICK" }), delayMs);
    return () => window.clearTimeout(timer);
  }, [canAutoRun, state.flowStep, state.windowMode, state.cycleCount]);

  const { windowMode, flowStep: rawStep } = state;
  const flowStep = reducedMotion && state.cycleCount === 0 && !canAutoRun ? 3 : rawStep;

  const packetOnWire1 = flowStep <= 1;
  const wire1PacketX = flowStep === 0 ? 10 : 62;
  const branchPacket =
    flowStep <= 1
      ? { x: 6, y: 110 }
      : flowStep === 2
        ? { x: 46, y: windowMode === "open" ? 80 : 140 }
        : { x: 84, y: windowMode === "open" ? 50 : 170 };

  return (
    <section
      ref={sectionRef}
      id="automate"
      aria-label="Automatic follow-up workflow demonstration"
      className="border-y border-[#E2E6ED] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
              Automatic Routing &amp; Permission Safety
            </p>
            <motion.h2
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REVEAL}
              transition={{ duration: 0.48, ease: EASING.emphasizedOut }}
              className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1116] sm:text-4xl"
            >
              Less manual work. More time for customers.
            </motion.h2>
            <p className="mt-3 text-base text-[#4B5563]">
              Let Zest handle routine steps while your team focuses on customers.
            </p>
          </div>

          {/* Scenario & Playback Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="automation-mode-open"
              onClick={() => dispatch({ type: "SELECT_SCENARIO", mode: "open", immediateFinal: reducedMotion })}
              aria-pressed={windowMode === "open"}
              className={cn(
                "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors",
                windowMode === "open"
                  ? "border-[#0369A1] bg-[#E0F2FE] text-[#0369A1]"
                  : "border-[#E2E6ED] bg-white text-[#4B5563] hover:text-[#0E1116]",
              )}
            >
              Inside 24h reply window
            </button>
            <button
              type="button"
              data-testid="automation-mode-closed"
              onClick={() => dispatch({ type: "SELECT_SCENARIO", mode: "closed", immediateFinal: reducedMotion })}
              aria-pressed={windowMode === "closed"}
              className={cn(
                "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors",
                windowMode === "closed"
                  ? "border-[#EAB308] bg-[#FEF9C3] text-[#0E1116]"
                  : "border-[#E2E6ED] bg-white text-[#4B5563] hover:text-[#0E1116]",
              )}
            >
              Window closed
            </button>
            <button
              type="button"
              data-testid="automation-pause-btn"
              onClick={() => dispatch({ type: "TOGGLE_PLAY" })}
              aria-label={!reducedMotion && state.playing ? "Pause workflow demo" : "Play workflow demo"}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E6ED] bg-white px-3 py-2 text-xs font-semibold text-[#0E1116] transition-colors hover:border-[#CBD5E1]"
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
              data-testid="automation-run-btn"
              onClick={() => dispatch({ type: "REPLAY", immediateFinal: reducedMotion })}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAB308] bg-[#FACC15] px-4 py-2 text-xs font-semibold text-[#0E1116] transition-colors hover:bg-[#EAB308]"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span>Replay demo</span>
            </button>
          </div>
        </div>

        {/* Crisp white workflow card container over global #F5F6F8 background */}
        <div
          data-testid="automation-stage"
          data-mode={windowMode}
          data-step={flowStep}
          data-playing={canAutoRun ? "true" : "false"}
          className="mt-8 rounded-2xl border border-[#E2E6ED] bg-white p-5 shadow-[0_20px_50px_-24px_rgba(14,17,22,0.08)] sm:p-8"
        >
          {/* Dedicated 5-track desktop grid so SVG connector wires NEVER overlap cards */}
          <div className="grid items-center gap-4 lg:grid-cols-[1fr_72px_1fr_92px_1.2fr] lg:gap-0">
            {/* NODE 1: Incoming Customer Message */}
            <motion.div
              animate={reducedMotion ? undefined : { scale: flowStep === 0 ? 1.015 : 1 }}
              transition={SPRING.snappy}
              className={cn(
                "rounded-xl border bg-[#F5F6F8] p-4 transition-colors",
                flowStep >= 0
                  ? "border-[#0369A1] bg-white shadow-[0_6px_18px_-10px_rgba(3,105,161,0.22)]"
                  : "border-[#E2E6ED]",
              )}
            >
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span className="text-[#0369A1]">01 · New customer message</span>
                <span className="rounded bg-[#E0F2FE] px-1.5 py-0.5 text-[10px] text-[#0369A1]">
                  {flowStep === 0 ? "Arriving" : "Started"}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#0E1116]">
                &ldquo;Can I visit Block B this weekend?&rdquo;
              </p>
              <p className="mt-1 text-xs text-[#4B5563]">
                Sent by Rohan Kulkarni · Checking what the customer needs
              </p>
            </motion.div>

            {/* CONNECTOR 1 (Node 1 -> Node 2) */}
            <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
              <svg viewBox="0 0 72 40" fill="none" className="h-10 w-full overflow-visible">
                <line x1="0" y1="20" x2="72" y2="20" stroke="#CBD5E1" strokeWidth="2.2" />
                <motion.line
                  x1="0"
                  y1="20"
                  x2="72"
                  y2="20"
                  stroke="#0369A1"
                  strokeWidth="2.75"
                  initial={false}
                  animate={{ pathLength: flowStep >= 1 ? 1 : 0 }}
                  transition={{ duration: 0.38, ease: EASING.emphasizedOut }}
                />
                {packetOnWire1 ? (
                  <motion.circle
                    data-testid="automation-signal-packet"
                    cx={wire1PacketX}
                    cy={20}
                    r={6.5}
                    fill="#FACC15"
                    stroke="#0E1116"
                    strokeWidth="2"
                    initial={false}
                    animate={{ cx: wire1PacketX }}
                    transition={{ duration: 0.36, ease: EASING.emphasizedOut }}
                  />
                ) : null}
              </svg>
            </div>

            <div className="flex justify-center text-[#0369A1] lg:hidden" aria-hidden="true">
              <ArrowDown className="size-4" />
            </div>

            {/* NODE 2: Check Reply Window & Needs */}
            <motion.div
              animate={reducedMotion ? undefined : { scale: flowStep === 1 ? 1.02 : 1 }}
              transition={SPRING.snappy}
              className={cn(
                "rounded-xl border bg-white p-4 transition-colors",
                flowStep >= 1
                  ? "border-[#EAB308] ring-2 ring-[#FEF9C3]"
                  : "border-[#E2E6ED] opacity-70",
              )}
            >
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1 text-[#0369A1]">
                  <GitBranch className="size-3.5" aria-hidden="true" />
                  <span>02 · Choose what happens next</span>
                </span>
                {flowStep === 1 ? (
                  <span className="rounded bg-[#FEF9C3] px-1.5 py-0.5 text-[10px] font-bold text-[#0E1116]">
                    Checking...
                  </span>
                ) : null}
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#0E1116]">
                Check message permission &amp; owner
              </p>
              <p className="mt-1 text-xs text-[#4B5563]">
                {flowStep === 1
                  ? "Checking whether a direct reply can be sent right now..."
                  : windowMode === "open"
                    ? "Inside 24-hour window — normal team reply allowed"
                    : "24-hour window closed — approved template required"}
              </p>
            </motion.div>

            {/* CONNECTOR 2 (Node 2 -> Upper / Lower Branches) */}
            <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
              <svg viewBox="0 0 92 220" fill="none" className="h-[220px] w-full overflow-visible">
                {/* Upper Branch */}
                <path d="M 0 110 C 44 110, 48 50, 92 50" stroke="#CBD5E1" strokeWidth="2.2" />
                <motion.path
                  d="M 0 110 C 44 110, 48 50, 92 50"
                  stroke="#15803D"
                  strokeWidth="2.8"
                  initial={false}
                  animate={{
                    pathLength: windowMode === "open" && flowStep >= 2 ? 1 : 0,
                    opacity: windowMode === "open" ? 1 : 0.2,
                  }}
                  transition={{ duration: 0.4, ease: EASING.emphasizedOut }}
                />

                {/* Lower Branch */}
                <path d="M 0 110 C 44 110, 48 170, 92 170" stroke="#CBD5E1" strokeWidth="2.2" />
                <motion.path
                  d="M 0 110 C 44 110, 48 170, 92 170"
                  stroke="#B45309"
                  strokeWidth="2.8"
                  initial={false}
                  animate={{
                    pathLength: windowMode === "closed" && flowStep >= 2 ? 1 : 0,
                    opacity: windowMode === "closed" ? 1 : 0.2,
                  }}
                  transition={{ duration: 0.4, ease: EASING.emphasizedOut }}
                />

                {!packetOnWire1 ? (
                  <motion.circle
                    data-testid="automation-signal-packet"
                    cx={branchPacket.x}
                    cy={branchPacket.y}
                    r={6.5}
                    fill="#FACC15"
                    stroke="#0E1116"
                    strokeWidth="2"
                    initial={false}
                    animate={{ cx: branchPacket.x, cy: branchPacket.y }}
                    transition={{ duration: 0.36, ease: EASING.emphasizedOut }}
                  />
                ) : null}
              </svg>
            </div>

            <div className="flex justify-center text-[#0369A1] lg:hidden" aria-hidden="true">
              <ArrowDown className="size-4" />
            </div>

            {/* NODE 3: Exclusive Branch Outcomes */}
            <div className="space-y-3">
              {/* Branch A: Open Window -> Assign Team + Prepare Follow-Up */}
              <motion.div
                data-testid="automation-branch-open"
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        opacity: windowMode === "open" && flowStep >= 2 ? 1 : 0.45,
                        scale: windowMode === "open" && flowStep === 3 ? 1.015 : 1,
                      }
                }
                transition={SPRING.snappy}
                className={cn(
                  "rounded-xl border bg-white p-3.5 text-xs transition-colors",
                  windowMode === "open" && flowStep >= 2
                    ? "border-[#15803D] shadow-xs"
                    : "border-[#E2E6ED]",
                )}
              >
                <div className="flex items-center justify-between gap-2 font-semibold text-[#0E1116]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>Assign team &amp; prepare follow-up</span>
                  </span>
                  <span className="rounded bg-[#DCFCE7] px-2 py-0.5 text-[10.5px] font-bold text-[#15803D]">
                    {windowMode === "open" && flowStep >= 3
                      ? "Follow-up ready"
                      : "When window open"}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-[#4B5563]">
                  <span className="inline-flex items-center gap-1 rounded bg-[#E0F2FE] px-2 py-0.5 font-semibold text-[#0369A1]">
                    <UserCheck className="size-3" aria-hidden="true" />
                    Ananya Sharma
                  </span>
                  <span>Confirm Saturday 11 AM visit prepared in Inbox</span>
                </div>
              </motion.div>

              {/* Branch B: Closed Window -> Message Needs Review */}
              <motion.div
                data-testid="automation-branch-closed"
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        opacity: windowMode === "closed" && flowStep >= 2 ? 1 : 0.45,
                        scale: windowMode === "closed" && flowStep === 3 ? 1.015 : 1,
                      }
                }
                transition={SPRING.snappy}
                className={cn(
                  "rounded-xl border bg-white p-3.5 text-xs transition-colors",
                  windowMode === "closed" && flowStep >= 2
                    ? "border-[#EAB308] ring-1 ring-[#FEF9C3] shadow-xs"
                    : "border-[#E2E6ED]",
                )}
              >
                <div className="flex items-center justify-between gap-2 font-semibold text-[#0E1116]">
                  <span className="inline-flex items-center gap-1.5">
                    <AlertTriangle className="size-3.5 text-[#B45309]" aria-hidden="true" />
                    <span>Review required</span>
                  </span>
                  <span className="rounded bg-[#FEF3C7] px-2 py-0.5 text-[10.5px] font-bold text-[#B45309]">
                    {windowMode === "closed" && flowStep >= 3
                      ? "Needs approved template"
                      : "When window closed"}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] text-[#4B5563]">
                  Free-form reply held safely. Pick an approved WhatsApp template and confirm
                  customer permission first.
                </p>
              </motion.div>
            </div>
          </div>

          <div
            aria-live="polite"
            className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E6ED] pt-4 text-xs text-[#4B5563]"
          >
            <span className="font-medium text-[#0E1116]">
              {flowStep === 0
                ? "Step 1: New customer enquiry enters workflow..."
                : flowStep === 1
                  ? "Step 2: Checking message rules and what happens next..."
                  : flowStep === 2
                    ? windowMode === "open"
                      ? "Step 3: Inside 24h window — assigning Ananya Sharma..."
                      : "Step 3: 24h window closed — switching to template review path..."
                    : windowMode === "open"
                      ? "Your team's next step is ready."
                      : "Review required: choose an approved template before sending."}
            </span>
            <span className="font-semibold text-[#0369A1]">
              Interactive demo — example data · No real messages sent
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
