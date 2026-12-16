"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Bot,
  CheckCheck,
  Clock,
  GitBranch,
  Inbox,
  Kanban,
  Lock,
  Megaphone,
  Search,
  Send,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";

import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";
import { EASING, SPRING, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type WorkbenchTabId = "inbox" | "pipelines" | "campaigns" | "ai-api";

interface WorkbenchThread {
  id: string;
  name: string;
  phone: string;
  cityTag: string;
  vertical: string;
  assignee: string;
  unassigned: boolean;
  hoursRemaining: number;
  dealInr: number;
  lastMessage: string;
  messages: { sender: "customer" | "agent" | "note"; text: string; time: string }[];
}

interface WorkbenchDeal {
  id: string;
  contact: string;
  title: string;
  valueInr: number;
  owner: string;
  stageIdx: number;
}

const INITIAL_THREADS: WorkbenchThread[] = [
  {
    id: "rohan",
    name: "Rohan Deshmukh",
    phone: "+91 98204 11904",
    cityTag: "Whitefield · 3BHK",
    vertical: "Real Estate",
    assignee: "Ananya",
    unassigned: false,
    hoursRemaining: 22,
    dealInr: 14500000,
    lastMessage: SOLUTIONS_CATALOG[0].sampleEnquiry.message,
    messages: [
      {
        sender: "customer",
        text: SOLUTIONS_CATALOG[0].sampleEnquiry.message,
        time: "10:12 AM",
      },
      {
        sender: "note",
        text: SOLUTIONS_CATALOG[0].sampleEnquiry.followUpNote,
        time: "10:14 AM",
      },
    ],
  },
  {
    id: "meera",
    name: "Meera Krishnan",
    phone: "+91 98450 84210",
    cityTag: "Foundation Batch",
    vertical: "Coaching",
    assignee: "Karthik",
    unassigned: false,
    hoursRemaining: 5,
    dealInr: 68000,
    lastMessage: SOLUTIONS_CATALOG[1].sampleEnquiry.message,
    messages: [
      {
        sender: "customer",
        text: SOLUTIONS_CATALOG[1].sampleEnquiry.message,
        time: "09:40 AM",
      },
      {
        sender: "agent",
        text: "Hi Meera! Evening batch runs 5:30 PM – 7:30 PM. Would you like a Saturday counselling slot?",
        time: "09:44 AM",
      },
    ],
  },
  {
    id: "anjali",
    name: "Anjali Kapoor",
    phone: "+91 98111 40922",
    cityTag: "VIP Buyer · Express",
    vertical: "E-Commerce",
    assignee: "Unassigned",
    unassigned: true,
    hoursRemaining: 19,
    dealInr: 4850,
    lastMessage: SOLUTIONS_CATALOG[3].sampleEnquiry.message,
    messages: [
      {
        sender: "customer",
        text: SOLUTIONS_CATALOG[3].sampleEnquiry.message,
        time: "11:05 AM",
      },
    ],
  },
  {
    id: "suresh",
    name: "Suresh Iyer",
    phone: "+91 99002 51877",
    cityTag: "Returning Patient",
    vertical: "Clinics",
    assignee: "Priya",
    unassigned: false,
    hoursRemaining: 14,
    dealInr: 2500,
    lastMessage: SOLUTIONS_CATALOG[4].sampleEnquiry.message,
    messages: [
      {
        sender: "customer",
        text: SOLUTIONS_CATALOG[4].sampleEnquiry.message,
        time: "Yesterday",
      },
      {
        sender: "agent",
        text: "Moved you to Saturday 10:30 AM. See you at Indiranagar clinic!",
        time: "08:50 AM",
      },
    ],
  },
];

const PIPELINE_STAGES = [
  "New Enquiry",
  "Qualified",
  "Visit / Proposal",
  "Closed Won",
] as const;

const INITIAL_DEALS: WorkbenchDeal[] = [
  {
    id: "d1",
    contact: "Rohan Deshmukh",
    title: "Whitefield 3BHK Unit",
    valueInr: 14500000,
    owner: "Ananya",
    stageIdx: 2,
  },
  {
    id: "d2",
    contact: "Vikram Malhotra",
    title: "3-Clinic Meta Ads Retainer",
    valueInr: 85000,
    owner: "Rhea",
    stageIdx: 2,
  },
  {
    id: "d3",
    contact: "Meera Krishnan",
    title: "Foundation Annual Batch",
    valueInr: 68000,
    owner: "Karthik",
    stageIdx: 1,
  },
  {
    id: "d4",
    contact: "Anjali Kapoor",
    title: "Express Linen Order",
    valueInr: 4850,
    owner: "Unassigned",
    stageIdx: 0,
  },
];

const WORKBENCH_TABS: ReadonlyArray<{
  id: WorkbenchTabId;
  num: string;
  label: string;
  icon: typeof Inbox;
}> = [
  { id: "inbox", num: "01", label: "Shared Inbox", icon: Inbox },
  { id: "pipelines", num: "02", label: "CRM & Pipelines", icon: Kanban },
  { id: "campaigns", num: "03", label: "Campaigns & Flows", icon: Megaphone },
  { id: "ai-api", num: "04", label: "BYO AI & MCP", icon: Bot },
];

const CAMPAIGN_SEGMENTS = [
  {
    id: "whitefield",
    label: "Whitefield 3BHK Leads",
    recipients: 318,
    templateName: "site_visit_saturday_reminder",
    category: "UTILITY",
    variableOne: "Rohan",
    variableTwo: "Sat 11:00 AM · East Wing Model Flat",
    buttons: ["Confirm slot", "Reschedule"],
  },
  {
    id: "vip",
    label: "Opted-in VIP Buyers",
    recipients: 1240,
    templateName: "express_dispatch_confirmation",
    category: "UTILITY",
    variableOne: "Anjali",
    variableTwo: "Pune Express Dispatch · 48h",
    buttons: ["Track dispatch", "Talk to support"],
  },
  {
    id: "batch",
    label: "Evening Batch Enquiries",
    recipients: 490,
    templateName: "demo_class_fee_schedule",
    category: "UTILITY",
    variableOne: "Meera",
    variableTwo: "5:30 PM Evening Batch · ₹68,000",
    buttons: ["Reserve demo seat", "Call counsellor"],
  },
] as const;

export function ZeroWorkbench() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<WorkbenchTabId>("inbox");

  // 01 Inbox state
  const [threads, setThreads] = useState<WorkbenchThread[]>(INITIAL_THREADS);
  const [selectedThreadId, setSelectedThreadId] = useState<string>("rohan");
  const [inboxQuery, setInboxQuery] = useState("");
  const [inboxFilter, setInboxFilter] = useState<"all" | "unassigned" | "urgent">("all");
  const [composeMode, setComposeMode] = useState<"reply" | "note">("reply");
  const [draftText, setDraftText] = useState(
    "Saturday 11:00 AM is reserved for you—sharing tower location pin now.",
  );
  const [deliveryState, setDeliveryState] = useState<"idle" | "sending" | "read">("read");

  // 02 Pipeline state
  const [deals, setDeals] = useState<WorkbenchDeal[]>(INITIAL_DEALS);
  const [selectedDealId, setSelectedDealId] = useState<string>("d1");

  // 03 Campaigns & Flows state
  const [segmentIdx, setSegmentIdx] = useState(0);
  const [flowStep, setFlowStep] = useState<number>(0);
  const flowTimersRef = useRef<number[]>([]);

  // 04 BYO AI & API state
  const [aiStatus, setAiStatus] = useState<"idle" | "thinking" | "ready" | "accepted">("ready");
  const [aiText, setAiText] = useState(
    "Hi Rohan! Yes, Saturday 11:00 AM is available for our Whitefield 3BHK east-facing unit. Shall I share the brochure and parking pin?",
  );
  const [apiMode, setApiMode] = useState<"mcp" | "rest">("mcp");

  useEffect(() => {
    return () => {
      flowTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const filteredThreads = threads.filter((t) => {
    if (inboxFilter === "unassigned" && !t.unassigned) return false;
    if (inboxFilter === "urgent" && t.hoursRemaining > 6) return false;
    if (!inboxQuery.trim()) return true;
    const q = inboxQuery.toLowerCase();
    return (
      t.name.toLowerCase().includes(q) ||
      t.cityTag.toLowerCase().includes(q) ||
      t.vertical.toLowerCase().includes(q)
    );
  });

  const activeThread =
    threads.find((t) => t.id === selectedThreadId) ?? filteredThreads[0] ?? threads[0];

  const handleSendWorkbenchMessage = () => {
    const trimmed = draftText.trim();
    if (!trimmed) return;
    setDeliveryState("sending");
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              unassigned: false,
              assignee: t.assignee === "Unassigned" ? "Ananya" : t.assignee,
              lastMessage: trimmed,
              messages: [
                ...t.messages,
                {
                  sender: composeMode === "note" ? "note" : "agent",
                  text: trimmed,
                  time: "Just now",
                },
              ],
            }
          : t,
      ),
    );
    setDraftText("");
    window.setTimeout(() => setDeliveryState("read"), 350);
  };

  const moveDeal = (dealId: string, delta: -1 | 1) => {
    setDeals((prev) =>
      prev.map((d) =>
        d.id === dealId
          ? { ...d, stageIdx: Math.max(0, Math.min(PIPELINE_STAGES.length - 1, d.stageIdx + delta)) }
          : d,
      ),
    );
  };

  const triggerFlowSimulation = () => {
    flowTimersRef.current.forEach((id) => window.clearTimeout(id));
    flowTimersRef.current = [];
    setFlowStep(1);
    flowTimersRef.current.push(window.setTimeout(() => setFlowStep(2), 380));
    flowTimersRef.current.push(window.setTimeout(() => setFlowStep(3), 760));
    flowTimersRef.current.push(window.setTimeout(() => setFlowStep(4), 1140));
  };

  const runAiDraft = () => {
    setAiStatus("thinking");
    window.setTimeout(() => {
      setAiText(
        "Whitefield 3BHK tours are open Saturday 10 AM – 6 PM. GST breakdown + RERA brochure attached below.",
      );
      setAiStatus("ready");
    }, 520);
  };

  const selectedSegment = CAMPAIGN_SEGMENTS[segmentIdx] ?? CAMPAIGN_SEGMENTS[0];
  const selectedDeal = deals.find((d) => d.id === selectedDealId) ?? deals[0];

  return (
    <section id="workbench" className="scroll-mt-20 border-b border-[#E2E6ED] bg-[#F5F6F8] py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Top editorial bar above the interactive frame */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
              Interactive Product Workbench
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.03em] text-[#0E1116] sm:text-3xl">
              Try every Zest workflow live in this frame.
            </h2>
          </div>

          <Link
            href="/demo"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E6ED] bg-white px-4 py-2 text-xs font-semibold text-[#0E1116] transition-colors hover:border-[#38BDF8] hover:bg-[#EFF6FF] hover:text-[#0369A1]"
          >
            <span>Open full-screen sandbox</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Window Shell */}
        <div className="overflow-hidden rounded-[20px] border border-[#E2E6ED] bg-white shadow-[0_24px_54px_-22px_rgba(14,17,22,0.12)]">
          {/* App Chrome Header + Spring 01-04 Pill Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E6ED] bg-[#EBEEF2]/65 px-4 py-3 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-[#CBD3DF]" />
                <span className="size-2.5 rounded-full bg-[#CBD3DF]" />
                <span className="size-2.5 rounded-full bg-[#38BDF8]" />
              </span>
              <span className="rounded-md border border-[#E2E6ED] bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#4B5563]">
                zest.app / workspace
              </span>
            </div>

            {/* Spring-animated 01-04 Tab Switcher */}
            <div
              role="tablist"
              aria-label="Zest live product workbench tabs"
              className="flex flex-wrap items-center gap-1 rounded-full border border-[#E2E6ED] bg-white p-1"
            >
              {WORKBENCH_TABS.map((tab) => {
                const active = activeTab === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:outline-none",
                      active ? "text-[#0E1116]" : "text-[#4B5563] hover:text-[#0E1116]",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId={reducedMotion ? undefined : "zest-workbench-pill"}
                        transition={SPRING.snappy}
                        className="absolute inset-0 rounded-full border border-[#FDE047] bg-[#FEF9C3]"
                      />
                    ) : null}
                    <span className="relative z-10 font-mono text-[11px] text-[#0369A1] tabular-nums">
                      {tab.num}
                    </span>
                    <Icon className="relative z-10 size-3.5" aria-hidden="true" />
                    <span className="relative z-10 hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Workbench Content */}
          <div className="min-h-[430px] p-4 sm:p-6">
            <AnimatePresence mode="wait">
              {activeTab === "inbox" ? (
                <motion.div
                  key="tab-inbox"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASING.emphasizedOut }}
                  className="grid gap-5 lg:grid-cols-[0.9fr_1.3fr]"
                >
                  {/* Left: Searchable + Filterable Thread Queue */}
                  <div className="flex flex-col rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-3.5">
                    <div className="relative">
                      <Search
                        className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-[#8A94A6]"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={inboxQuery}
                        onChange={(e) => setInboxQuery(e.target.value)}
                        placeholder="Filter leads, city tags, or verticals..."
                        aria-label="Filter workbench conversations"
                        className="h-9 w-full rounded-xl border border-[#E2E6ED] bg-white pr-8 pl-9 text-xs text-[#0E1116] placeholder:text-[#8A94A6] focus:border-[#38BDF8] focus:outline-none"
                      />
                      {inboxQuery ? (
                        <button
                          type="button"
                          onClick={() => setInboxQuery("")}
                          aria-label="Clear filter"
                          className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#8A94A6] hover:text-[#0E1116]"
                        >
                          <X className="size-3.5" />
                        </button>
                      ) : null}
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {[
                        { id: "all", label: "All chats" },
                        { id: "unassigned", label: "Unassigned" },
                        { id: "urgent", label: "Window < 6h" },
                      ].map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setInboxFilter(f.id as typeof inboxFilter)}
                          className={cn(
                            "rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors",
                            inboxFilter === f.id
                              ? "border border-[#BAE6FD] bg-[#E0F2FE] text-[#0369A1]"
                              : "border border-[#E2E6ED] bg-white text-[#4B5563] hover:text-[#0E1116]",
                          )}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>

                    <div className="mt-3 space-y-2">
                      {filteredThreads.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-[#E2E6ED] bg-white p-4 text-center text-xs text-[#4B5563]">
                          No enquiries match &ldquo;{inboxQuery}&rdquo;.
                        </p>
                      ) : (
                        filteredThreads.map((t) => {
                          const selected = t.id === activeThread.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => setSelectedThreadId(t.id)}
                              className={cn(
                                "w-full rounded-xl border p-3 text-left transition-colors",
                                selected
                                  ? "border-[#38BDF8] bg-[#EFF6FF]"
                                  : "border-[#E2E6ED] bg-white hover:bg-[#EBEEF2]/45",
                              )}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-semibold text-[#0E1116]">{t.name}</span>
                                <span
                                  className={cn(
                                    "rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums",
                                    t.hoursRemaining <= 6
                                      ? "bg-[#FEF9C3] text-[#0E1116] ring-1 ring-[#FDE047]"
                                      : "bg-white text-[#4B5563] ring-1 ring-[#E2E6ED]",
                                  )}
                                >
                                  {t.hoursRemaining}h window
                                </span>
                              </div>
                              <p className="mt-1 truncate text-[11px] text-[#4B5563]">{t.lastMessage}</p>
                              <div className="mt-2 flex items-center justify-between text-[10px]">
                                <span className="rounded bg-[#E0F2FE] px-1.5 py-0.5 font-medium text-[#0369A1]">
                                  {t.cityTag}
                                </span>
                                <span className="font-mono text-[#8A94A6]">Owner: {t.assignee}</span>
                              </div>
                            </button>
                          );
                        })
                      )}
                    </div>
                  </div>

                  {/* Right: Active Chat + 24h Window + Reply/Note Composer */}
                  <div className="flex flex-col justify-between rounded-2xl border border-[#E2E6ED] bg-white p-4">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E6ED] pb-3">
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-bold text-[#0E1116]">{activeThread.name}</p>
                            <span className="rounded-full bg-[#FEF9C3] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0E1116] ring-1 ring-[#FDE047]">
                              {activeThread.vertical}
                            </span>
                          </div>
                          <p className="font-mono text-[11px] text-[#8A94A6]">{activeThread.phone}</p>
                        </div>

                        <div className="flex items-center gap-2 rounded-full border border-[#BAE6FD] bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#0369A1] tabular-nums">
                          <Clock className="size-3.5" aria-hidden="true" />
                          <span>{activeThread.hoursRemaining}h 24h-window open</span>
                        </div>
                      </div>

                      {/* Messages list */}
                      <div className="mt-4 space-y-2.5">
                        {activeThread.messages.map((m, idx) => (
                          <div
                            key={`${m.time}-${idx}`}
                            className={cn(
                              "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed",
                              m.sender === "customer"
                                ? "border border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116]"
                                : m.sender === "note"
                                  ? "ml-auto border border-[#FDE047] bg-[#FEF9C3] text-[#0E1116]"
                                  : "ml-auto border border-[#BAE6FD] bg-[#E0F2FE] text-[#0E1116]",
                            )}
                          >
                            {m.sender === "note" ? (
                              <span className="mb-1 flex items-center gap-1 font-mono text-[10px] font-semibold uppercase">
                                <Lock className="size-3" aria-hidden="true" /> Internal Team Note
                              </span>
                            ) : null}
                            <p>{m.text}</p>
                            <div className="mt-1 flex items-center justify-end gap-1 font-mono text-[10px] text-[#4B5563]">
                              <span>{m.time}</span>
                              {m.sender === "agent" ? (
                                <CheckCheck
                                  className={cn(
                                    "size-3.5",
                                    deliveryState === "read" ? "text-[#0369A1]" : "text-[#8A94A6]",
                                  )}
                                  aria-hidden="true"
                                />
                              ) : null}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Reply / Private Note composer */}
                    <div className="mt-4 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-3">
                      <div className="mb-2 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setComposeMode("reply")}
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors",
                            composeMode === "reply"
                              ? "bg-[#E0F2FE] text-[#0369A1] ring-1 ring-[#38BDF8]"
                              : "bg-white text-[#4B5563]",
                          )}
                        >
                          WhatsApp Reply
                        </button>
                        <button
                          type="button"
                          onClick={() => setComposeMode("note")}
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors",
                            composeMode === "note"
                              ? "bg-[#FEF9C3] text-[#0E1116] ring-1 ring-[#FDE047]"
                              : "bg-white text-[#4B5563]",
                          )}
                        >
                          Internal Note
                        </button>
                      </div>
                      <div className="flex flex-col gap-2 sm:flex-row">
                        <input
                          type="text"
                          value={draftText}
                          onChange={(e) => setDraftText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleSendWorkbenchMessage();
                            }
                          }}
                          aria-label="Workbench composer input"
                          placeholder={
                            composeMode === "note"
                              ? "Leave a team-only internal note..."
                              : "Type WhatsApp reply inside active 24h window..."
                          }
                          className="h-9 flex-1 rounded-xl border border-[#E2E6ED] bg-white px-3 text-xs text-[#0E1116] focus:border-[#38BDF8] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleSendWorkbenchMessage}
                          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#FACC15] px-4 text-xs font-semibold text-[#0E1116] ring-1 ring-[#EAB308] transition-colors hover:bg-[#EAB308]"
                        >
                          <Send className="size-3.5" aria-hidden="true" />
                          <span>{composeMode === "note" ? "Save note" : "Send reply"}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : activeTab === "pipelines" ? (
                <motion.div
                  key="tab-pipelines"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASING.emphasizedOut }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-[#4B5563]">
                      Click any deal card or use <span className="font-semibold text-[#0E1116]">Move ← / →</span> to watch live ₹ column totals recalculate.
                    </p>
                    <span className="rounded-full bg-[#EFF6FF] px-3 py-1 font-mono text-xs font-semibold text-[#0369A1] tabular-nums">
                      Pipeline Total: ₹
                      {deals.reduce((sum, d) => sum + d.valueInr, 0).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="grid gap-3 md:grid-cols-4">
                    {PIPELINE_STAGES.map((stageName, sIdx) => {
                      const stageDeals = deals.filter((d) => d.stageIdx === sIdx);
                      const stageTotal = stageDeals.reduce((sum, d) => sum + d.valueInr, 0);
                      return (
                        <div
                          key={stageName}
                          className={cn(
                            "rounded-2xl border p-3",
                            sIdx === PIPELINE_STAGES.length - 1
                              ? "border-[#FDE047] bg-[#FEF9C3]/40"
                              : "border-[#E2E6ED] bg-[#F5F6F8]",
                          )}
                        >
                          <div className="flex items-center justify-between gap-2 pb-2.5">
                            <span className="text-xs font-bold text-[#0E1116]">{stageName}</span>
                            <span className="font-mono text-[11px] font-semibold text-[#0369A1] tabular-nums">
                              ₹{stageTotal.toLocaleString("en-IN")}
                            </span>
                          </div>
                          <div className="space-y-2">
                            {stageDeals.length === 0 ? (
                              <div className="rounded-xl border border-dashed border-[#E2E6ED] bg-white/60 p-3 text-center text-[11px] text-[#8A94A6]">
                                Drop or move deal here
                              </div>
                            ) : (
                              stageDeals.map((deal) => {
                                const isSel = deal.id === selectedDeal.id;
                                return (
                                  <div
                                    key={deal.id}
                                    onClick={() => setSelectedDealId(deal.id)}
                                    className={cn(
                                      "cursor-pointer rounded-xl border bg-white p-3 transition-colors",
                                      isSel
                                        ? "border-[#38BDF8] ring-1 ring-[#38BDF8]"
                                        : "border-[#E2E6ED] hover:border-[#CBD3DF]",
                                    )}
                                  >
                                    <p className="text-xs font-semibold text-[#0E1116]">
                                      {deal.title}
                                    </p>
                                    <p className="mt-0.5 text-[11px] text-[#4B5563]">
                                      {deal.contact} · {deal.owner}
                                    </p>
                                    <div className="mt-2.5 flex items-center justify-between">
                                      <span className="font-mono text-xs font-bold text-[#0E1116] tabular-nums">
                                        ₹{deal.valueInr.toLocaleString("en-IN")}
                                      </span>
                                      <div className="flex items-center gap-1">
                                        <button
                                          type="button"
                                          disabled={deal.stageIdx === 0}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            moveDeal(deal.id, -1);
                                          }}
                                          aria-label={`Move ${deal.title} back`}
                                          className="inline-flex size-6 items-center justify-center rounded-md border border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116] disabled:opacity-35 hover:bg-[#E0F2FE]"
                                        >
                                          <ArrowLeft className="size-3" />
                                        </button>
                                        <button
                                          type="button"
                                          disabled={deal.stageIdx === PIPELINE_STAGES.length - 1}
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            moveDeal(deal.id, 1);
                                          }}
                                          aria-label={`Advance ${deal.title}`}
                                          className="inline-flex size-6 items-center justify-center rounded-md border border-[#FDE047] bg-[#FEF9C3] text-[#0E1116] disabled:opacity-35 hover:bg-[#FACC15]"
                                        >
                                          <ArrowRight className="size-3" />
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                );
                              })
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ) : activeTab === "campaigns" ? (
                <motion.div
                  key="tab-campaigns"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASING.emphasizedOut }}
                  className="grid gap-5 lg:grid-cols-2"
                >
                  {/* Meta Template Broadcast Preview */}
                  <div className="rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#0369A1] uppercase">
                        Template Broadcast Wizard
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#0E1116] tabular-nums">
                        {selectedSegment.recipients.toLocaleString("en-IN")} opted-in contacts
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {CAMPAIGN_SEGMENTS.map((seg, i) => (
                        <button
                          key={seg.id}
                          type="button"
                          onClick={() => setSegmentIdx(i)}
                          className={cn(
                            "rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                            i === segmentIdx
                              ? "border border-[#FDE047] bg-[#FACC15] text-[#0E1116]"
                              : "border border-[#E2E6ED] bg-white text-[#4B5563] hover:text-[#0E1116]",
                          )}
                        >
                          {seg.label}
                        </button>
                      ))}
                    </div>

                    <div className="mt-4 rounded-2xl border border-[#E2E6ED] bg-white p-4 shadow-sm">
                      <div className="flex items-center justify-between font-mono text-[11px] text-[#8A94A6]">
                        <span>{selectedSegment.templateName}</span>
                        <span className="rounded bg-[#E0F2FE] px-1.5 py-0.5 font-semibold text-[#0369A1]">
                          {selectedSegment.category}
                        </span>
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-[#0E1116]">
                        Hi{" "}
                        <span className="rounded bg-[#FEF9C3] px-1.5 py-0.5 font-mono font-semibold text-[#0E1116] ring-1 ring-[#FDE047]">
                          {selectedSegment.variableOne}
                        </span>
                        , your scheduled update for{" "}
                        <span className="rounded bg-[#E0F2FE] px-1.5 py-0.5 font-mono font-semibold text-[#0369A1] ring-1 ring-[#BAE6FD]">
                          {selectedSegment.variableTwo}
                        </span>{" "}
                        is ready. Reply below to update your slot.
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#E2E6ED] pt-3">
                        {selectedSegment.buttons.map((b) => (
                          <span
                            key={b}
                            className="rounded-lg border border-[#E2E6ED] bg-[#F5F6F8] py-1.5 text-center text-xs font-semibold text-[#0369A1]"
                          >
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Interactive Flow Trace Simulation */}
                  <div className="flex flex-col justify-between rounded-2xl border border-[#E2E6ED] bg-white p-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0369A1] uppercase">
                          <GitBranch className="size-3.5" aria-hidden="true" />
                          Flow Builder Execution (Beta)
                        </span>
                        <button
                          type="button"
                          onClick={triggerFlowSimulation}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#0E1116] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#FACC15] hover:text-[#0E1116]"
                        >
                          <span>Run flow trace</span>
                          <ArrowRight className="size-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="mt-4 space-y-2.5">
                        {[
                          { step: 1, title: "01 · Trigger: First Inbound WhatsApp", detail: "Matches Click-to-WA keyword or brochure scan" },
                          { step: 2, title: "02 · Send Reply Buttons", detail: "Buyer taps 'Schedule Visit' or 'Request Brochure'" },
                          { step: 3, title: "03 · Auto-Tag & Create Deal", detail: "Applies vertical custom fields + currency stage" },
                          { step: 4, title: "04 · Route to Territory Rep", detail: "Assigns owner & opens 24h inbox timer" },
                        ].map((node) => {
                          const done = flowStep >= node.step;
                          const active = flowStep === node.step;
                          return (
                            <div
                              key={node.step}
                              className={cn(
                                "flex items-center justify-between rounded-xl border p-3 transition-colors",
                                active
                                  ? "border-[#FDE047] bg-[#FEF9C3]"
                                  : done
                                    ? "border-[#BAE6FD] bg-[#EFF6FF]"
                                    : "border-[#E2E6ED] bg-[#F5F6F8]",
                              )}
                            >
                              <div>
                                <p className="font-mono text-xs font-semibold text-[#0E1116]">
                                  {node.title}
                                </p>
                                <p className="text-[11px] text-[#4B5563]">{node.detail}</p>
                              </div>
                              <span
                                className={cn(
                                  "size-2.5 rounded-full",
                                  active
                                    ? "bg-[#0E1116]"
                                    : done
                                      ? "bg-[#38BDF8]"
                                      : "bg-[#CBD3DF]",
                                )}
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="tab-ai-api"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: EASING.emphasizedOut }}
                  className="grid gap-5 lg:grid-cols-2"
                >
                  {/* Optional BYO AI Assistant */}
                  <div className="flex flex-col justify-between rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0369A1] uppercase">
                          <Sparkles className="size-3.5" aria-hidden="true" />
                          Optional BYO AI Assistant
                        </span>
                        <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#0369A1]">
                          Zero AI Seat Tax
                        </span>
                      </div>

                      <p className="mt-2 text-xs text-[#4B5563]">
                        Attach your own OpenAI or Anthropic key cleanly in Settings. Suggestions render
                        as reviewable drafts inside the composer—never auto-sent without permission.
                      </p>

                      <div className="mt-4 rounded-2xl border border-dashed border-[#38BDF8] bg-[#EFF6FF] p-4">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-mono font-semibold text-[#0369A1]">
                            {aiStatus === "thinking"
                              ? "Reading Knowledge Base..."
                              : aiStatus === "accepted"
                                ? "Inserted into Composer"
                                : "Suggested Reply Draft"}
                          </span>
                          <span className="font-mono text-[#4B5563]">Ctrl + Enter</span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#0E1116]">
                          {aiStatus === "thinking"
                            ? "Searching indexed PDFs & Whitefield brochure pricing..."
                            : aiText}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={runAiDraft}
                        className="rounded-full border border-[#E2E6ED] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0E1116] hover:bg-[#EBEEF2]"
                      >
                        Regenerate from KB
                      </button>
                      <button
                        type="button"
                        onClick={() => setAiStatus("accepted")}
                        className="rounded-full bg-[#FACC15] px-4 py-1.5 text-xs font-semibold text-[#0E1116] ring-1 ring-[#EAB308] hover:bg-[#EAB308]"
                      >
                        Accept Draft (Ctrl+Enter)
                      </button>
                    </div>
                  </div>

                  {/* REST API v1 & MCP Server Inspector */}
                  <div className="rounded-2xl border border-[#E2E6ED] bg-[#0E1116] p-4 text-white">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#FACC15]">
                        <Terminal className="size-3.5" aria-hidden="true" />
                        Extensible Stack
                      </span>
                      <div className="flex gap-1 rounded-full bg-white/10 p-0.5">
                        {(["mcp", "rest"] as const).map((mode) => (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => setApiMode(mode)}
                            className={cn(
                              "rounded-full px-3 py-1 font-mono text-[11px] font-semibold transition-colors",
                              apiMode === mode
                                ? "bg-[#FACC15] text-[#0E1116]"
                                : "text-white/75 hover:text-white",
                            )}
                          >
                            {mode === "mcp" ? "wacrm-mcp" : "REST /api/v1"}
                          </button>
                        ))}
                      </div>
                    </div>

                    <pre className="mt-3 overflow-x-auto font-mono text-[11px] leading-relaxed text-[#E0F2FE]">
                      {apiMode === "mcp"
                        ? `{
  "mcpServers": {
    "zest": {
      "command": "npx",
      "args": ["-y", "wacrm-mcp"],
      "scopes": ["conversations:read", "contacts:read"]
    }
  }
}
// Ask Claude or Cursor:
// "Show open WhatsApp leads waiting > 15m"`
                        : `POST /api/v1/messages
Authorization: Bearer wacrm_live_•••••
X-Idempotency-Key: msg_2026_12_whitefield

{
  "contact_id": "rohan_deshmukh",
  "type": "template",
  "template_name": "site_visit_saturday_reminder"
}`}
                    </pre>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
