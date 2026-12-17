"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import {
  CheckCircle2,
  GitBranch,
  Inbox,
  Kanban,
  UserCheck,
} from "lucide-react";

import { EASING, SPRING, VIEWPORT_REVEAL, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { STORY_CHAPTERS } from "./landing-data";

export function LandingStory() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(3, Math.max(0, Math.floor(latest * 4)));
    setActiveChapter(idx);
  });

  // Scroll-scrubbed transforms tied directly to Lenis / native window scroll
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  const svgDraw = useTransform(scrollYProgress, [0.05, 0.92], [0.1, 1]);
  const subtleParallaxY = useTransform(scrollYProgress, [0, 1], [16, -16]);

  const current = STORY_CHAPTERS[activeChapter];

  return (
    <section
      aria-label="Customer journey from first message to follow-up"
      className="border-y border-[#E2E6ED] bg-white"
    >
      <div
        ref={containerRef}
        className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
            One Connected Workflow
          </p>
          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REVEAL}
            transition={{ duration: 0.48, ease: EASING.emphasizedOut }}
            className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1116] sm:text-4xl"
          >
            Follow one customer from hello through every follow-up step.
          </motion.h2>
        </div>

        {/* Sticky Desktop Split + Linear Mobile Fallback (No ancestor overflow:hidden blocking sticky) */}
        <div className="mt-12 grid items-start gap-12 lg:mt-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Left Column: 4 Scroll Chapters with Continuous Yellow-Blue Scroll Progress Rail */}
          <div className="relative pl-6 sm:pl-8">
            {/* Scroll-linked rail */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-0 w-[3px] overflow-hidden rounded-full bg-[#E2E6ED]"
            >
              <motion.div
                style={reducedMotion ? { scaleY: 1 } : { scaleY: railScaleY }}
                className="h-full w-full origin-top rounded-full bg-[#0369A1]"
              />
            </div>

            <div className="space-y-12 lg:space-y-24 lg:pb-12">
              {STORY_CHAPTERS.map((chapter, idx) => {
                const isActive = activeChapter === idx;
                return (
                  <motion.div
                    key={chapter.id}
                    id={chapter.id}
                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.45, ease: EASING.emphasizedOut }}
                    onClick={() => setActiveChapter(idx)}
                    className={cn(
                      "scroll-mt-24 cursor-pointer rounded-xl border p-5 transition-colors duration-200 sm:p-6",
                      isActive
                        ? "border-[#BAE6FD] bg-[#E0F2FE]/35"
                        : "border-transparent bg-transparent hover:border-[#E2E6ED] hover:bg-[#F5F6F8]/70",
                    )}
                  >
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-[#0369A1]">
                      <span
                        className={cn(
                          "inline-flex size-6 items-center justify-center rounded-md text-[11px] font-bold transition-colors",
                          isActive
                            ? "bg-[#FACC15] text-[#0E1116]"
                            : "bg-[#F5F6F8] text-[#4B5563]",
                        )}
                      >
                        {chapter.stepNumber}
                      </span>
                      <span>{chapter.eyebrow}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-[#0E1116] sm:text-2xl">
                      {chapter.headline}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
                      {chapter.copy}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sticky Live Morphing Stage */}
          <div className="lg:sticky lg:top-24">
            <motion.div
              style={reducedMotion ? undefined : { y: subtleParallaxY }}
              className="overflow-hidden rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] shadow-[0_20px_50px_-24px_rgba(14,17,22,0.12)]"
            >
              {/* Stage Top Header & Continuous Scroll-Drawn Connection Trace */}
              <div className="border-b border-[#E2E6ED] bg-white px-5 py-4 sm:px-6">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#0E1116]">
                    {current.stepNumber} · {current.eyebrow}
                  </span>
                  <span className="text-[#4B5563]">Scroll or click stages</span>
                </div>

                {/* Scroll-linked SVG trace spanning all 4 stages */}
                <svg
                  viewBox="0 0 400 28"
                  fill="none"
                  className="mt-3 h-7 w-full"
                  aria-hidden="true"
                >
                  <line
                    x1="20"
                    y1="14"
                    x2="380"
                    y2="14"
                    stroke="#E2E6ED"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <motion.line
                    x1="20"
                    y1="14"
                    x2="380"
                    y2="14"
                    stroke="#0369A1"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    style={reducedMotion ? { pathLength: 1 } : { pathLength: svgDraw }}
                  />
                  {[20, 140, 260, 380].map((cx, idx) => (
                    <circle
                      key={cx}
                      cx={cx}
                      cy="14"
                      r={activeChapter === idx ? 6 : 4.5}
                      fill={
                        activeChapter === idx
                          ? "#FACC15"
                          : activeChapter > idx
                            ? "#0369A1"
                            : "#FFFFFF"
                      }
                      stroke={activeChapter >= idx ? "#0E1116" : "#CBD5E1"}
                      strokeWidth="1.75"
                    />
                  ))}
                </svg>
              </div>

              {/* Morphing Chapter Visualization */}
              <div className="min-h-[340px] p-5 sm:p-7">
                <AnimatePresence mode="wait">
                  {activeChapter === 0 ? (
                    <motion.div
                      key="story-inbox"
                      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: EASING.emphasizedOut }}
                      className="rounded-xl border border-[#E2E6ED] bg-white p-5"
                    >
                      <div className="flex items-center justify-between border-b border-[#E2E6ED] pb-3">
                        <div className="flex items-center gap-2 text-xs font-semibold text-[#0E1116]">
                          <Inbox className="size-4 text-[#0369A1]" aria-hidden="true" />
                          <span>Shared Team Inbox · Rohan Kulkarni</span>
                        </div>
                        <span className="rounded-md bg-[#E0F2FE] px-2 py-0.5 text-[11px] font-semibold text-[#0369A1]">
                          22h reply window open
                        </span>
                      </div>

                      <div className="mt-4 space-y-3 text-xs leading-relaxed">
                        <div className="mr-10 rounded-xl bg-[#F5F6F8] p-3 text-[#0E1116]">
                          Hi, is Saturday 11 AM available for a walkthrough at Block B?
                        </div>
                        <motion.div
                          initial={reducedMotion ? false : { opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.12 }}
                          className="rounded-xl border border-[#FDE047] bg-[#FEF9C3]/75 p-3 text-[#0E1116]"
                        >
                          Internal team note: Assign weekend visits to Ananya Sharma.
                        </motion.div>
                        <div className="ml-10 rounded-xl bg-[#E0F2FE] p-3 text-[#0E1116]">
                          Hi Rohan! Yes, Saturday 11 AM is open. Reserved your walkthrough.
                        </div>
                      </div>
                    </motion.div>
                  ) : activeChapter === 1 ? (
                    <motion.div
                      key="story-crm"
                      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: EASING.emphasizedOut }}
                      className="rounded-xl border border-[#E2E6ED] bg-white p-5"
                    >
                      <div className="flex items-start justify-between gap-3 border-b border-[#E2E6ED] pb-4">
                        <div className="flex items-center gap-3">
                          <span className="inline-flex size-10 items-center justify-center rounded-lg bg-[#E0F2FE] text-sm font-bold text-[#0369A1]">
                            RK
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-[#0E1116]">Rohan Kulkarni</p>
                            <p className="text-xs text-[#4B5563]">
                              Crestline Homes (Sample) · Bengaluru
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#F5F6F8] px-2.5 py-1 text-xs font-medium text-[#0E1116]">
                          <UserCheck className="size-3.5 text-[#0369A1]" aria-hidden="true" />
                          <span>Ananya</span>
                        </span>
                      </div>

                      <div className="mt-4 grid gap-3 sm:grid-cols-2">
                        <div className="rounded-lg bg-[#F5F6F8] p-3 text-xs">
                          <span className="text-[#4B5563]">Recorded interest</span>
                          <p className="mt-0.5 font-semibold text-[#0E1116]">
                            Saturday 11 AM walkthrough
                          </p>
                        </div>
                        <div className="rounded-lg bg-[#F5F6F8] p-3 text-xs">
                          <span className="text-[#4B5563]">Tags attached</span>
                          <div className="mt-1 flex flex-wrap gap-1">
                            {["Site Visit", "Bengaluru", "Priority"].map((tag) => (
                              <span
                                key={tag}
                                className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-[#0E1116] ring-1 ring-[#E2E6ED]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 space-y-2 border-t border-[#E2E6ED] pt-3 text-xs text-[#4B5563]">
                        <p className="font-semibold text-[#0E1116]">Recent customer timeline</p>
                        <p>10:14 AM · WhatsApp enquiry received and logged automatically</p>
                        <p>10:16 AM · Ananya replied inside active service window</p>
                      </div>
                    </motion.div>
                  ) : activeChapter === 2 ? (
                    <motion.div
                      key="story-pipeline"
                      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: EASING.emphasizedOut }}
                      className="rounded-xl border border-[#E2E6ED] bg-white p-5"
                    >
                      <div className="flex items-center justify-between border-b border-[#E2E6ED] pb-3 text-xs">
                        <div className="flex items-center gap-2 font-semibold text-[#0E1116]">
                          <Kanban className="size-4 text-[#0369A1]" aria-hidden="true" />
                          <span>Sales Pipeline Board (Sample)</span>
                        </div>
                        <span className="text-[#4B5563]">Fictional values</span>
                      </div>

                      <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        {[
                          { stage: "New Enquiry", value: "₹48,000", active: false, note: "2 open leads" },
                          { stage: "Qualified", value: "₹1,20,000", active: true, note: "Rohan Kulkarni" },
                          { stage: "Visit Scheduled", value: "₹85,000", active: false, note: "Meera Nair" },
                        ].map((col) => (
                          <div
                            key={col.stage}
                            className={cn(
                              "rounded-lg border p-3.5",
                              col.active
                                ? "border-[#EAB308] bg-[#FEF9C3]/65"
                                : "border-[#E2E6ED] bg-[#F5F6F8]",
                            )}
                          >
                            <p className="text-[11px] font-semibold text-[#4B5563]">{col.stage}</p>
                            <p className="mt-1 font-mono text-base font-semibold text-[#0E1116] tabular-nums">
                              {col.value}
                            </p>
                            <motion.div
                              layout={reducedMotion ? false : true}
                              transition={SPRING.snappy}
                              className="mt-2.5 rounded-md border border-[#E2E6ED] bg-white p-2 text-[11px] font-medium text-[#0E1116]"
                            >
                              {col.note}
                            </motion.div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="story-automate"
                      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: EASING.emphasizedOut }}
                      className="rounded-xl border border-[#E2E6ED] bg-white p-5"
                    >
                      <div className="flex items-center justify-between border-b border-[#E2E6ED] pb-3 text-xs">
                        <div className="flex items-center gap-2 font-semibold text-[#0E1116]">
                          <GitBranch className="size-4 text-[#0369A1]" aria-hidden="true" />
                          <span>Consent-Aware Automation</span>
                        </div>
                        <span className="rounded-md bg-[#FEF9C3] px-2 py-0.5 text-[11px] font-semibold text-[#0E1116]">
                          Rule Active
                        </span>
                      </div>

                      <div className="mt-4 space-y-2.5 text-xs">
                        {[
                          { label: "Customer enquiry matched", note: "Weekend visit keyword" },
                          { label: "24h window & opt-in confirmed", note: "Permission check passed" },
                          { label: "Prepared Saturday morning reminder", note: "Ready for team review" },
                        ].map((node, idx) => (
                          <motion.div
                            key={node.label}
                            initial={reducedMotion ? false : { opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.08 }}
                            className="flex items-center justify-between rounded-lg border border-[#BAE6FD] bg-[#E0F2FE]/45 px-3.5 py-2.5"
                          >
                            <div>
                              <p className="font-semibold text-[#0E1116]">{node.label}</p>
                              <p className="text-[11px] text-[#4B5563]">{node.note}</p>
                            </div>
                            <CheckCircle2 className="size-4 shrink-0 text-[#0369A1]" aria-hidden="true" />
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
