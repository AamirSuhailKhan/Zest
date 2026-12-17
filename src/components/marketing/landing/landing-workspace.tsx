"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Inbox,
  Kanban,
  Lock,
  Megaphone,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";

import { NumberTicker } from "@/components/ui/number-ticker";
import { EASING, SPRING, VIEWPORT_REVEAL, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { HoverPatternLayer } from "./landing-patterns";

type WorkspaceTab = "inbox" | "customers" | "pipeline" | "campaigns" | "ai";

interface DemoMessage {
  id: string;
  sender: "customer" | "agent" | "note";
  text: string;
  time: string;
}

interface DemoThread {
  id: string;
  name: string;
  company: string;
  unread: boolean;
  assignee: string;
  windowText: string;
  messages: DemoMessage[];
}

interface DemoDeal {
  id: string;
  title: string;
  contact: string;
  valueInr: number;
  stage: "New enquiry" | "Qualified" | "Visit scheduled" | "Closed deal";
}

const TABS = [
  { id: "inbox", label: "Shared inbox", icon: Inbox },
  { id: "customers", label: "Customer profiles", icon: Users },
  { id: "pipeline", label: "Sales pipeline", icon: Kanban },
  { id: "campaigns", label: "Campaigns", icon: Megaphone },
  { id: "ai", label: "AI assistance", icon: Sparkles },
] as const;

const INITIAL_THREADS: DemoThread[] = [
  {
    id: "rohan",
    name: "Rohan Kulkarni",
    company: "Crestline Homes (Example data)",
    unread: true,
    assignee: "Ananya Sharma",
    windowText: "22h left in 24h reply window",
    messages: [
      {
        id: "m1",
        sender: "customer",
        text: "Hi, is Saturday 11 AM available for a walkthrough at Block B?",
        time: "10:14 AM",
      },
      {
        id: "m2",
        sender: "note",
        text: "Private team note: Prefers covered parking access near East Gate.",
        time: "10:15 AM",
      },
    ],
  },
  {
    id: "meera",
    name: "Meera Nair",
    company: "Horizon Academy (Example data)",
    unread: false,
    assignee: "Vikram Rao",
    windowText: "18h left in 24h reply window",
    messages: [
      {
        id: "m3",
        sender: "customer",
        text: "Could you share evening batch start dates and fee details?",
        time: "9:30 AM",
      },
      {
        id: "m4",
        sender: "agent",
        text: "Yes Meera! Our evening batch begins Monday at 6 PM.",
        time: "9:34 AM",
      },
    ],
  },
];

const INITIAL_DEALS: DemoDeal[] = [
  {
    id: "d1",
    title: "Evening Batch Admission",
    contact: "Meera Nair",
    valueInr: 48000,
    stage: "New enquiry",
  },
  {
    id: "d2",
    title: "Block B Property Viewing",
    contact: "Rohan Kulkarni",
    valueInr: 120000,
    stage: "Qualified",
  },
  {
    id: "d3",
    title: "Annual Team Retainer",
    contact: "Arjun Mehta",
    valueInr: 85000,
    stage: "Visit scheduled",
  },
];

const PIPELINE_STAGES: DemoDeal["stage"][] = [
  "New enquiry",
  "Qualified",
  "Visit scheduled",
  "Closed deal",
];

const SUGGESTED_AI_REPLY =
  "Hi Rohan, yes—Saturday 11 AM at Crestline Block B is open. East Gate visitor parking is included. Shall I confirm your walkthrough?";

export function LandingWorkspace() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("inbox");

  const [threads, setThreads] = useState<DemoThread[]>(INITIAL_THREADS);
  const [selectedThreadId, setSelectedThreadId] = useState("rohan");
  const [composerMode, setComposerMode] = useState<"agent" | "note">("agent");
  const [composerText, setComposerText] = useState("");

  const [customerTags, setCustomerTags] = useState<string[]>([
    "Site Visit",
    "Bengaluru",
    "Saturday 11 AM",
  ]);
  const [timelineEvents, setTimelineEvents] = useState<string[]>([
    "10:14 AM · Incoming message received from Rohan Kulkarni",
    "10:15 AM · Conversation assigned to Ananya Sharma",
    "10:18 AM · Opportunity tracked under Qualified stage",
  ]);

  const [deals, setDeals] = useState<DemoDeal[]>(INITIAL_DEALS);

  const [sampleLead, setSampleLead] = useState<"Rohan" | "Meera">("Rohan");
  const [campaignChecked, setCampaignChecked] = useState(false);

  const [aiDrafted, setAiDrafted] = useState("");
  const [aiStreaming, setAiStreaming] = useState(false);
  const [aiApproved, setAiApproved] = useState(false);

  const selectedThread = threads.find((t) => t.id === selectedThreadId) ?? threads[0];

  const handleSelectThread = (id: string) => {
    setSelectedThreadId(id);
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, unread: false } : t)));
  };

  const handleSendSampleMessage = () => {
    const clean = composerText.trim();
    if (!clean) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === selectedThread.id
          ? {
              ...t,
              unread: false,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: composerMode,
                  text: clean,
                  time: "Just now (example)",
                },
              ],
            }
          : t,
      ),
    );
    setComposerText("");
  };

  const handleAddSampleEnquiry = () => {
    setTimelineEvents((prev) => [
      "Just now · Follow-up note logged (East Gate brochure shared)",
      ...prev.slice(0, 4),
    ]);
  };

  const moveDeal = (dealId: string, dir: -1 | 1) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== dealId) return d;
        const idx = PIPELINE_STAGES.indexOf(d.stage);
        const nextIdx = Math.max(0, Math.min(PIPELINE_STAGES.length - 1, idx + dir));
        return { ...d, stage: PIPELINE_STAGES[nextIdx] };
      }),
    );
  };

  useEffect(() => {
    if (!aiStreaming || reducedMotion) return;
    let idx = 0;
    const interval = window.setInterval(() => {
      idx += 5;
      setAiDrafted(SUGGESTED_AI_REPLY.slice(0, idx));
      if (idx >= SUGGESTED_AI_REPLY.length) {
        window.clearInterval(interval);
        setAiStreaming(false);
      }
    }, 22);
    return () => window.clearInterval(interval);
  }, [aiStreaming, reducedMotion]);

  const resetAll = () => {
    setThreads(INITIAL_THREADS);
    setSelectedThreadId("rohan");
    setComposerText("");
    setCustomerTags(["Site Visit", "Bengaluru", "Saturday 11 AM"]);
    setDeals(INITIAL_DEALS);
    setCampaignChecked(false);
    setAiDrafted("");
    setAiApproved(false);
    setAiStreaming(false);
  };

  return (
    <section
      id="workbench"
      className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E6ED] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
            Try It Yourself
          </p>
          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REVEAL}
            transition={{ duration: 0.48, ease: EASING.emphasizedOut }}
            className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1116] sm:text-4xl"
          >
            Click through your daily Zest workspace.
          </motion.h2>
          <p className="mt-2 max-w-2xl text-sm text-[#4B5563]">
            Interactive demo with example data. Changes stay right inside your browser—nothing is
            sent to real phone numbers.
          </p>
        </div>

        <button
          type="button"
          onClick={resetAll}
          className="inline-flex h-9 w-fit items-center gap-1.5 rounded-lg border border-[#E2E6ED] bg-white px-3.5 text-xs font-semibold text-[#0E1116] transition-colors hover:border-[#BAE6FD] hover:text-[#0369A1]"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          <span>Reset example data</span>
        </button>
      </div>

      {/* 5-Tab Switcher */}
      <div
        role="tablist"
        aria-label="Workspace features"
        className="mt-6 flex flex-wrap gap-1.5 border-b border-[#E2E6ED] pb-3"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative inline-flex min-h-[40px] items-center gap-2 rounded-lg px-3.5 text-xs font-semibold transition-colors",
                active ? "text-[#0E1116]" : "text-[#4B5563] hover:bg-white hover:text-[#0E1116]",
              )}
            >
              {active ? (
                <motion.span
                  layoutId={reducedMotion ? undefined : "workspace-tab-bg"}
                  transition={SPRING.snappy}
                  className="absolute inset-0 rounded-lg border border-[#EAB308] bg-[#FACC15]"
                />
              ) : null}
              <Icon className="relative z-10 size-3.5" aria-hidden="true" />
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-[#E2E6ED] bg-white shadow-[0_18px_46px_-24px_rgba(14,17,22,0.1)]">
        <AnimatePresence mode="wait">
          {/* 1. SHARED INBOX */}
          {activeTab === "inbox" ? (
            <motion.div
              key="tab-inbox"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASING.emphasizedOut }}
              className="grid divide-y divide-[#E2E6ED] lg:grid-cols-[260px_1fr] lg:divide-x lg:divide-y-0"
            >
              <div className="min-w-0 divide-y divide-[#E2E6ED] bg-[#F5F6F8]/60">
                <div className="p-4">
                  <h3 className="font-display text-base font-semibold text-[#0E1116]">
                    All your messages. One place.
                  </h3>
                  <p className="mt-1 text-xs text-[#4B5563]">
                    Select a customer chat to read messages and assign a teammate.
                  </p>
                </div>
                {threads.map((thread) => (
                  <button
                    key={thread.id}
                    type="button"
                    onClick={() => handleSelectThread(thread.id)}
                    className={cn(
                      "w-full p-4 text-left transition-colors",
                      selectedThread.id === thread.id
                        ? "bg-white ring-1 ring-inset ring-[#BAE6FD]"
                        : "hover:bg-white/70",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#0E1116]">{thread.name}</span>
                      {thread.unread ? (
                        <span className="rounded bg-[#FACC15] px-1.5 py-0.5 text-[10px] font-bold text-[#0E1116]">
                          New
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 truncate text-xs text-[#4B5563]">
                      {thread.messages[thread.messages.length - 1]?.text}
                    </p>
                    <span className="mt-1.5 block text-[11px] font-medium text-[#0369A1]">
                      Owner: {thread.assignee}
                    </span>
                  </button>
                ))}
              </div>

              <div className="group relative flex min-h-[380px] min-w-0 flex-col justify-between p-5">
                <HoverPatternLayer variant="inbox" className="opacity-[0.22]" />

                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E6ED] pb-3">
                    <div>
                      <p className="text-sm font-semibold text-[#0E1116]">{selectedThread.name}</p>
                      <p className="text-xs text-[#4B5563]">{selectedThread.company}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        aria-label="Assign teammate"
                        value={selectedThread.assignee}
                        onChange={(e) => {
                          const next = e.target.value;
                          setThreads((prev) =>
                            prev.map((t) =>
                              t.id === selectedThread.id ? { ...t, assignee: next } : t,
                            ),
                          );
                        }}
                        className="h-8 rounded-md border border-[#E2E6ED] bg-[#F5F6F8] px-2.5 text-xs font-medium text-[#0E1116]"
                      >
                        <option value="Ananya Sharma">Ananya Sharma</option>
                        <option value="Vikram Rao">Vikram Rao</option>
                        <option value="Priya Nair">Priya Nair</option>
                      </select>
                      <span className="rounded-md bg-[#E0F2FE] px-2.5 py-1 text-[11px] font-semibold text-[#0369A1]">
                        {selectedThread.windowText}
                      </span>
                    </div>
                  </div>

                  <div
                    className="mt-4 max-h-[210px] space-y-2.5 overflow-y-auto pr-1"
                    data-lenis-prevent
                  >
                    {selectedThread.messages.map((msg) => (
                      <motion.div
                        key={msg.id}
                        initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={cn(
                          "max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed",
                          msg.sender === "customer"
                            ? "border border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116]"
                            : msg.sender === "note"
                              ? "border border-[#FDE047] bg-[#FEF9C3]/80 text-[#0E1116]"
                              : "ml-auto border border-[#BAE6FD] bg-[#E0F2FE] text-[#0E1116]",
                        )}
                      >
                        {msg.sender === "note" ? (
                          <span className="mb-1 inline-flex items-center gap-1 font-semibold text-[#0E1116]">
                            <Lock className="size-3" aria-hidden="true" /> Private team note
                          </span>
                        ) : null}
                        <p>{msg.text}</p>
                        <span className="mt-1 block text-[10px] text-[#4B5563]">{msg.time}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 mt-4 border-t border-[#E2E6ED] pt-3">
                  <div className="mb-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setComposerMode("agent")}
                      className={cn(
                        "rounded-md px-2.5 py-1 text-xs font-semibold",
                        composerMode === "agent"
                          ? "bg-[#0E1116] text-white"
                          : "bg-[#F5F6F8] text-[#4B5563]",
                      )}
                    >
                      Reply to customer
                    </button>
                    <button
                      type="button"
                      onClick={() => setComposerMode("note")}
                      className={cn(
                        "rounded-md px-2.5 py-1 text-xs font-semibold",
                        composerMode === "note"
                          ? "bg-[#FEF9C3] text-[#0E1116] ring-1 ring-[#FDE047]"
                          : "bg-[#F5F6F8] text-[#4B5563]",
                      )}
                    >
                      Private team note
                    </button>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={composerText}
                      onChange={(e) => setComposerText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSendSampleMessage();
                      }}
                      placeholder={
                        composerMode === "note"
                          ? "Write a note only your team sees..."
                          : "Write a reply to test this preview..."
                      }
                      className="h-10 flex-1 rounded-lg border border-[#E2E6ED] bg-[#F5F6F8] px-3 text-sm text-[#0E1116]"
                    />
                    <button
                      type="button"
                      onClick={handleSendSampleMessage}
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#EAB308] bg-[#FACC15] px-4 text-xs font-semibold text-[#0E1116] hover:bg-[#EAB308]"
                    >
                      <Send className="size-3.5" aria-hidden="true" />
                      <span>Preview send</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}

          {/* 2. CUSTOMER PROFILES */}
          {activeTab === "customers" ? (
            <motion.div
              key="tab-customers"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASING.emphasizedOut }}
              className="group relative grid divide-y divide-[#E2E6ED] p-5 sm:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:divide-x lg:divide-y-0"
            >
              <HoverPatternLayer variant="crm" className="opacity-[0.22]" />

              <div className="relative z-10 space-y-4 pb-6 lg:pr-8 lg:pb-0">
                <h3 className="font-display text-xl font-semibold text-[#0E1116]">
                  Know every customer.
                </h3>
                <div className="flex items-center gap-3 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-4">
                  <span className="inline-flex size-11 items-center justify-center rounded-lg bg-[#E0F2FE] text-sm font-bold text-[#0369A1]">
                    RK
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0E1116]">Rohan Kulkarni</p>
                    <p className="text-xs text-[#4B5563]">
                      +91 98XXX XX214 · Bengaluru (Example data)
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-lg border border-[#E2E6ED] bg-white p-3">
                    <span className="text-[#4B5563]">What they want</span>
                    <p className="mt-1 font-semibold text-[#0E1116]">Block B Walkthrough</p>
                  </div>
                  <div className="rounded-lg border border-[#E2E6ED] bg-white p-3">
                    <span className="text-[#4B5563]">Estimated deal</span>
                    <p className="mt-1 font-mono font-semibold text-[#0369A1]">
                      ₹1,20,000 (Example)
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#0E1116]">Customer tags</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {["Site Visit", "Bengaluru", "Saturday 11 AM", "Brochure Sent"].map((tag) => {
                      const selected = customerTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() =>
                            setCustomerTags((prev) =>
                              prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag],
                            )
                          }
                          className={cn(
                            "rounded-md border px-2.5 py-1 text-xs font-medium transition-colors",
                            selected
                              ? "border-[#BAE6FD] bg-[#E0F2FE] text-[#0369A1]"
                              : "border-[#E2E6ED] bg-white text-[#4B5563]",
                          )}
                        >
                          {selected ? `✓ ${tag}` : `+ ${tag}`}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="relative z-10 pt-6 lg:pt-0 lg:pl-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#0E1116]">Activity history</p>
                  <button
                    type="button"
                    onClick={handleAddSampleEnquiry}
                    className="rounded-lg border border-[#EAB308] bg-[#FACC15] px-3 py-1.5 text-xs font-semibold text-[#0E1116] hover:bg-[#EAB308]"
                  >
                    + Add example note
                  </button>
                </div>

                <div className="mt-4 space-y-2.5">
                  <AnimatePresence initial={false}>
                    {timelineEvents.map((ev) => (
                      <motion.div
                        key={ev}
                        initial={reducedMotion ? false : { opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex items-start gap-2.5 rounded-lg border border-[#E2E6ED] bg-[#F5F6F8] px-3.5 py-2.5 text-xs text-[#0E1116]"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-3.5 shrink-0 text-[#0369A1]"
                          aria-hidden="true"
                        />
                        <span>{ev}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ) : null}

          {/* 3. SALES PIPELINE */}
          {activeTab === "pipeline" ? (
            <motion.div
              key="tab-pipeline"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASING.emphasizedOut }}
              className="group relative p-5 sm:p-6"
            >
              <HoverPatternLayer variant="pipeline" className="opacity-[0.22]" />

              <div className="relative z-10 flex flex-wrap items-baseline justify-between gap-2 pb-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#0E1116]">
                    Never lose track of a deal.
                  </h3>
                  <p className="mt-1 text-xs text-[#4B5563]">
                    Move deals across stages to see how totals update automatically (example
                    numbers).
                  </p>
                </div>
              </div>

              <div className="relative z-10 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                {PIPELINE_STAGES.map((stage) => {
                  const stageDeals = deals.filter((d) => d.stage === stage);
                  const total = stageDeals.reduce((sum, d) => sum + d.valueInr, 0);
                  return (
                    <div
                      key={stage}
                      className={cn(
                        "flex min-h-[210px] flex-col rounded-xl border p-3.5",
                        stage === "Closed deal"
                          ? "border-[#EAB308] bg-[#FEF9C3]/55"
                          : "border-[#E2E6ED] bg-[#F5F6F8]",
                      )}
                    >
                      <div className="border-b border-[#E2E6ED] pb-2.5">
                        <div className="flex items-center justify-between text-xs font-semibold text-[#0E1116]">
                          <span>{stage}</span>
                          <span>{stageDeals.length}</span>
                        </div>
                        <p className="mt-1 font-mono text-sm font-semibold text-[#0369A1] tabular-nums">
                          <NumberTicker
                            value={total}
                            duration={0.35}
                            format={(n) => `₹${Math.round(n).toLocaleString("en-IN")}`}
                          />
                        </p>
                      </div>

                      <div className="mt-3 space-y-2">
                        {stageDeals.map((deal) => (
                          <motion.div
                            key={deal.id}
                            layoutId={reducedMotion ? undefined : `ws-deal-${deal.id}`}
                            transition={SPRING.snappy}
                            className="rounded-lg border border-[#E2E6ED] bg-white p-3"
                          >
                            <p className="text-xs font-semibold text-[#0E1116]">{deal.title}</p>
                            <p className="mt-0.5 text-[11px] text-[#4B5563]">{deal.contact}</p>
                            <p className="mt-1.5 font-mono text-xs font-semibold text-[#0E1116]">
                              ₹{deal.valueInr.toLocaleString("en-IN")}
                            </p>
                            <div className="mt-2.5 flex items-center justify-between border-t border-[#E2E6ED] pt-2">
                              <button
                                type="button"
                                disabled={deal.stage === PIPELINE_STAGES[0]}
                                onClick={() => moveDeal(deal.id, -1)}
                                aria-label={`Move ${deal.title} back`}
                                className="rounded border border-[#E2E6ED] p-1 text-[#0E1116] disabled:opacity-35"
                              >
                                <ArrowLeft className="size-3" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                disabled={deal.stage === PIPELINE_STAGES[PIPELINE_STAGES.length - 1]}
                                onClick={() => moveDeal(deal.id, 1)}
                                aria-label={`Advance ${deal.title}`}
                                className="rounded border border-[#E2E6ED] p-1 text-[#0E1116] disabled:opacity-35"
                              >
                                <ArrowRight className="size-3" aria-hidden="true" />
                              </button>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ) : null}

          {/* 4. CAMPAIGNS */}
          {activeTab === "campaigns" ? (
            <motion.div
              key="tab-campaigns"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASING.emphasizedOut }}
              className="grid gap-6 p-5 sm:p-6 lg:grid-cols-2"
            >
              <div className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-[#0E1116]">
                  Keep your customers informed.
                </h3>
                <p className="text-xs leading-relaxed text-[#4B5563]">
                  Send important announcements using approved WhatsApp message templates only to
                  customers who chose to receive updates from you.
                </p>

                <div className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#0E1116]">Audience with permission</span>
                    <span className="rounded bg-[#E0F2FE] px-2 py-0.5 font-semibold text-[#0369A1]">
                      Opt-in verified (Example)
                    </span>
                  </div>
                  <p className="mt-2 text-[#4B5563]">
                    Preview personalized name:{" "}
                    {(["Rohan", "Meera"] as const).map((name) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => setSampleLead(name)}
                        className={cn(
                          "ml-1.5 rounded border px-2 py-0.5 font-semibold",
                          sampleLead === name
                            ? "border-[#EAB308] bg-[#FACC15] text-[#0E1116]"
                            : "border-[#E2E6ED] bg-white text-[#4B5563]",
                        )}
                      >
                        {name}
                      </button>
                    ))}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setCampaignChecked(true)}
                  className="rounded-lg border border-[#EAB308] bg-[#FACC15] px-4 py-2 text-xs font-semibold text-[#0E1116] hover:bg-[#EAB308]"
                >
                  Check if messages can be sent
                </button>
              </div>

              <div className="space-y-4 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0E1116]">Approved Template Preview</span>
                  <span className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-[#4B5563]">
                    Example only · Nothing sent
                  </span>
                </div>

                <div className="rounded-xl border border-[#E2E6ED] bg-white p-4 text-sm leading-relaxed text-[#0E1116]">
                  Hi <strong>{sampleLead}</strong>, your Saturday walkthrough at Crestline Block B
                  is confirmed for 11:00 AM. Reply here anytime if you want to change the slot.
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  {[
                    { label: "Audience check", val: campaignChecked ? "Verified ✓" : "Waiting" },
                    { label: "Template status", val: campaignChecked ? "Approved ✓" : "Ready" },
                    { label: "Ready to queue", val: campaignChecked ? "Yes" : "Pending check" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-lg border border-[#E2E6ED] bg-white p-2.5">
                      <span className="block text-[11px] text-[#4B5563]">{stat.label}</span>
                      <span className="mt-1 block font-mono text-xs font-semibold text-[#0E1116]">
                        {stat.val}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : null}

          {/* 5. OPTIONAL AI ASSISTANCE */}
          {activeTab === "ai" ? (
            <motion.div
              key="tab-ai"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASING.emphasizedOut }}
              className="grid gap-6 p-5 sm:p-6 lg:grid-cols-2"
            >
              <div className="space-y-4">
                <h3 className="font-display text-xl font-semibold text-[#0E1116]">
                  Find the right words, faster.
                </h3>
                <p className="text-xs leading-relaxed text-[#4B5563]">
                  Want help writing faster replies? Connect your own AI account (like OpenAI or
                  Anthropic) in Settings. Your team always reviews and approves every message before
                  it is sent—or turn AI off completely.
                </p>

                <div className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-4 text-xs">
                  <span className="font-semibold text-[#0369A1]">Incoming customer question</span>
                  <p className="mt-1.5 text-sm text-[#0E1116]">
                    &ldquo;Hi, can we confirm East Gate visitor parking for Saturday at 11
                    AM?&rdquo;
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setAiApproved(false);
                    if (reducedMotion) {
                      setAiDrafted(SUGGESTED_AI_REPLY);
                      setAiStreaming(false);
                    } else {
                      setAiDrafted("");
                      setAiStreaming(true);
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#EAB308] bg-[#FACC15] px-4 py-2 text-xs font-semibold text-[#0E1116] hover:bg-[#EAB308]"
                >
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  <span>Write suggested reply</span>
                </button>
              </div>

              <div className="space-y-3 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0E1116]">Draft for team review</span>
                  <span className="text-[#4B5563]">Example preview · Nothing sent</span>
                </div>

                <textarea
                  rows={4}
                  value={aiDrafted}
                  onChange={(e) => setAiDrafted(e.target.value)}
                  placeholder="Click 'Write suggested reply' to see a draft your team can edit before sending..."
                  className="w-full rounded-xl border border-[#E2E6ED] bg-white p-3.5 text-xs leading-relaxed text-[#0E1116]"
                />

                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#4B5563]">
                    <ShieldAlert className="size-3.5 text-[#0369A1]" aria-hidden="true" />
                    Optional feature · Connect your own AI account
                  </span>
                  <button
                    type="button"
                    disabled={!aiDrafted}
                    onClick={() => setAiApproved(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0E1116] px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-40"
                  >
                    <Check className="size-3.5" aria-hidden="true" />
                    <span>{aiApproved ? "Ready to send" : "Approve reply"}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </section>
  );
}
