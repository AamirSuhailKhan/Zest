"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  GitBranch,
  Inbox,
  Kanban,
  Lock,
  UserCheck,
  Users,
} from "lucide-react";

import { PixelTransitionStrip } from "@/components/brand/zest-graphics";
import { EASING, SPRING, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ORGANIZE_PROFILES = [
  {
    name: "Rohan Deshmukh",
    maskedPhone: "+91 98XXX XX104",
    vertical: "Real Estate",
    tags: ["Whitefield", "3BHK", "Saturday Visit"],
    owner: "Ananya",
    fields: [
      { k: "Budget Tier", v: "₹1.45 Cr" },
      { k: "Unit Interest", v: "East-Facing Sample Flat" },
      { k: "Source", v: "Click-to-WhatsApp Ad" },
    ],
    history: [
      "Asked about Saturday morning sample flat slots",
      "Assigned to Whitefield specialist Ananya",
      "Moved to Visit Scheduled",
    ],
  },
  {
    name: "Meera Krishnan",
    maskedPhone: "+91 98XXX XX842",
    vertical: "Coaching Institute",
    tags: ["Foundation Batch", "Evening"],
    owner: "Karthik",
    fields: [
      { k: "Batch Timing", v: "5:30 PM Evening" },
      { k: "Hostel Request", v: "Guidance requested" },
      { k: "Program Fee", v: "₹68,000" },
    ],
    history: [
      "Requested evening batch schedule & hostel info",
      "Fee structure PDF shared in chat",
      "Saturday counselling call penciled in",
    ],
  },
  {
    name: "Anjali Kapoor",
    maskedPhone: "+91 98XXX XX922",
    vertical: "E-Commerce",
    tags: ["VIP Buyer", "Express Pune"],
    owner: "Unassigned",
    fields: [
      { k: "Size", v: "Medium (M)" },
      { k: "City", v: "Pune Express" },
      { k: "Order Value", v: "₹4,850" },
    ],
    history: [
      "Confirmed size availability before dispatch",
      "Eligible for 48-hour Pune express delivery",
    ],
  },
] as const;

const KANBAN_CARDS_INIT = [
  { id: "k1", title: "Whitefield 3BHK Unit", name: "Rohan D.", value: 14500000, stage: 2 },
  { id: "k2", title: "3-Clinic Retainer", name: "Vikram M.", value: 85000, stage: 2 },
  { id: "k3", title: "Foundation Seat", name: "Meera K.", value: 68000, stage: 1 },
  { id: "k4", title: "Express Linen Order", name: "Anjali K.", value: 4850, stage: 0 },
];

const KANBAN_STAGES = ["New enquiry", "Qualified", "Visit / proposal", "Closed won"] as const;

const FLOW_NODES = [
  { id: 1, title: "Trigger: Inbound WhatsApp", desc: "Prospect messages brochure or fee keyword" },
  { id: 2, title: "Condition: Active 24h Window", desc: "Confirms customer-initiated messaging status" },
  { id: 3, title: "Action: Send Quick-Reply Menu", desc: "Offers guided options right inside WhatsApp" },
  { id: 4, title: "Action: Assign & Schedule Follow-up", desc: "Routes owner + creates reminder if idle" },
] as const;

export function ZeroPillars() {
  const reducedMotion = useReducedMotion();
  const [selectedQueueIdx, setSelectedQueueIdx] = useState(0);
  const [selectedProfileIdx, setSelectedProfileIdx] = useState(0);
  const [kanbanCards, setKanbanCards] = useState(KANBAN_CARDS_INIT);
  const [activeFlowNode, setActiveFlowNode] = useState(1);

  const profile = ORGANIZE_PROFILES[selectedProfileIdx] ?? ORGANIZE_PROFILES[0];

  const moveKanbanCard = (id: string, delta: -1 | 1) => {
    setKanbanCards((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, stage: Math.max(0, Math.min(KANBAN_STAGES.length - 1, c.stage + delta)) }
          : c,
      ),
    );
  };

  return (
    <div id="pillars" className="divide-y divide-[#E2E6ED] border-b border-[#E2E6ED]">
      {/* 01 — CONNECT: Light Grey + Yellow Halftone Ribbon Accent */}
      <section id="connect" className="scroll-mt-20 bg-[#F5F6F8] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="rounded-lg bg-[#FACC15] px-2.5 py-1 font-mono text-xs font-bold text-[#0E1116] ring-1 ring-[#EAB308]">
                01
              </span>
              <span className="font-mono text-xs font-bold tracking-wider text-[#0369A1] uppercase">
                CONNECT
              </span>
            </div>

            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.04em] text-[#0E1116]">
              Every conversation, together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg">
              Bring customer enquiries into a shared WhatsApp inbox. Assign conversations, collaborate
              with your team and keep communication organized.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["Ananya · Broker", "Karthik · Counsellor", "Priya · Desk"].map((agent, i) => (
                <button
                  key={agent}
                  type="button"
                  onClick={() => setSelectedQueueIdx(i)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    selectedQueueIdx === i
                      ? "bg-[#FACC15] text-[#0E1116] ring-1 ring-[#EAB308]"
                      : "border border-[#E2E6ED] bg-white text-[#4B5563] hover:border-[#38BDF8]",
                  )}
                >
                  <UserCheck className="size-3.5" aria-hidden="true" />
                  {agent}
                </button>
              ))}
            </div>

            <Link
              href="/demo"
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-bold text-[#0E1116] hover:text-[#0369A1]"
            >
              <span>See shared inbox in action</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Interactive Yellow-framed Shared Inbox Graphic */}
          <div className="relative rounded-[22px] border border-[#E2E6ED] bg-white p-5 shadow-[0_22px_50px_-20px_rgba(14,17,22,0.1)] sm:p-6">
            <div
              aria-hidden="true"
              className="mb-4 flex items-center justify-between rounded-xl bg-[#FEF9C3] px-4 py-2.5 text-xs font-semibold text-[#0E1116] ring-1 ring-[#FDE047]"
            >
              <span className="inline-flex items-center gap-2">
                <Inbox className="size-4" />
                Incoming Enquiries Merge Into One Team Queue
              </span>
              <span className="font-mono text-[11px]">Live SLA</span>
            </div>

            <div className="space-y-2.5">
              {[
                { from: "Rohan Deshmukh", msg: "Are Saturday morning site visits open?", owner: "Ananya", window: "22h left" },
                { from: "Meera Krishnan", msg: "Looking for evening batch timings + hostel info.", owner: "Karthik", window: "5h left" },
                { from: "Suresh Iyer", msg: "Can I reschedule my Thursday appointment?", owner: "Priya", window: "14h left" },
              ].map((row, idx) => (
                <motion.div
                  key={row.from}
                  animate={
                    reducedMotion
                      ? undefined
                      : { scale: selectedQueueIdx === idx ? 1.015 : 1 }
                  }
                  transition={SPRING.snappy}
                  onClick={() => setSelectedQueueIdx(idx)}
                  className={cn(
                    "cursor-pointer rounded-xl border p-3.5 transition-colors",
                    selectedQueueIdx === idx
                      ? "border-[#38BDF8] bg-[#E0F2FE]/60"
                      : "border-[#E2E6ED] bg-[#F5F6F8]",
                  )}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#0E1116]">{row.from}</span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0369A1]">
                      <Clock className="size-3" aria-hidden="true" />
                      {row.window}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#4B5563]">{row.msg}</p>
                  <div className="mt-2 flex items-center justify-between text-[11px]">
                    <span className="font-mono text-[#64748B]">Owner: {row.owner}</span>
                    <span className="inline-flex items-center gap-1 text-[#0E1116]">
                      <Lock className="size-3 text-[#64748B]" aria-hidden="true" />
                      Team notes private
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 02 — ORGANIZE: Pure White Split Composition with Large Interactive Customer Record */}
      <section id="organize" className="scroll-mt-20 bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          {/* Large Interactive Customer Record Card */}
          <div className="order-2 rounded-[22px] border border-[#E2E6ED] bg-[#F5F6F8] p-5 sm:p-7 lg:order-1">
            <div className="mb-4 flex flex-wrap gap-2">
              {ORGANIZE_PROFILES.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setSelectedProfileIdx(idx)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors",
                    selectedProfileIdx === idx
                      ? "bg-[#0E1116] text-white"
                      : "border border-[#E2E6ED] bg-white text-[#4B5563] hover:text-[#0E1116]",
                  )}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <motion.div
              key={profile.name}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: EASING.emphasizedOut }}
              className="rounded-2xl border border-[#E2E6ED] bg-white p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#E2E6ED] pb-4">
                <div>
                  <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0369A1]">
                    {profile.vertical}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold text-[#0E1116]">{profile.name}</h3>
                  <p className="font-mono text-xs text-[#64748B]">{profile.maskedPhone}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {profile.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#FDE047] bg-[#FEF9C3] px-2.5 py-0.5 text-[11px] font-semibold text-[#0E1116]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                {profile.fields.map((field) => (
                  <div key={field.k} className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-3">
                    <p className="text-[10px] text-[#64748B]">{field.k}</p>
                    <p className="mt-1 text-xs font-bold text-[#0E1116]">{field.v}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-2 border-t border-[#E2E6ED] pt-4 text-xs text-[#4B5563]">
                {profile.history.map((evt) => (
                  <p key={evt} className="flex items-center gap-2">
                    <span className="size-1.5 shrink-0 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                    <span>{evt}</span>
                  </p>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="order-1 lg:order-2">
            <div className="flex items-center gap-2.5">
              <span className="rounded-lg bg-[#E0F2FE] px-2.5 py-1 font-mono text-xs font-bold text-[#0369A1] ring-1 ring-[#BAE6FD]">
                02
              </span>
              <span className="font-mono text-xs font-bold tracking-wider text-[#0369A1] uppercase">
                ORGANIZE
              </span>
            </div>

            <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.04em] text-[#0E1116]">
              Know every customer.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg">
              Keep customer profiles, tags, conversation history and relevant information together—right
              next to every active chat.
            </p>

            <ul className="mt-5 space-y-2 text-sm text-[#4B5563]">
              <li className="flex items-center gap-2">
                <Users className="size-4 text-[#0369A1]" aria-hidden="true" />
                <span>Country-aware phone deduplication &amp; clean CSV imports</span>
              </li>
              <li className="flex items-center gap-2">
                <Lock className="size-4 text-[#0369A1]" aria-hidden="true" />
                <span>Private custom fields &amp; team tags for every business type</span>
              </li>
            </ul>

            <Link
              href="/solutions"
              className="mt-7 inline-flex items-center gap-1.5 text-sm font-bold text-[#0E1116] hover:text-[#0369A1]"
            >
              <span>See how industries use profiles</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 03 — CONVERT: Full-Bleed Ice Blue Section with Animated Kanban Interface */}
      <section id="convert" className="scroll-mt-20 bg-[#E0F2FE] py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-[#FACC15] px-2.5 py-1 font-mono text-xs font-bold text-[#0E1116] ring-1 ring-[#EAB308]">
                  03
                </span>
                <span className="font-mono text-xs font-bold tracking-wider text-[#0369A1] uppercase">
                  CONVERT
                </span>
              </div>
              <h2 className="mt-4 text-[clamp(2rem,3.8vw,3.25rem)] font-bold tracking-[-0.04em] text-[#0E1116]">
                Move conversations towards sales.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#0E1116]/80 sm:text-lg">
                Manage your opportunities through visual sales pipelines and keep your next actions clear.
              </p>
            </div>

            <Link
              href="/demo"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FACC15] px-5 text-xs font-bold text-[#0E1116] ring-1 ring-[#EAB308] hover:bg-[#EAB308]"
            >
              <Kanban className="size-4" aria-hidden="true" />
              <span>Test pipeline board</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-4">
            {KANBAN_STAGES.map((stageName, sIdx) => {
              const colCards = kanbanCards.filter((c) => c.stage === sIdx);
              const total = colCards.reduce((sum, c) => sum + c.value, 0);
              return (
                <div
                  key={stageName}
                  className={cn(
                    "rounded-2xl border bg-white p-4 shadow-sm",
                    sIdx === KANBAN_STAGES.length - 1 ? "border-[#EAB308] ring-1 ring-[#FDE047]" : "border-[#BAE6FD]",
                  )}
                >
                  <div className="flex items-center justify-between border-b border-[#E2E6ED] pb-2.5 text-xs">
                    <span className="font-bold text-[#0E1116]">{stageName}</span>
                    <span className="font-mono font-bold text-[#0369A1] tabular-nums">
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="mt-3 space-y-2.5">
                    {colCards.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-[#BAE6FD] bg-[#F5F6F8] p-4 text-center text-[11px] text-[#64748B]">
                        Ready for next deal
                      </div>
                    ) : (
                      colCards.map((c) => (
                        <div key={c.id} className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-3 text-xs">
                          <p className="font-bold text-[#0E1116]">{c.title}</p>
                          <p className="mt-0.5 text-[11px] text-[#4B5563]">{c.name}</p>
                          <div className="mt-2.5 flex items-center justify-between">
                            <span className="font-mono font-bold text-[#0E1116] tabular-nums">
                              ₹{c.value.toLocaleString("en-IN")}
                            </span>
                            <div className="flex gap-1">
                              <button
                                type="button"
                                disabled={c.stage === 0}
                                onClick={() => moveKanbanCard(c.id, -1)}
                                aria-label={`Move ${c.title} back`}
                                className="inline-flex size-6 items-center justify-center rounded border border-[#E2E6ED] bg-white disabled:opacity-35"
                              >
                                <ArrowLeft className="size-3" />
                              </button>
                              <button
                                type="button"
                                disabled={c.stage === KANBAN_STAGES.length - 1}
                                onClick={() => moveKanbanCard(c.id, 1)}
                                aria-label={`Move ${c.title} forward`}
                                className="inline-flex size-6 items-center justify-center rounded border border-[#EAB308] bg-[#FACC15] text-[#0E1116] disabled:opacity-35"
                              >
                                <ArrowRight className="size-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04 — AUTOMATE: Light Grey with Pixelated Transition Illustration + Branching Nodes */}
      <section id="automate" className="scroll-mt-20 bg-[#F5F6F8] py-20 sm:py-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="rounded-lg bg-[#0E1116] px-2.5 py-1 font-mono text-xs font-bold text-[#FACC15]">
                  04
                </span>
                <span className="font-mono text-xs font-bold tracking-wider text-[#0369A1] uppercase">
                  AUTOMATE
                </span>
              </div>
              <h2 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] font-bold tracking-[-0.04em] text-[#0E1116]">
                Less repetition. More progress.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563] sm:text-lg">
                Build visual flows, eligible follow-ups and rule-based automation workflows—without
                losing human control when a buyer wants a real answer.
              </p>
              <PixelTransitionStrip className="mt-6 rounded-xl border border-[#E2E6ED] bg-white px-3 py-2" />
            </div>

            {/* Interactive Branching Flow Diagram */}
            <div className="rounded-[22px] border border-[#E2E6ED] bg-white p-6 shadow-xs">
              <div className="mb-4 flex items-center justify-between border-b border-[#E2E6ED] pb-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#0369A1]">
                  <GitBranch className="size-4" aria-hidden="true" />
                  Interactive Visual Flow Preview
                </span>
                <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0369A1]">
                  Click any node
                </span>
              </div>

              <div className="space-y-3">
                {FLOW_NODES.map((node, i) => {
                  const active = activeFlowNode === node.id;
                  return (
                    <div key={node.id}>
                      <button
                        type="button"
                        onClick={() => setActiveFlowNode(node.id)}
                        className={cn(
                          "w-full rounded-2xl border p-4 text-left transition-all",
                          active
                            ? "border-[#38BDF8] bg-[#E0F2FE]/60 ring-1 ring-[#38BDF8]"
                            : "border-[#E2E6ED] bg-[#F5F6F8] hover:border-[#CBD5E1]",
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-bold text-[#0369A1]">
                            NODE 0{node.id}
                          </span>
                          <span
                            className={cn(
                              "size-2.5 rounded-full",
                              active ? "bg-[#FACC15] ring-2 ring-[#0E1116]" : "bg-[#CBD5E1]",
                            )}
                          />
                        </div>
                        <p className="mt-1 text-sm font-bold text-[#0E1116]">{node.title}</p>
                        <p className="mt-0.5 text-xs text-[#4B5563]">{node.desc}</p>
                      </button>

                      {i < FLOW_NODES.length - 1 ? (
                        <div className="mx-auto h-3 w-px bg-[#38BDF8]" aria-hidden="true" />
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
