"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  AlertTriangle,
  ArrowDown,
  CheckCircle2,
  GitBranch,
  Play,
  RotateCcw,
} from "lucide-react";

import { EASING, SPRING, VIEWPORT_REVEAL, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { HoverPatternLayer } from "./landing-patterns";

type WindowMode = "open" | "closed";

export function LandingAutomationSection() {
  const reducedMotion = useReducedMotion();
  const [windowMode, setWindowMode] = useState<WindowMode>("open");
  const [flowStep, setFlowStep] = useState<number>(3);
  const [hasRanOnce, setHasRanOnce] = useState(false);
  const timeoutsRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timeoutsRef.current.forEach((id) => window.clearTimeout(id));
    timeoutsRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const runDemo = useCallback(
    (nextMode?: WindowMode) => {
      clearTimers();
      if (nextMode) {
        setWindowMode(nextMode);
      }
      setHasRanOnce(true);

      if (reducedMotion) {
        setFlowStep(3);
        return;
      }

      setFlowStep(0);
      timeoutsRef.current.push(
        window.setTimeout(() => setFlowStep(1), 260),
        window.setTimeout(() => setFlowStep(2), 680),
        window.setTimeout(() => setFlowStep(3), 1080),
      );
    },
    [clearTimers, reducedMotion],
  );

  // Packet positions aligned with the 5-track desktop workflow container:
  // Track 1: Wire 1 gutter (cx: 8 -> 64) or Track 2: Branch splitter gutter (cx: 8 -> 84, cy: 110 -> 50 / 170)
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
      id="automate"
      aria-label="Interactive follow-up automation demonstration"
      className="border-y border-[#E2E6ED] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
              Smart Rules &amp; Consent Protection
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
              See how Zest routes incoming messages, checks customer permission and timing rules, and
              stops non-compliant messages automatically.
            </p>
          </div>

          {/* Interactive Scenario Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="automation-mode-open"
              onClick={() => runDemo("open")}
              aria-pressed={windowMode === "open"}
              className={cn(
                "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors",
                windowMode === "open"
                  ? "border-[#0369A1] bg-[#E0F2FE] text-[#0369A1]"
                  : "border-[#E2E6ED] bg-[#F5F6F8] text-[#4B5563] hover:text-[#0E1116]",
              )}
            >
              Inside 24h reply window
            </button>
            <button
              type="button"
              data-testid="automation-mode-closed"
              onClick={() => runDemo("closed")}
              aria-pressed={windowMode === "closed"}
              className={cn(
                "rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors",
                windowMode === "closed"
                  ? "border-[#B45309] bg-[#FEF9C3] text-[#0E1116]"
                  : "border-[#E2E6ED] bg-[#F5F6F8] text-[#4B5563] hover:text-[#0E1116]",
              )}
            >
              Window closed
            </button>
            <button
              type="button"
              data-testid="automation-run-btn"
              onClick={() => runDemo()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAB308] bg-[#FACC15] px-4 py-2 text-xs font-semibold text-[#0E1116] transition-colors hover:bg-[#EAB308]"
            >
              {hasRanOnce ? (
                <>
                  <RotateCcw className="size-3.5" aria-hidden="true" />
                  <span>Replay demo</span>
                </>
              ) : (
                <>
                  <Play className="size-3.5" aria-hidden="true" />
                  <span>Run demo</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Connected Branching Flow Canvas */}
        <div
          data-testid="automation-stage"
          data-mode={windowMode}
          data-step={flowStep}
          className="group relative mt-8 overflow-hidden rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-5 sm:p-8"
        >
          <HoverPatternLayer variant="automation" />

          {/* Dedicated 5-track desktop grid so SVG connector wires NEVER overlap cards */}
          <div className="relative z-10 grid items-center gap-4 lg:grid-cols-[1fr_72px_1fr_92px_1.2fr] lg:gap-0">
            {/* NODE 1: Incoming Message */}
            <motion.div
              animate={reducedMotion ? undefined : { scale: flowStep === 0 ? 1.015 : 1 }}
              transition={SPRING.snappy}
              className={cn(
                "rounded-xl border bg-white p-4 transition-colors",
                flowStep >= 0
                  ? "border-[#0369A1] shadow-[0_6px_18px_-10px_rgba(3,105,161,0.3)]"
                  : "border-[#E2E6ED]",
              )}
            >
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span className="text-[#0369A1]">01 · Incoming message</span>
                <span className="rounded bg-[#E0F2FE] px-1.5 py-0.5 text-[10px] text-[#0369A1]">
                  Received
                </span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#0E1116]">
                Customer asks about a visit
              </p>
              <p className="mt-1 text-xs text-[#4B5563]">
                New customer message received from Rohan Kulkarni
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
                  transition={{ duration: 0.34, ease: EASING.emphasizedOut }}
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
                    transition={{ duration: 0.32, ease: EASING.emphasizedOut }}
                  />
                ) : null}
              </svg>
            </div>

            <div className="flex justify-center text-[#0369A1] lg:hidden" aria-hidden="true">
              <ArrowDown className="size-4" />
            </div>

            {/* NODE 2: Check Reply Window & Permission */}
            <motion.div
              animate={reducedMotion ? undefined : { scale: flowStep === 1 ? 1.02 : 1 }}
              transition={SPRING.snappy}
              className={cn(
                "rounded-xl border bg-white p-4 transition-colors",
                flowStep >= 1
                  ? "border-[#EAB308] bg-[#FFFDF2] ring-1 ring-[#FDE047]"
                  : "border-[#E2E6ED] opacity-80",
              )}
            >
              <div className="flex items-center justify-between text-[11px] font-semibold">
                <span className="inline-flex items-center gap-1 text-[#0369A1]">
                  <GitBranch className="size-3.5" aria-hidden="true" />
                  <span>02 · Check if message can be sent</span>
                </span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-[#0E1116]">
                Choose what happens next
              </p>
              <p className="mt-1 text-xs text-[#4B5563]">
                {windowMode === "open"
                  ? "Customer replied inside 24 hours — normal follow-up allowed"
                  : "24-hour reply window closed — free-form reply stopped"}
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
                  transition={{ duration: 0.36, ease: EASING.emphasizedOut }}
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
                  transition={{ duration: 0.36, ease: EASING.emphasizedOut }}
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
                    transition={{ duration: 0.34, ease: EASING.emphasizedOut }}
                  />
                ) : null}
              </svg>
            </div>

            <div className="flex justify-center text-[#0369A1] lg:hidden" aria-hidden="true">
              <ArrowDown className="size-4" />
            </div>

            {/* NODE 3: Exclusive Branch Outcomes */}
            <div className="space-y-3">
              {/* Branch A: Inside 24h -> Follow-up Prepared */}
              <motion.div
                data-testid="automation-branch-open"
                animate={
                  reducedMotion
                    ? undefined
                    : {
                        opacity: windowMode === "open" && flowStep >= 2 ? 1 : 0.42,
                        scale: windowMode === "open" && flowStep === 3 ? 1.015 : 1,
                      }
                }
                transition={SPRING.snappy}
                className={cn(
                  "rounded-xl border p-3.5 text-xs transition-colors",
                  windowMode === "open" && flowStep >= 2
                    ? "border-[#15803D] bg-white shadow-xs"
                    : "border-[#E2E6ED] bg-white",
                )}
              >
                <div className="flex items-center justify-between gap-2 font-semibold text-[#0E1116]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="size-3.5 text-[#15803D]" aria-hidden="true" />
                    <span>Assign team &amp; prepare follow-up</span>
                  </span>
                  <span className="rounded bg-[#DCFCE7] px-2 py-0.5 text-[10.5px] font-bold text-[#15803D]">
                    {windowMode === "open" && flowStep >= 3
                      ? "Automatic action completed"
                      : "When window open"}
                  </span>
                </div>
                <p className="mt-1 text-[#4B5563]">
                  Assigns Ananya Sharma and prepares confirmation inside Inbox.
                </p>
              </motion.div>

              {/* Branch B: Window Closed -> Message Needs Review */}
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
                  "rounded-xl border p-3.5 text-xs transition-colors",
                  windowMode === "closed" && flowStep >= 2
                    ? "border-[#B45309] bg-[#FFFBEB] shadow-xs"
                    : "border-[#E2E6ED] bg-white",
                )}
              >
                <div className="flex items-center justify-between gap-2 font-semibold text-[#0E1116]">
                  <span className="inline-flex items-center gap-1.5">
                    <AlertTriangle className="size-3.5 text-[#B45309]" aria-hidden="true" />
                    <span>Message needs review</span>
                  </span>
                  <span className="rounded bg-[#FEF3C7] px-2 py-0.5 text-[10.5px] font-bold text-[#B45309]">
                    {windowMode === "closed" && flowStep >= 3
                      ? "Needs approved template"
                      : "When window closed"}
                  </span>
                </div>
                <p className="mt-1 text-[#4B5563]">
                  Free-form reply held safely. Pick a pre-approved WhatsApp template and confirm
                  customer permission first.
                </p>
              </motion.div>
            </div>
          </div>

          <div
            aria-live="polite"
            className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E6ED] pt-4 text-xs text-[#4B5563]"
          >
            <span>
              {flowStep < 3
                ? "Running example workflow step by step..."
                : windowMode === "open"
                  ? "Status: Inside 24h window — team assigned and follow-up ready."
                  : "Status: Window closed — Message needs review before any template is sent."}
            </span>
            <span className="font-semibold text-[#0369A1]">
              Example workflow · No real messages sent
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
