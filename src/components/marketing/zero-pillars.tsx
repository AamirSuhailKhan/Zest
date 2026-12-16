"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import {
  ArrowRight,
  Bot,
  CheckCheck,
  Clock,
  GitBranch,
  Inbox,
  Kanban,
  ShieldCheck,
} from "lucide-react";

import { SPRING, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface PillarItem {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  body: string;
  bullets: readonly string[];
  href: string;
  cta: string;
  icon: typeof Inbox;
}

const PILLARS: readonly PillarItem[] = [
  {
    index: "01",
    id: "inbox",
    title: "Multi-agent Shared Inbox",
    subtitle: "Never lose a buyer thread on a personal handset again.",
    body: "Route incoming WhatsApp Cloud API messages to a clean browser workspace with unread filters, internal-only notes, voice messages, and a live 24-hour reply timer.",
    bullets: [
      "Unassigned queue + instant agent handoff",
      "Delivery & read tick tracking in realtime",
      "Auto-switches to Meta templates when 24h window closes",
    ],
    href: "/demo",
    cta: "Try Shared Inbox",
    icon: Inbox,
  },
  {
    index: "02",
    id: "crm",
    title: "Enriched Profiles & Kanban Pipelines",
    subtitle: "Connect every conversation directly to ₹ deal progress.",
    body: "Import contacts via country-aware CSV dedupe, store vertical custom fields beside every chat, and advance deals visually across customizable Kanban columns.",
    bullets: [
      "Automatic phone country code normalization & dedupe",
      "Drag-and-drop deals with live ₹ column sums",
      "Custom select, date & tag fields right in the chat sidebar",
    ],
    href: "/demo",
    cta: "Inspect Kanban CRM",
    icon: Kanban,
  },
  {
    index: "03",
    id: "flows",
    title: "Template Broadcasts & Visual Flows",
    subtitle: "Engage opted-in segments and automate qualification cleanly.",
    body: "Build interactive WhatsApp button menus (Beta) on a visual Flow canvas, automate follow-ups with rules, and launch Meta-approved campaigns with live telemetry.",
    bullets: [
      "4-step template broadcast wizard with variable preview",
      "Trigger → Condition → Action rules with execution logs",
      "Visual interactive Flow builder for reply buttons & lists",
    ],
    href: "/solutions",
    cta: "Explore Industry Flows",
    icon: GitBranch,
  },
  {
    index: "04",
    id: "cloud-ai",
    title: "Direct Cloud API, BYO AI & MCP",
    subtitle: "Full infrastructure control with zero per-message tax.",
    body: "Keep credentials encrypted with AES-256-GCM, plug in your own OpenAI/Anthropic key for optional AI drafts with Ctrl+Enter approval, and connect REST / MCP tooling.",
    bullets: [
      "0% Zest markup on official Meta WhatsApp pricing",
      "Optional AI draft replies + instant human takeover",
      "Scoped /api/v1 keys, HMAC webhooks & wacrm-mcp",
    ],
    href: "/compare",
    cta: "Compare Direct Architecture",
    icon: Bot,
  },
] as const;

function PillarObserverBlock({
  pillar,
  active,
  onSelect,
}: {
  pillar: PillarItem;
  active: boolean;
  onSelect: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.55 });

  useEffect(() => {
    if (inView) onSelect();
  }, [inView, onSelect]);

  const Icon = pillar.icon;

  return (
    <div
      ref={ref}
      onClick={onSelect}
      className={cn(
        "group cursor-pointer rounded-2xl border p-6 transition-all duration-200",
        active
          ? "border-[#38BDF8] bg-white shadow-[0_14px_34px_-16px_rgba(14,17,22,0.1)]"
          : "border-[#E2E6ED] bg-white/70 hover:border-[#CBD3DF] hover:bg-white",
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "inline-flex items-center justify-center rounded-lg px-2 py-1 font-mono text-xs font-bold tabular-nums transition-colors",
              active
                ? "bg-[#FACC15] text-[#0E1116] ring-1 ring-[#EAB308]"
                : "bg-[#EBEEF2] text-[#4B5563]",
            )}
          >
            {pillar.index}
          </span>
          <span className="font-mono text-xs font-semibold text-[#0369A1]">
            {pillar.title}
          </span>
        </div>
        <Icon
          className={cn(
            "size-4 transition-colors",
            active ? "text-[#0E1116]" : "text-[#8A94A6]",
          )}
          aria-hidden="true"
        />
      </div>

      <h3 className="mt-4 text-xl font-bold tracking-[-0.03em] text-[#0E1116]">
        {pillar.subtitle}
      </h3>
      <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">{pillar.body}</p>

      <ul className="mt-4 space-y-1.5 border-t border-[#E2E6ED] pt-4 text-xs text-[#4B5563]">
        {pillar.bullets.map((b) => (
          <li key={b} className="flex items-center gap-2">
            <span className="size-1.5 shrink-0 rounded-full bg-[#38BDF8]" aria-hidden="true" />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      <Link
        href={pillar.href}
        onClick={(e) => e.stopPropagation()}
        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E1116] transition-colors hover:text-[#0369A1]"
      >
        <span>{pillar.cta}</span>
        <ArrowRight
          className="size-3.5 transition-transform duration-150 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}

export function ZeroPillars() {
  const reducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PILLARS[activeIdx] ?? PILLARS[0];

  return (
    <section id="pillars" className="scroll-mt-20 border-b border-[#E2E6ED] bg-[#F5F6F8] py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
            Platform Architecture · 01 — 04
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.04em] text-[#0E1116] sm:text-5xl">
            Four modular layers built on one customer timeline.
          </h2>
        </div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left: 01-04 Scrollytelling Cards */}
          <div className="space-y-4">
            {PILLARS.map((pillar, idx) => (
              <PillarObserverBlock
                key={pillar.id}
                pillar={pillar}
                active={activeIdx === idx}
                onSelect={() => setActiveIdx(idx)}
              />
            ))}
          </div>

          {/* Right: Sticky Live Interactive Stage Preview */}
          <div className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-[20px] border border-[#E2E6ED] bg-white shadow-[0_24px_54px_-20px_rgba(14,17,22,0.1)]">
              <div className="flex items-center justify-between border-b border-[#E2E6ED] bg-[#EBEEF2]/70 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-[#FACC15] px-2 py-0.5 font-mono text-xs font-bold text-[#0E1116]">
                    {current.index}
                  </span>
                  <span className="text-xs font-bold text-[#0E1116]">{current.title}</span>
                </div>
                <div className="flex gap-1">
                  {PILLARS.map((p, i) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActiveIdx(i)}
                      aria-label={`Select pillar ${p.index}: ${p.title}`}
                      className={cn(
                        "rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors",
                        i === activeIdx
                          ? "bg-[#0E1116] text-white"
                          : "bg-white text-[#4B5563] hover:bg-[#E0F2FE] hover:text-[#0369A1]",
                      )}
                    >
                      {p.index}
                    </button>
                  ))}
                </div>
              </div>

              <div className="min-h-[380px] p-6">
                <AnimatePresence mode="wait">
                  {activeIdx === 0 ? (
                    <motion.div
                      key="stage-inbox"
                      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={SPRING.soft}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between rounded-xl border border-[#BAE6FD] bg-[#EFF6FF] px-4 py-2.5 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#0369A1]">
                          <Clock className="size-3.5" aria-hidden="true" />
                          24-Hour Free-Form Window Active
                        </span>
                        <span className="font-mono font-bold text-[#0E1116] tabular-nums">
                          22h 40m left
                        </span>
                      </div>

                      <div className="space-y-3 rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-4 text-xs">
                        <div className="max-w-[82%] rounded-2xl border border-[#E2E6ED] bg-white p-3 text-[#0E1116]">
                          <p className="font-semibold">Rohan Deshmukh</p>
                          <p className="mt-1 text-[#4B5563]">
                            Hi, saw your Whitefield 3BHK listing. Are Saturday morning visits open?
                          </p>
                        </div>
                        <div className="ml-auto max-w-[82%] rounded-2xl border border-[#FDE047] bg-[#FEF9C3] p-3 text-[#0E1116]">
                          <p className="font-mono text-[10px] font-bold uppercase">
                            Internal Team Note · Invisible to buyer
                          </p>
                          <p className="mt-1">
                            Assign to Ananya · Client prefers Saturday 11:00 AM east-wing slot.
                          </p>
                        </div>
                        <div className="ml-auto max-w-[82%] rounded-2xl border border-[#BAE6FD] bg-[#E0F2FE] p-3 text-[#0E1116]">
                          <p className="font-semibold text-[#0369A1]">Ananya · Replied</p>
                          <p className="mt-1">
                            Yes Rohan! 11:00 AM is confirmed. Sharing location pin and floor plan.
                          </p>
                          <div className="mt-1 flex justify-end text-[#0369A1]">
                            <CheckCheck className="size-3.5" aria-hidden="true" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ) : activeIdx === 1 ? (
                    <motion.div
                      key="stage-crm"
                      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={SPRING.soft}
                      className="space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-3.5 text-xs">
                        <div>
                          <p className="font-bold text-[#0E1116]">Country-Aware CSV Dedupe</p>
                          <p className="text-[#4B5563]">Matched +91 numbers · 0 duplicate threads</p>
                        </div>
                        <span className="rounded-full bg-[#FEF9C3] px-2.5 py-1 font-mono text-[11px] font-bold text-[#0E1116] ring-1 ring-[#FDE047]">
                          E.164 Normalized
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5 text-xs">
                        {[
                          { stage: "Qualified", deals: "2 deals", total: "₹1,53,000", highlight: false },
                          { stage: "Site Visit", deals: "1 deal", total: "₹1,45,00,000", highlight: true },
                          { stage: "Won", deals: "3 deals", total: "₹4,95,000", highlight: false },
                        ].map((col) => (
                          <div
                            key={col.stage}
                            className={cn(
                              "rounded-xl border p-3.5",
                              col.highlight
                                ? "border-[#FDE047] bg-[#FEF9C3]/65"
                                : "border-[#E2E6ED] bg-[#F5F6F8]",
                            )}
                          >
                            <p className="font-mono text-[10px] font-semibold text-[#8A94A6] uppercase">
                              {col.deals}
                            </p>
                            <p className="mt-1 font-bold text-[#0E1116]">{col.stage}</p>
                            <p className="mt-3 font-mono text-xs font-bold text-[#0369A1] tabular-nums">
                              {col.total}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ) : activeIdx === 2 ? (
                    <motion.div
                      key="stage-flows"
                      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={SPRING.soft}
                      className="space-y-4 text-xs"
                    >
                      <div className="rounded-xl border border-[#BAE6FD] bg-[#EFF6FF] p-4">
                        <p className="font-mono text-[10px] font-semibold text-[#0369A1] uppercase">
                          Visual Branching Flow (Beta)
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <span className="rounded-lg border border-[#E2E6ED] bg-white px-3 py-1.5 font-semibold text-[#0E1116]">
                            Keyword: &ldquo;Fee&rdquo;
                          </span>
                          <ArrowRight className="size-3.5 text-[#0369A1]" aria-hidden="true" />
                          <span className="rounded-lg border border-[#FDE047] bg-[#FEF9C3] px-3 py-1.5 font-semibold text-[#0E1116]">
                            List Menu (Morning / Evening)
                          </span>
                          <ArrowRight className="size-3.5 text-[#0369A1]" aria-hidden="true" />
                          <span className="rounded-lg border border-[#BAE6FD] bg-white px-3 py-1.5 font-semibold text-[#0369A1]">
                            Assign Counsellor
                          </span>
                        </div>
                      </div>

                      <div className="rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-4">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#0E1116]">Broadcast Telemetry</span>
                          <span className="font-mono text-[11px] text-[#0369A1] tabular-nums">
                            94% Delivered · 78% Read
                          </span>
                        </div>
                        <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-white ring-1 ring-[#E2E6ED]">
                          <div className="h-full w-[78%] bg-[#38BDF8]" />
                          <div className="h-full w-[16%] bg-[#FACC15]" />
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="stage-ai"
                      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={SPRING.soft}
                      className="space-y-4 text-xs"
                    >
                      <div className="flex items-center justify-between rounded-xl border border-[#FDE047] bg-[#FEF9C3] p-3.5 text-[#0E1116]">
                        <div className="flex items-center gap-2">
                          <ShieldCheck className="size-4 shrink-0" aria-hidden="true" />
                          <span className="font-semibold">
                            Direct Meta Billing · 0% Per-Message Markup
                          </span>
                        </div>
                        <span className="font-mono text-[11px] font-bold">AES-256-GCM</span>
                      </div>

                      <div className="rounded-2xl border border-[#E2E6ED] bg-[#0E1116] p-4 font-mono text-[11px] leading-relaxed text-[#E0F2FE]">
                        <p className="text-[#FACC15]">{`// Optional BYO OpenAI / Anthropic Draft`}</p>
                        <p className="mt-1">provider: &ldquo;customer-owned-key&rdquo;</p>
                        <p>takeover: &ldquo;Ctrl+Enter or instant click&rdquo;</p>
                        <p>mcp_bridge: &ldquo;npx -y wacrm-mcp&rdquo;</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
