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
  Plus,
  Search,
  Send,
  Sparkles,
  UserCheck,
  Users,
  X,
} from "lucide-react";

import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";
import { EASING, SPRING, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type WorkbenchTabId =
  | "inbox"
  | "crm"
  | "pipeline"
  | "automation"
  | "campaigns"
  | "ai";

interface DemoThread {
  id: string;
  contactName: string;
  maskedPhone: string;
  vertical: string;
  tag: string;
  assignee: string;
  unread: boolean;
  windowHoursLeft: number;
  lastMessage: string;
  customFields: { label: string; value: string }[];
  messages: { sender: "customer" | "agent" | "note"; text: string; time: string }[];
}

interface DemoDeal {
  id: string;
  contact: string;
  title: string;
  valueInr: number;
  owner: string;
  stageIdx: number;
}

const INITIAL_THREADS: DemoThread[] = [
  {
    id: "rohan",
    contactName: "Rohan Deshmukh",
    maskedPhone: "+91 98XXX XX104",
    vertical: "Real Estate",
    tag: "Whitefield · 3BHK",
    assignee: "Ananya",
    unread: true,
    windowHoursLeft: 22,
    lastMessage: SOLUTIONS_CATALOG[0].sampleEnquiry.message,
    customFields: [
      { label: "Preferred Area", value: "Whitefield East" },
      { label: "Unit Type", value: "3BHK · Sample Flat" },
      { label: "Budget", value: "₹1.45 Cr" },
    ],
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
    contactName: "Meera Krishnan",
    maskedPhone: "+91 98XXX XX842",
    vertical: "Coaching",
    tag: "Foundation Batch",
    assignee: "Karthik",
    unread: false,
    windowHoursLeft: 5,
    lastMessage: SOLUTIONS_CATALOG[1].sampleEnquiry.message,
    customFields: [
      { label: "Program", value: "Evening Foundation" },
      { label: "City", value: "Bengaluru" },
      { label: "Counsellor", value: "Karthik" },
    ],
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
    contactName: "Anjali Kapoor",
    maskedPhone: "+91 98XXX XX922",
    vertical: "E-Commerce",
    tag: "Express Order",
    assignee: "Unassigned",
    unread: true,
    windowHoursLeft: 19,
    lastMessage: SOLUTIONS_CATALOG[3].sampleEnquiry.message,
    customFields: [
      { label: "Item Size", value: "Size M · Linen Kurta" },
      { label: "Delivery City", value: "Pune" },
      { label: "Shipping", value: "Express 48h" },
    ],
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
    contactName: "Suresh Iyer",
    maskedPhone: "+91 99XXX XX877",
    vertical: "Local Clinic",
    tag: "Returning Patient",
    assignee: "Priya",
    unread: false,
    windowHoursLeft: 14,
    lastMessage: SOLUTIONS_CATALOG[4].sampleEnquiry.message,
    customFields: [
      { label: "Clinic", value: "Indiranagar Dental" },
      { label: "Next Slot", value: "Saturday 10:30 AM" },
      { label: "Visit Type", value: "6-Month Recall" },
    ],
    messages: [
      {
        sender: "customer",
        text: SOLUTIONS_CATALOG[4].sampleEnquiry.message,
        time: "Yesterday",
      },
      {
        sender: "agent",
        text: "Confirmed Saturday 10:30 AM at Indiranagar. Looking forward to seeing you!",
        time: "08:50 AM",
      },
    ],
  },
];

const PIPELINE_STAGES = [
  "New enquiry",
  "Qualified",
  "Visit / proposal",
  "Closed won",
] as const;

const INITIAL_DEALS: DemoDeal[] = [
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
    title: "3-Clinic Ads Retainer",
    valueInr: 85000,
    owner: "Rhea",
    stageIdx: 2,
  },
  {
    id: "d3",
    contact: "Meera Krishnan",
    title: "Foundation Batch Seat",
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
  { id: "inbox", num: "01", label: "Inbox", icon: Inbox },
  { id: "crm", num: "02", label: "CRM", icon: Users },
  { id: "pipeline", num: "03", label: "Pipeline", icon: Kanban },
  { id: "automation", num: "04", label: "Automation", icon: GitBranch },
  { id: "campaigns", num: "05", label: "Campaigns", icon: Megaphone },
  { id: "ai", num: "06", label: "AI Assist", icon: Bot },
];

const AUTOMATION_NODES = [
  { step: 1, title: "Incoming WhatsApp enquiry", detail: "Customer sends brochure or fee question" },
  { step: 2, title: "Condition evaluation", detail: "Checks keyword match & active 24h customer window" },
  { step: 3, title: "Eligible quick response", detail: "Shares interactive menu buttons or brochure" },
  { step: 4, title: "Lead assignment", detail: "Routes conversation to territory specialist Ananya" },
  { step: 5, title: "Delayed follow-up", detail: "Schedules gentle reminder if no reply in 24 hours" },
  { step: 6, title: "Workflow completed", detail: "Updates contact profile & deal stage activity" },
] as const;

const CAMPAIGN_SEGMENTS = [
  {
    id: "whitefield",
    label: "Whitefield Leads (318)",
    template: "site_visit_confirmation",
    preview:
      "Hi Rohan, Saturday 11:00 AM is held for your Whitefield 3BHK walkthrough. Tap below to confirm or reschedule.",
    stats: { sent: 318, delivered: 304, read: 261 },
  },
  {
    id: "batches",
    label: "Evening Batch Enquiries (490)",
    template: "batch_orientation_update",
    preview:
      "Hi Meera, Evening Foundation Batch orientation opens Monday at 5:30 PM. Reply below to reserve a seat.",
    stats: { sent: 490, delivered: 472, read: 388 },
  },
] as const;

export function ZeroWorkbench() {
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<WorkbenchTabId>("inbox");

  // 01 Inbox state
  const [threads, setThreads] = useState<DemoThread[]>(INITIAL_THREADS);
  const [selectedId, setSelectedId] = useState<string>("rohan");
  const [searchQuery, setSearchQuery] = useState("");
  const [composeMode, setComposeMode] = useState<"reply" | "note">("reply");
  const [composerText, setComposerText] = useState(
    "Saturday 11:00 AM is confirmed—sharing location pin now.",
  );

  // 02 CRM state
  const [crmTagDraft, setCrmTagDraft] = useState("");

  // 03 Pipeline state
  const [deals, setDeals] = useState<DemoDeal[]>(INITIAL_DEALS);

  // 04 Automation state
  const [autoStep, setAutoStep] = useState<number>(4);
  const autoTimersRef = useRef<number[]>([]);

  // 05 Campaigns state
  const [campaignIdx, setCampaignIdx] = useState(0);

  // 06 AI Assist state
  const [aiStatus, setAiStatus] = useState<"ready" | "drafting" | "accepted" | "human">("ready");
  const [aiDraftText, setAiDraftText] = useState(
    "Hi Rohan! Yes, Saturday 11:00 AM is available for the east-facing 3BHK sample flat. Shall I share the brochure?",
  );

  useEffect(() => {
    return () => {
      autoTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const filteredThreads = threads.filter((t) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      t.contactName.toLowerCase().includes(q) ||
      t.tag.toLowerCase().includes(q) ||
      t.vertical.toLowerCase().includes(q)
    );
  });

  const activeThread =
    threads.find((t) => t.id === selectedId) ?? filteredThreads[0] ?? threads[0];

  const handleSelectThread = (id: string) => {
    setSelectedId(id);
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, unread: false } : t)));
  };

  const handleSendSample = () => {
    const trimmed = composerText.trim();
    if (!trimmed) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === activeThread.id
          ? {
              ...t,
              unread: false,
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
    setComposerText("");
  };

  const handleAssignNext = () => {
    const owners = ["Ananya", "Karthik", "Priya", "Unassigned"];
    const next = owners[(owners.indexOf(activeThread.assignee) + 1) % owners.length];
    setThreads((prev) =>
      prev.map((t) => (t.id === activeThread.id ? { ...t, assignee: next } : t)),
    );
  };

  const handleSimulateArrival = () => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === "anjali"
          ? {
              ...t,
              unread: true,
              lastMessage: "Can you confirm if Saturday delivery to Pune is still available?",
              messages: [
                ...t.messages,
                {
                  sender: "customer",
                  text: "Can you confirm if Saturday delivery to Pune is still available?",
                  time: "Now",
                },
              ],
            }
          : t,
      ),
    );
    setSelectedId("anjali");
  };

  const handleAddCrmTag = () => {
    const tag = crmTagDraft.trim();
    if (!tag) return;
    setThreads((prev) =>
      prev.map((t) => (t.id === activeThread.id ? { ...t, tag } : t)),
    );
    setCrmTagDraft("");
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

  const runAutomationSequence = () => {
    autoTimersRef.current.forEach((id) => window.clearTimeout(id));
    autoTimersRef.current = [];
    setAutoStep(1);
    [2, 3, 4, 5, 6].forEach((step, idx) => {
      autoTimersRef.current.push(
        window.setTimeout(() => setAutoStep(step), (idx + 1) * 320),
      );
    });
  };

  const activeCampaign = CAMPAIGN_SEGMENTS[campaignIdx] ?? CAMPAIGN_SEGMENTS[0];

  return (
    <section
      id="workbench"
      className="relative z-20 -mt-2 scroll-mt-20 border-b border-[#E2E6ED] bg-[#F5F6F8] pb-20 sm:pb-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Zero.inc-style floating pill tab bar bridging Hero and Product Workbench */}
        <div className="mb-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div
            role="tablist"
            aria-label="Interactive product demonstration tabs"
            className="flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#E2E6ED] bg-white p-1.5 shadow-[0_10px_28px_-14px_rgba(14,17,22,0.12)]"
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
                      layoutId={reducedMotion ? undefined : "zest-workbench-tab"}
                      transition={SPRING.snappy}
                      className="absolute inset-0 rounded-full border border-[#EAB308] bg-[#FACC15]"
                    />
                  ) : null}
                  <span className="relative z-10 font-mono text-[10px] opacity-75 tabular-nums">
                    {tab.num}
                  </span>
                  <Icon className="relative z-10 size-3.5" aria-hidden="true" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <span className="rounded-full border border-[#E2E6ED] bg-white px-3 py-1 font-mono text-[11px] text-[#64748B]">
            Interactive Preview · Fictional SMB Data
          </span>
        </div>

        {/* Product Window Container */}
        <div className="overflow-hidden rounded-[22px] border border-[#E2E6ED] bg-white shadow-[0_28px_60px_-24px_rgba(14,17,22,0.14)]">
          {/* App Top Utility Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E6ED] bg-[#F5F6F8] px-4 py-2.5 sm:px-6">
            <div className="flex items-center gap-2.5">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-[#CBD5E1]" />
                <span className="size-2.5 rounded-full bg-[#CBD5E1]" />
                <span className="size-2.5 rounded-full bg-[#38BDF8]" />
              </span>
              <span className="font-mono text-[11px] font-medium text-[#4B5563]">
                Zest Workspace Preview · No real messages sent
              </span>
            </div>

            <Link
              href="/demo"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0369A1] hover:underline"
            >
              <span>Open dedicated demo page</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="min-h-[450px] p-4 sm:p-6">
            <AnimatePresence mode="wait">
              {activeTab === "inbox" ? (
                <motion.div
                  key="wb-inbox"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EASING.emphasizedOut }}
                  className="grid gap-4 lg:grid-cols-[0.88fr_1.35fr_0.82fr]"
                >
                  {/* Column 1: Conversation List */}
                  <div className="rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-3">
                    <div className="flex items-center justify-between gap-2 pb-2">
                      <span className="text-xs font-bold text-[#0E1116]">Shared Inbox</span>
                      <button
                        type="button"
                        onClick={handleSimulateArrival}
                        className="inline-flex items-center gap-1 rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-2.5 py-0.5 text-[10px] font-semibold text-[#0369A1] hover:bg-[#BAE6FD]"
                      >
                        <Plus className="size-3" aria-hidden="true" />
                        Simulate enquiry
                      </button>
                    </div>

                    <div className="relative">
                      <Search
                        className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-[#64748B]"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search leads or tags..."
                        aria-label="Search demo inbox"
                        className="h-8 w-full rounded-lg border border-[#E2E6ED] bg-white pr-7 pl-8 text-xs text-[#0E1116] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none"
                      />
                      {searchQuery ? (
                        <button
                          type="button"
                          onClick={() => setSearchQuery("")}
                          aria-label="Clear search"
                          className="absolute top-1/2 right-2 -translate-y-1/2 text-[#64748B]"
                        >
                          <X className="size-3.5" />
                        </button>
                      ) : null}
                    </div>

                    <div className="mt-2.5 space-y-1.5">
                      {filteredThreads.map((t) => {
                        const selected = t.id === activeThread.id;
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => handleSelectThread(t.id)}
                            className={cn(
                              "w-full rounded-xl border p-2.5 text-left transition-colors",
                              selected
                                ? "border-[#38BDF8] bg-[#E0F2FE]/65"
                                : "border-[#E2E6ED] bg-white hover:bg-[#EBEEF2]/40",
                            )}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="flex items-center gap-1.5 text-xs font-bold text-[#0E1116]">
                                {t.unread ? (
                                  <span className="size-2 rounded-full bg-[#FACC15] ring-1 ring-[#0E1116]/30" />
                                ) : null}
                                {t.contactName}
                              </span>
                              <span className="font-mono text-[10px] text-[#64748B]">
                                {t.assignee}
                              </span>
                            </div>
                            <p className="mt-1 truncate text-[11px] text-[#4B5563]">
                              {t.lastMessage}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Column 2: Chat Thread & Composer */}
                  <div className="flex flex-col justify-between rounded-2xl border border-[#E2E6ED] bg-white p-4">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E6ED] pb-3">
                        <div>
                          <p className="text-sm font-bold text-[#0E1116]">
                            {activeThread.contactName}
                          </p>
                          <p className="font-mono text-[11px] text-[#64748B]">
                            {activeThread.maskedPhone}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handleAssignNext}
                            className="inline-flex items-center gap-1 rounded-full border border-[#E2E6ED] bg-[#F5F6F8] px-2.5 py-1 text-[11px] font-semibold text-[#0E1116] hover:border-[#38BDF8]"
                          >
                            <UserCheck className="size-3 text-[#0369A1]" aria-hidden="true" />
                            Owner: {activeThread.assignee}
                          </button>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FE] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0369A1]">
                            <Clock className="size-3" aria-hidden="true" />
                            {activeThread.windowHoursLeft}h open
                          </span>
                        </div>
                      </div>

                      <div className="mt-3 max-h-[225px] space-y-2 overflow-y-auto pr-1">
                        {activeThread.messages.map((m, i) => (
                          <div
                            key={`${m.time}-${i}`}
                            className={cn(
                              "max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed",
                              m.sender === "customer"
                                ? "border border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116]"
                                : m.sender === "note"
                                  ? "ml-auto border border-[#FDE047] bg-[#FEF9C3] text-[#0E1116]"
                                  : "ml-auto border border-[#BAE6FD] bg-[#E0F2FE] text-[#0E1116]",
                            )}
                          >
                            {m.sender === "note" ? (
                              <span className="mb-1 flex items-center gap-1 font-mono text-[10px] font-bold uppercase">
                                <Lock className="size-3" aria-hidden="true" /> Team Note (Private)
                              </span>
                            ) : null}
                            <p>{m.text}</p>
                            <div className="mt-1 flex items-center justify-end gap-1 font-mono text-[10px] text-[#64748B]">
                              <span>{m.time}</span>
                              {m.sender === "agent" ? (
                                <CheckCheck className="size-3.5 text-[#0369A1]" aria-hidden="true" />
                              ) : null}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-3 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-2.5">
                      <div className="mb-2 flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setComposeMode("reply")}
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                            composeMode === "reply"
                              ? "bg-[#E0F2FE] text-[#0369A1] ring-1 ring-[#38BDF8]"
                              : "bg-white text-[#4B5563]",
                          )}
                        >
                          Reply
                        </button>
                        <button
                          type="button"
                          onClick={() => setComposeMode("note")}
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[11px] font-semibold",
                            composeMode === "note"
                              ? "bg-[#FEF9C3] text-[#0E1116] ring-1 ring-[#FDE047]"
                              : "bg-white text-[#4B5563]",
                          )}
                        >
                          Internal Note
                        </button>
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={composerText}
                          onChange={(e) => setComposerText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") {
                              e.preventDefault();
                              handleSendSample();
                            }
                          }}
                          aria-label="Reply or internal note input"
                          placeholder={
                            composeMode === "note"
                              ? "Write a private team note..."
                              : "Type example reply..."
                          }
                          className="h-9 flex-1 rounded-lg border border-[#E2E6ED] bg-white px-3 text-xs text-[#0E1116] focus:border-[#38BDF8] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleSendSample}
                          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg bg-[#FACC15] px-3.5 text-xs font-bold text-[#0E1116] ring-1 ring-[#EAB308] hover:bg-[#EAB308]"
                        >
                          <Send className="size-3.5" aria-hidden="true" />
                          <span>{composeMode === "note" ? "Add note" : "Send"}</span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Column 3: Contact Info Panel */}
                  <div className="rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-3.5 text-xs">
                    <p className="font-mono text-[10px] font-semibold text-[#64748B] uppercase">
                      Customer Context
                    </p>
                    <p className="mt-2 font-bold text-[#0E1116]">{activeThread.contactName}</p>
                    <span className="mt-1 inline-block rounded-full bg-[#FEF9C3] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0E1116] ring-1 ring-[#FDE047]">
                      {activeThread.tag}
                    </span>
                    <div className="mt-3 space-y-2 border-t border-[#E2E6ED] pt-3">
                      {activeThread.customFields.map((cf) => (
                        <div key={cf.label} className="rounded-lg border border-[#E2E6ED] bg-white p-2">
                          <p className="text-[10px] text-[#64748B]">{cf.label}</p>
                          <p className="font-semibold text-[#0E1116]">{cf.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : activeTab === "crm" ? (
                <motion.div
                  key="wb-crm"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EASING.emphasizedOut }}
                  className="grid gap-5 lg:grid-cols-[0.95fr_1.35fr]"
                >
                  <div className="space-y-2 rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-3.5">
                    <p className="font-mono text-[10px] font-semibold text-[#64748B] uppercase">
                      Customer Directory
                    </p>
                    {threads.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => handleSelectThread(t.id)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-xl border p-3 text-left text-xs transition-colors",
                          t.id === activeThread.id
                            ? "border-[#38BDF8] bg-[#E0F2FE]/70"
                            : "border-[#E2E6ED] bg-white hover:bg-[#EBEEF2]/40",
                        )}
                      >
                        <div>
                          <p className="font-bold text-[#0E1116]">{t.contactName}</p>
                          <p className="font-mono text-[11px] text-[#64748B]">{t.maskedPhone}</p>
                        </div>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold text-[#0369A1] ring-1 ring-[#BAE6FD]">
                          {t.tag}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-[#E2E6ED] bg-white p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E6ED] pb-4">
                      <div>
                        <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0369A1]">
                          {activeThread.vertical}
                        </span>
                        <h3 className="mt-1.5 text-lg font-bold text-[#0E1116]">
                          {activeThread.contactName}
                        </h3>
                        <p className="font-mono text-xs text-[#64748B]">{activeThread.maskedPhone}</p>
                      </div>
                      <div className="text-right text-xs">
                        <p className="text-[#64748B]">Assigned owner</p>
                        <p className="font-bold text-[#0E1116]">{activeThread.assignee}</p>
                      </div>
                    </div>

                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                      {activeThread.customFields.map((f) => (
                        <div key={f.label} className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-3">
                          <p className="font-mono text-[10px] text-[#64748B] uppercase">{f.label}</p>
                          <p className="mt-1 text-xs font-bold text-[#0E1116]">{f.value}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E2E6ED] pt-4">
                      <input
                        type="text"
                        value={crmTagDraft}
                        onChange={(e) => setCrmTagDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddCrmTag();
                          }
                        }}
                        placeholder="Update customer tag (e.g. Hot Buyer)..."
                        aria-label="Update sample customer tag"
                        className="h-9 flex-1 rounded-lg border border-[#E2E6ED] bg-[#F5F6F8] px-3 text-xs text-[#0E1116] focus:border-[#38BDF8] focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddCrmTag}
                        className="h-9 rounded-lg bg-[#FACC15] px-4 text-xs font-bold text-[#0E1116] ring-1 ring-[#EAB308] hover:bg-[#EAB308]"
                      >
                        Update record
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : activeTab === "pipeline" ? (
                <motion.div
                  key="wb-pipeline"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EASING.emphasizedOut }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-[#4B5563]">
                      Use <strong className="text-[#0E1116]">← / →</strong> buttons to move any enquiry across Kanban sales stages.
                    </span>
                    <span className="rounded-full bg-[#E0F2FE] px-3 py-1 font-mono font-bold text-[#0369A1] tabular-nums">
                      Total Tracked: ₹{deals.reduce((s, d) => s + d.valueInr, 0).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="grid gap-3 md:grid-cols-4">
                    {PIPELINE_STAGES.map((stageName, sIdx) => {
                      const stageDeals = deals.filter((d) => d.stageIdx === sIdx);
                      const sum = stageDeals.reduce((acc, d) => acc + d.valueInr, 0);
                      return (
                        <div
                          key={stageName}
                          className={cn(
                            "rounded-2xl border p-3",
                            sIdx === PIPELINE_STAGES.length - 1
                              ? "border-[#FDE047] bg-[#FEF9C3]/55"
                              : "border-[#E2E6ED] bg-[#F5F6F8]",
                          )}
                        >
                          <div className="flex items-center justify-between pb-2.5 text-xs">
                            <span className="font-bold text-[#0E1116]">{stageName}</span>
                            <span className="font-mono text-[11px] font-bold text-[#0369A1] tabular-nums">
                              ₹{sum.toLocaleString("en-IN")}
                            </span>
                          </div>
                          <div className="space-y-2">
                            {stageDeals.length === 0 ? (
                              <div className="rounded-xl border border-dashed border-[#E2E6ED] bg-white/70 p-3 text-center text-[11px] text-[#64748B]">
                                Move opportunity here
                              </div>
                            ) : (
                              stageDeals.map((d) => (
                                <div key={d.id} className="rounded-xl border border-[#E2E6ED] bg-white p-3">
                                  <p className="text-xs font-bold text-[#0E1116]">{d.title}</p>
                                  <p className="mt-0.5 text-[11px] text-[#4B5563]">
                                    {d.contact} · {d.owner}
                                  </p>
                                  <div className="mt-2.5 flex items-center justify-between">
                                    <span className="font-mono text-xs font-bold text-[#0E1116] tabular-nums">
                                      ₹{d.valueInr.toLocaleString("en-IN")}
                                    </span>
                                    <div className="flex gap-1">
                                      <button
                                        type="button"
                                        disabled={d.stageIdx === 0}
                                        onClick={() => moveDeal(d.id, -1)}
                                        aria-label={`Move ${d.title} back`}
                                        className="inline-flex size-6 items-center justify-center rounded border border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116] disabled:opacity-35 hover:bg-[#E0F2FE]"
                                      >
                                        <ArrowLeft className="size-3" />
                                      </button>
                                      <button
                                        type="button"
                                        disabled={d.stageIdx === PIPELINE_STAGES.length - 1}
                                        onClick={() => moveDeal(d.id, 1)}
                                        aria-label={`Move ${d.title} forward`}
                                        className="inline-flex size-6 items-center justify-center rounded border border-[#EAB308] bg-[#FACC15] text-[#0E1116] disabled:opacity-35 hover:bg-[#EAB308]"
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
                </motion.div>
              ) : activeTab === "automation" ? (
                <motion.div
                  key="wb-automation"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EASING.emphasizedOut }}
                  className="space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs text-[#4B5563]">
                      Watch how Zest qualifies incoming enquiries, routes owners, and schedules follow-ups safely.
                    </p>
                    <button
                      type="button"
                      onClick={runAutomationSequence}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] px-4 py-1.5 text-xs font-bold text-[#0E1116] ring-1 ring-[#EAB308] hover:bg-[#EAB308]"
                    >
                      <span>Simulate automation run</span>
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {AUTOMATION_NODES.map((node) => {
                      const active = autoStep === node.step;
                      const done = autoStep > node.step;
                      return (
                        <div
                          key={node.step}
                          className={cn(
                            "rounded-2xl border p-4 transition-colors",
                            active
                              ? "border-[#EAB308] bg-[#FEF9C3]"
                              : done
                                ? "border-[#BAE6FD] bg-[#E0F2FE]/60"
                                : "border-[#E2E6ED] bg-[#F5F6F8]",
                          )}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[11px] font-bold text-[#0369A1]">
                              STEP 0{node.step}
                            </span>
                            <span
                              className={cn(
                                "size-2.5 rounded-full",
                                active
                                  ? "bg-[#0E1116]"
                                  : done
                                    ? "bg-[#38BDF8]"
                                    : "bg-[#CBD5E1]",
                              )}
                            />
                          </div>
                          <p className="mt-2 text-sm font-bold text-[#0E1116]">{node.title}</p>
                          <p className="mt-1 text-xs text-[#4B5563]">{node.detail}</p>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              ) : activeTab === "campaigns" ? (
                <motion.div
                  key="wb-campaigns"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EASING.emphasizedOut }}
                  className="grid gap-5 lg:grid-cols-2"
                >
                  <div className="rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-5">
                    <span className="font-mono text-[11px] font-bold text-[#0369A1] uppercase">
                      Approved Template Broadcast (Sample Preview)
                    </span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {CAMPAIGN_SEGMENTS.map((seg, i) => (
                        <button
                          key={seg.id}
                          type="button"
                          onClick={() => setCampaignIdx(i)}
                          className={cn(
                            "rounded-full px-3.5 py-1.5 text-xs font-semibold",
                            i === campaignIdx
                              ? "bg-[#FACC15] text-[#0E1116] ring-1 ring-[#EAB308]"
                              : "border border-[#E2E6ED] bg-white text-[#4B5563]",
                          )}
                        >
                          {seg.label}
                        </button>
                      ))}
                    </div>

                    <div className="mt-4 rounded-2xl border border-[#E2E6ED] bg-white p-4">
                      <p className="font-mono text-[11px] text-[#64748B]">
                        Template: {activeCampaign.template}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-[#0E1116]">
                        {activeCampaign.preview}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-2xl border border-[#E2E6ED] bg-white p-5">
                    <div>
                      <p className="font-mono text-[11px] font-bold text-[#0369A1] uppercase">
                        Example Delivery Report
                      </p>
                      <p className="mt-1 text-xs text-[#4B5563]">
                        Synthetic numbers only — no live messages are transmitted from this preview.
                      </p>
                      <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                        {[
                          { label: "Sent", val: activeCampaign.stats.sent },
                          { label: "Delivered", val: activeCampaign.stats.delivered },
                          { label: "Read", val: activeCampaign.stats.read },
                        ].map((stat) => (
                          <div key={stat.label} className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-3">
                            <p className="text-[11px] text-[#64748B]">{stat.label}</p>
                            <p className="mt-1 font-mono text-lg font-bold text-[#0E1116] tabular-nums">
                              {stat.val}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="wb-ai"
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: EASING.emphasizedOut }}
                  className="grid gap-5 lg:grid-cols-2"
                >
                  <div className="flex flex-col justify-between rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#0369A1] uppercase">
                        <Sparkles className="size-3.5" aria-hidden="true" />
                        Optional AI Reply Drafts
                      </span>
                      <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                        Connect your own optional AI provider key in Settings to draft answers from
                        your company FAQs. Agents review or edit before anything goes to a customer.
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setAiStatus("drafting");
                          window.setTimeout(() => {
                            setAiDraftText(
                              "Saturday 11:00 AM is available for your site visit. Brochure & location pin attached below.",
                            );
                            setAiStatus("ready");
                          }, 450);
                        }}
                        className="rounded-full border border-[#E2E6ED] bg-white px-4 py-1.5 text-xs font-semibold text-[#0E1116] hover:bg-[#E0F2FE]"
                      >
                        Draft example reply
                      </button>
                      <button
                        type="button"
                        onClick={() => setAiStatus("human")}
                        className="rounded-full bg-[#FACC15] px-4 py-1.5 text-xs font-bold text-[#0E1116] ring-1 ring-[#EAB308]"
                      >
                        Human takeover
                      </button>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#BAE6FD] bg-[#E0F2FE]/55 p-5">
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#0369A1]">
                      <span className="font-bold">
                        {aiStatus === "drafting"
                          ? "Generating local preview..."
                          : aiStatus === "human"
                            ? "Agent replying manually"
                            : aiStatus === "accepted"
                              ? "Inserted into composer"
                              : "Suggested Draft Ready"}
                      </span>
                      <span>Synthetic Demo</span>
                    </div>
                    <p className="mt-3 rounded-xl border border-[#E2E6ED] bg-white p-4 text-xs leading-relaxed text-[#0E1116]">
                      {aiStatus === "human"
                        ? "AI assistance paused. Team member has direct control of the reply composer."
                        : aiDraftText}
                    </p>
                    {aiStatus !== "human" ? (
                      <button
                        type="button"
                        onClick={() => setAiStatus("accepted")}
                        className="mt-3 rounded-full bg-[#0E1116] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#1E2430]"
                      >
                        Accept draft into composer
                      </button>
                    ) : null}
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
