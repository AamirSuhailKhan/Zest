"use client";

import { motion } from "motion/react";
import { EASING, useReducedMotion } from "@/lib/motion";

const PROBLEM_PANELS = [
  {
    id: "missed",
    title: "Missed WhatsApp enquiries",
    caption: "Customer enquiries arrive after office hours or during rush hours and sink below dozens of casual chats.",
    scene: "missed" as const,
  },
  {
    id: "scattered",
    title: "Scattered customer information",
    caption: "Addresses, budgets, and past promises stay locked inside separate personal handsets and handwritten notes.",
    scene: "scattered" as const,
  },
  {
    id: "delayed",
    title: "Delayed responses",
    caption: "With no clear queue or owner, two reps either leave a prospect waiting—or reply with conflicting answers.",
    scene: "delayed" as const,
  },
  {
    id: "followups",
    title: "Forgotten follow-ups",
    caption: "Warm buyers who asked for callbacks next Friday vanish silently once the chat thread leaves screen one.",
    scene: "followups" as const,
  },
  {
    id: "pipeline",
    title: "Disconnected sales workflows",
    caption: "Chatting on WhatsApp while copying lead updates manually into spreadsheets breaks deal visibility.",
    scene: "pipeline" as const,
  },
  {
    id: "manual",
    title: "Repetitive manual work",
    caption: "Re-typing brochures, batch timings, or location directions manually wastes hours of skilled team time.",
    scene: "manual" as const,
  },
] as const;

export function ProblemAndStatement() {
  const reducedMotion = useReducedMotion();

  return (
    <>
      {/* Section 10: Editorial Business Problem Panels */}
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#105641] uppercase dark:text-[#BDF9B5]">
              The everyday friction
            </p>
            <h2 className="mt-3 text-4xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Your customers are talking.{" "}
              <span className="font-serif italic text-[#105641] dark:text-[#BDF9B5]">
                Is your business keeping up?
              </span>
            </h2>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PROBLEM_PANELS.map((panel, idx) => (
              <motion.article
                key={panel.id}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: reducedMotion ? 0 : idx * 0.04,
                  ease: EASING.emphasizedOut,
                }}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-soft-1"
              >
                {/* Illustrated problem visual */}
                <div className="mb-5 flex h-32 items-center justify-center rounded-xl border border-border/80 bg-[#F6F5EF] p-4 dark:bg-[#071F19]">
                  {panel.scene === "missed" ? (
                    <svg viewBox="0 0 220 90" className="h-full w-full" aria-hidden="true">
                      <rect x="20" y="14" width="130" height="22" rx="6" fill="#D8E1D8" opacity="0.7" />
                      <rect x="35" y="44" width="150" height="22" rx="6" fill="#D8E1D8" opacity="0.45" />
                      <circle cx="176" cy="25" r="14" fill="#DC2626" fillOpacity="0.16" />
                      <text x="176" y="29" textAnchor="middle" fill="#DC2626" fontSize="11" fontWeight="700">
                        !
                      </text>
                    </svg>
                  ) : panel.scene === "scattered" ? (
                    <svg viewBox="0 0 220 90" className="h-full w-full" aria-hidden="true">
                      <rect x="18" y="16" width="52" height="58" rx="8" fill="#FFFFFF" stroke="#D8E1D8" strokeWidth="1.5" />
                      <rect x="84" y="10" width="52" height="68" rx="8" fill="#FFFFFF" stroke="#D8E1D8" strokeWidth="1.5" />
                      <rect x="150" y="20" width="52" height="54" rx="8" fill="#FFFFFF" stroke="#D8E1D8" strokeWidth="1.5" />
                      <line x1="70" y1="44" x2="84" y2="44" stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.5" />
                      <line x1="136" y1="44" x2="150" y2="44" stroke="#DC2626" strokeDasharray="3 3" strokeWidth="1.5" />
                    </svg>
                  ) : panel.scene === "delayed" ? (
                    <svg viewBox="0 0 220 90" className="h-full w-full" aria-hidden="true">
                      <circle cx="65" cy="45" r="24" fill="none" stroke="#B45309" strokeWidth="2.5" strokeDasharray="110 40" />
                      <line x1="65" y1="45" x2="65" y2="30" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="65" y1="45" x2="77" y2="50" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
                      <rect x="112" y="28" width="84" height="14" rx="4" fill="#D8E1D8" />
                      <rect x="112" y="49" width="60" height="12" rx="4" fill="#B45309" fillOpacity="0.25" />
                    </svg>
                  ) : panel.scene === "followups" ? (
                    <svg viewBox="0 0 220 90" className="h-full w-full" aria-hidden="true">
                      <line x1="25" y1="45" x2="195" y2="45" stroke="#D8E1D8" strokeWidth="2" />
                      <circle cx="48" cy="45" r="8" fill="#105641" />
                      <circle cx="110" cy="45" r="8" fill="#105641" />
                      <circle cx="172" cy="45" r="10" fill="none" stroke="#DC2626" strokeDasharray="3 3" strokeWidth="2" />
                    </svg>
                  ) : panel.scene === "pipeline" ? (
                    <svg viewBox="0 0 220 90" className="h-full w-full" aria-hidden="true">
                      <rect x="20" y="18" width="76" height="54" rx="8" fill="#FFFFFF" stroke="#D8E1D8" strokeWidth="1.5" />
                      <rect x="124" y="18" width="76" height="54" rx="8" fill="#FFFFFF" stroke="#D8E1D8" strokeWidth="1.5" />
                      <path d="M96 45 L124 45" stroke="#DC2626" strokeWidth="1.5" strokeDasharray="3 3" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 220 90" className="h-full w-full" aria-hidden="true">
                      <rect x="30" y="18" width="160" height="14" rx="4" fill="#D8E1D8" />
                      <rect x="30" y="38" width="160" height="14" rx="4" fill="#D8E1D8" opacity="0.7" />
                      <rect x="30" y="58" width="120" height="14" rx="4" fill="#D8E1D8" opacity="0.45" />
                    </svg>
                  )}
                </div>

                <div>
                  <h3 className="text-base font-semibold text-foreground">{panel.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
                    {panel.caption}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 11: Dark Midnight Emerald Cinematic Brand Statement */}
      <section className="relative overflow-hidden bg-[#071F19] py-24 text-[#F6F5EF] sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25"
        >
          <svg viewBox="0 0 800 320" className="w-full max-w-5xl" fill="none">
            <circle cx="400" cy="160" r="145" stroke="#45A982" strokeOpacity="0.45" />
            <circle cx="400" cy="160" r="245" stroke="#BDF9B5" strokeOpacity="0.2" strokeDasharray="6 8" />
            <circle cx="400" cy="160" r="345" stroke="#45A982" strokeOpacity="0.15" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#BDF9B5] uppercase">
            The Zest Point of View
          </p>
          <h2 className="mt-5 text-4xl leading-[1.08] font-medium tracking-[-0.03em] text-white sm:text-6xl">
            Better conversations{" "}
            <span className="font-serif italic font-normal text-[#BDF9B5]">
              change the way businesses grow.
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#D8E1D8] sm:text-lg">
            When your team shares one workspace—instead of sharing logins and screenshots—every
            customer feels remembered, followed up with, and taken care of.
          </p>
        </div>
      </section>
    </>
  );
}
