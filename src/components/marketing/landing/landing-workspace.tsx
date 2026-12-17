"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  Inbox,
  Kanban,
  Lock,
  Megaphone,
  Pause,
  Play,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
  Users,
} from "lucide-react";

import { NumberTicker } from "@/components/ui/number-ticker";
import { EASING, SPRING, VIEWPORT_REVEAL, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type WorkspaceTab = "inbox" | "customers" | "pipeline" | "automation" | "campaigns" | "ai";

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

interface WorkspaceTabMeta {
  id: WorkspaceTab;
  stepNumber: string;
  shortLabel: string;
  title: string;
  blurb: string;
  durationMs: number;
  icon: typeof Inbox;
}

const WORKSPACE_TABS: readonly WorkspaceTabMeta[] = [
  {
    id: "inbox",
    stepNumber: "01",
    shortLabel: "Inbox",
    title: "Shared inbox",
    blurb: "Manage all customer messages",
    durationMs: 5000,
    icon: Inbox,
  },
  {
    id: "customers",
    stepNumber: "02",
    shortLabel: "Customers",
    title: "Customer profiles",
    blurb: "Keep customer information organized",
    durationMs: 5000,
    icon: Users,
  },
  {
    id: "pipeline",
    stepNumber: "03",
    shortLabel: "Sales",
    title: "Sales pipeline",
    blurb: "See where every deal stands",
    durationMs: 5000,
    icon: Kanban,
  },
  {
    id: "automation",
    stepNumber: "04",
    shortLabel: "Automation",
    title: "Automation",
    blurb: "Make routine work easier",
    durationMs: 7000,
    icon: GitBranch,
  },
  {
    id: "campaigns",
    stepNumber: "05",
    shortLabel: "Campaigns",
    title: "Campaigns",
    blurb: "Keep customers informed",
    durationMs: 5000,
    icon: Megaphone,
  },
  {
    id: "ai",
    stepNumber: "06",
    shortLabel: "AI",
    title: "AI assistance",
    blurb: "Get help writing replies",
    durationMs: 5000,
    icon: Sparkles,
  },
] as const;

const INITIAL_THREADS: DemoThread[] = [
  {
    id: "rohan",
    name: "Rohan Kulkarni",
    company: "Crestline Homes (Example data)",
    unread: true,
    assignee: "Needs an owner",
    windowText: "23h left in 24h reply window",
    messages: [
      {
        id: "m1",
        sender: "customer",
        text: "Hi, is Saturday 11 AM open for a walkthrough at Block B?",
        time: "10:14 AM",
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
        text: "Yes Meera! Our evening batch starts Monday at 6 PM.",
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
    stage: "New enquiry",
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

interface PlaybackState {
  tabIdx: number;
  subStep: 0 | 1 | 2 | 3;
  playing: boolean;
  interacted: boolean;
  cycleKey: number;
}

type PlaybackAction =
  | { type: "NEXT_SUBSTEP" }
  | { type: "SELECT_TAB"; index: number; keepPlaying?: boolean; finalStep?: boolean }
  | { type: "STEP_TAB"; delta: -1 | 1; finalStep?: boolean }
  | { type: "TOGGLE_PLAY" }
  | { type: "USER_INTERACT" }
  | { type: "REPLAY" };

function playbackReducer(state: PlaybackState, action: PlaybackAction): PlaybackState {
  switch (action.type) {
    case "NEXT_SUBSTEP": {
      if (state.subStep < 3) {
        return { ...state, subStep: (state.subStep + 1) as 0 | 1 | 2 | 3 };
      }
      return {
        ...state,
        tabIdx: (state.tabIdx + 1) % WORKSPACE_TABS.length,
        subStep: 0,
      };
    }
    case "SELECT_TAB": {
      const clamped = Math.max(0, Math.min(WORKSPACE_TABS.length - 1, action.index));
      return {
        ...state,
        tabIdx: clamped,
        subStep: action.finalStep ? 3 : 0,
        playing: action.keepPlaying ?? state.playing,
        interacted: false,
        cycleKey: state.cycleKey + 1,
      };
    }
    case "STEP_TAB": {
      const next = (state.tabIdx + action.delta + WORKSPACE_TABS.length) % WORKSPACE_TABS.length;
      return {
        ...state,
        tabIdx: next,
        subStep: action.finalStep ? 3 : 0,
        interacted: false,
        cycleKey: state.cycleKey + 1,
      };
    }
    case "TOGGLE_PLAY":
      return {
        ...state,
        playing: !state.playing,
        interacted: false,
      };
    case "USER_INTERACT":
      return {
        ...state,
        playing: false,
        interacted: true,
      };
    case "REPLAY":
      return {
        tabIdx: 0,
        subStep: 0,
        playing: true,
        interacted: false,
        cycleKey: state.cycleKey + 1,
      };
  }
}

export function LandingWorkspace() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);

  const [playback, dispatch] = useReducer(playbackReducer, {
    tabIdx: 0,
    subStep: reducedMotion ? 3 : 0,
    playing: !reducedMotion,
    interacted: false,
    cycleKey: 0,
  });

  const activeMeta = WORKSPACE_TABS[playback.tabIdx];
  const activeTab = activeMeta.id;

  // Interactive editable state (stays isolated in browser memory; pauses autoplay when edited)
  const [threads, setThreads] = useState<DemoThread[]>(INITIAL_THREADS);
  const [selectedThreadId, setSelectedThreadId] = useState("rohan");
  const [composerMode, setComposerMode] = useState<"agent" | "note">("agent");
  const [composerText, setComposerText] = useState("");
  const [customerTags, setCustomerTags] = useState<string[]>([
    "Site Visit",
    "Bengaluru",
  ]);
  const [customTimelineNote, setCustomTimelineNote] = useState<string | null>(null);
  const [manualDeals, setManualDeals] = useState<DemoDeal[] | null>(null);
  const [autoScenario, setAutoScenario] = useState<"open" | "closed">("open");
  const [sampleLead, setSampleLead] = useState<"Rohan" | "Meera">("Rohan");
  const [campaignChecked, setCampaignChecked] = useState<boolean | null>(null);
  const [manualAiDraft, setManualAiDraft] = useState<string | null>(null);
  const [aiApproved, setAiApproved] = useState<boolean | null>(null);
  const [aiStreamState, setAiStreamState] = useState<{ cycleKey: number; chars: number }>({
    cycleKey: -1,
    chars: 0,
  });

  // Observe section visibility cleanly
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const raf = window.requestAnimationFrame(() => setIsVisible(true));
      return () => window.cancelAnimationFrame(raf);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setIsVisible(entries[0].isIntersecting);
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause automatically when browser tab is hidden
  useEffect(() => {
    if (typeof document === "undefined") return;
    const onVis = () => setIsPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const canRunAutoplay =
    !reducedMotion &&
    playback.playing &&
    !playback.interacted &&
    isVisible &&
    isPageVisible;

  // Single coordinated stage timer advancing subStep 0 -> 1 -> 2 -> 3 -> next tab
  useEffect(() => {
    if (!canRunAutoplay) return;
    const stepDuration = Math.round(activeMeta.durationMs / 4);
    const id = window.setTimeout(() => {
      dispatch({ type: "NEXT_SUBSTEP" });
    }, stepDuration);
    return () => window.clearTimeout(id);
  }, [canRunAutoplay, playback.tabIdx, playback.subStep, playback.cycleKey, activeMeta.durationMs]);

  // Smooth local typewriter stream inside AI tab (zero real API requests)
  useEffect(() => {
    if (activeTab !== "ai" || manualAiDraft !== null || reducedMotion || playback.subStep !== 1) {
      return;
    }
    let idx = 8;
    const key = playback.cycleKey;
    const interval = window.setInterval(() => {
      idx += 8;
      if (idx >= SUGGESTED_AI_REPLY.length) {
        setAiStreamState({ cycleKey: key, chars: SUGGESTED_AI_REPLY.length });
        window.clearInterval(interval);
      } else {
        setAiStreamState({ cycleKey: key, chars: idx });
      }
    }, 28);
    return () => window.clearInterval(interval);
  }, [activeTab, playback.subStep, playback.cycleKey, reducedMotion, manualAiDraft]);

  // Derived stage states driven seamlessly by subStep when autoplay runs
  const s = playback.subStep;

  // Stage 1 derived messages/assignment for Rohan
  const selectedThreadBase = threads.find((t) => t.id === selectedThreadId) ?? threads[0];
  const derivedThread: DemoThread =
    selectedThreadBase.id !== "rohan" || selectedThreadBase.messages.length > 1
      ? selectedThreadBase
      : {
          ...selectedThreadBase,
          unread: s === 0,
          assignee: s >= 2 ? "Ananya Sharma" : "Needs an owner",
          messages: [
            ...selectedThreadBase.messages,
            ...(s >= 2
              ? [
                  {
                    id: "auto-note",
                    sender: "note" as const,
                    text: "Private team note: East Gate visitor parking approved for Saturday.",
                    time: "10:15 AM",
                  },
                ]
              : []),
            ...(s >= 3
              ? [
                  {
                    id: "auto-reply",
                    sender: "agent" as const,
                    text: "Hi Rohan! Yes, Saturday 11 AM is open. Assigned Ananya to meet you at Block B.",
                    time: "10:16 AM",
                  },
                ]
              : []),
          ],
        };

  // Stage 2 derived tags & activity history
  const visibleTags = playback.interacted
    ? customerTags
    : s >= 1
      ? ["Site Visit", "Bengaluru", "Saturday 11 AM"]
      : ["Site Visit"];
  const visibleTimeline = [
    ...(customTimelineNote ? [customTimelineNote] : []),
    ...(s >= 3 ? ["Next action · Share East Gate pass on Saturday morning"] : []),
    ...(s >= 2 ? ["10:15 AM · Conversation assigned to Ananya Sharma"] : []),
    "10:14 AM · Incoming message received from Rohan Kulkarni",
  ];

  // Stage 3 derived pipeline board
  const activeDeals: DemoDeal[] =
    manualDeals ??
    INITIAL_DEALS.map((deal) => {
      if (deal.id !== "d2") return deal;
      if (s === 0) return { ...deal, stage: "New enquiry" };
      if (s === 1) return { ...deal, stage: "Qualified" };
      return { ...deal, stage: "Visit scheduled" };
    });

  // Stage 5 derived campaign state
  const isCampaignVerified = campaignChecked ?? s >= 2;
  const isCampaignSentSummary = campaignChecked ?? s >= 3;

  // Stage 6 derived AI draft
  const aiChars =
    reducedMotion || s >= 2
      ? SUGGESTED_AI_REPLY.length
      : s === 0
        ? 0
        : aiStreamState.cycleKey === playback.cycleKey
          ? aiStreamState.chars
          : 0;
  const displayedAiDraft =
    manualAiDraft !== null ? manualAiDraft : SUGGESTED_AI_REPLY.slice(0, aiChars);
  const isAiApproved = aiApproved ?? s >= 3;

  const handleSelectThread = (id: string) => {
    dispatch({ type: "USER_INTERACT" });
    setSelectedThreadId(id);
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, unread: false } : t)));
  };

  const handleSendSampleMessage = () => {
    const clean = composerText.trim();
    if (!clean) return;
    dispatch({ type: "USER_INTERACT" });
    setThreads((prev) =>
      prev.map((t) =>
        t.id === selectedThreadBase.id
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

  const moveDeal = (dealId: string, dir: -1 | 1) => {
    dispatch({ type: "USER_INTERACT" });
    setManualDeals((prev) => {
      const source = prev ?? activeDeals;
      return source.map((d) => {
        if (d.id !== dealId) return d;
        const idx = PIPELINE_STAGES.indexOf(d.stage);
        const nextIdx = Math.max(0, Math.min(PIPELINE_STAGES.length - 1, idx + dir));
        return { ...d, stage: PIPELINE_STAGES[nextIdx] };
      });
    });
  };

  const resetAll = () => {
    setThreads(INITIAL_THREADS);
    setSelectedThreadId("rohan");
    setComposerText("");
    setCustomerTags(["Site Visit", "Bengaluru"]);
    setCustomTimelineNote(null);
    setManualDeals(null);
    setAutoScenario("open");
    setCampaignChecked(null);
    setManualAiDraft(null);
    setAiApproved(null);
    dispatch({ type: "REPLAY" });
  };

  const progressFraction = (playback.subStep + 1) / 4;

  return (
    <section
      ref={sectionRef}
      id="workbench"
      data-testid="workspace-section"
      data-tab={activeTab}
      data-substep={playback.subStep}
      data-playing={canRunAutoplay ? "true" : "false"}
      aria-label="Daily workspace interactive demonstration"
      className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2E6ED] pb-6 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
            Interactive demo — example data
          </p>
          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REVEAL}
            transition={{ duration: 0.48, ease: EASING.emphasizedOut }}
            className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1116] sm:text-4xl"
          >
            See what your day looks like with Zest.
          </motion.h2>
          <p className="mt-2 max-w-2xl text-sm text-[#4B5563]">
            From the first customer message to the next follow-up, see how everything works together.
          </p>
        </div>

        {/* Coordinated Playback Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-lg border border-[#E2E6ED] bg-white p-1">
            <button
              type="button"
              data-testid="workspace-prev-btn"
              onClick={() => dispatch({ type: "STEP_TAB", delta: -1, finalStep: reducedMotion })}
              aria-label="Previous workspace stage"
              className="inline-flex size-7 items-center justify-center rounded-md text-[#4B5563] transition-colors hover:bg-[#F5F6F8] hover:text-[#0E1116]"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              data-testid="workspace-pause-btn"
              onClick={() => dispatch({ type: "TOGGLE_PLAY" })}
              aria-label={!reducedMotion && playback.playing && !playback.interacted ? "Pause walkthrough" : "Resume walkthrough"}
              className="inline-flex h-7 items-center gap-1.5 rounded-md px-2.5 text-xs font-semibold text-[#0E1116] transition-colors hover:bg-[#F5F6F8]"
            >
              {!reducedMotion && playback.playing && !playback.interacted ? (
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
              data-testid="workspace-next-btn"
              onClick={() => dispatch({ type: "STEP_TAB", delta: 1, finalStep: reducedMotion })}
              aria-label="Next workspace stage"
              className="inline-flex size-7 items-center justify-center rounded-md text-[#4B5563] transition-colors hover:bg-[#F5F6F8] hover:text-[#0E1116]"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            data-testid="workspace-replay-btn"
            onClick={resetAll}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E6ED] bg-white px-3 text-xs font-semibold text-[#0E1116] transition-colors hover:border-[#BAE6FD] hover:text-[#0369A1]"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      {/* 6-Stage Switcher with active progress bar */}
      <div
        role="tablist"
        aria-label="Workspace modules"
        className="mt-6 grid grid-cols-2 gap-2 border-b border-[#E2E6ED] pb-4 sm:grid-cols-3 lg:grid-cols-6"
      >
        {WORKSPACE_TABS.map((tab, idx) => {
          const Icon = tab.icon;
          const active = idx === playback.tabIdx;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              data-testid={`workspace-tab-${tab.id}`}
              aria-selected={active}
              onClick={() => dispatch({ type: "SELECT_TAB", index: idx, finalStep: reducedMotion })}
              className={cn(
                "relative flex flex-col items-start rounded-xl border px-3.5 py-2.5 text-left transition-colors",
                active
                  ? "border-[#BAE6FD] bg-white text-[#0E1116] shadow-xs"
                  : "border-[#E2E6ED] bg-white/75 text-[#4B5563] hover:bg-white hover:text-[#0E1116]",
              )}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0E1116]">
                  <Icon
                    className={cn("size-3.5", active ? "text-[#0369A1]" : "text-[#64748B]")}
                    aria-hidden="true"
                  />
                  <span>{tab.shortLabel}</span>
                </span>
                <span className="font-mono text-[10px] font-semibold text-[#64748B]">
                  {tab.stepNumber}
                </span>
              </div>
              <span className="mt-1 line-clamp-1 text-[11px] text-[#4B5563]">{tab.blurb}</span>

              {active ? (
                <span
                  aria-hidden="true"
                  className="mt-2 block h-1 w-full overflow-hidden rounded-full bg-[#E2E6ED]"
                >
                  <motion.span
                    className="block h-full origin-left rounded-full bg-[#FACC15]"
                    animate={{ scaleX: progressFraction }}
                    transition={{ duration: 0.28, ease: EASING.emphasizedOut }}
                  />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {/* Interactive Workspace Window — calm solid white canvas */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-[#E2E6ED] bg-white shadow-[0_20px_50px_-24px_rgba(14,17,22,0.1)]">
        {/* Stage Status Sub-bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E6ED] bg-[#F5F6F8] px-5 py-2.5 text-xs">
          <div className="flex items-center gap-2">
            <span className="inline-flex rounded bg-[#FEF9C3] px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#0E1116] ring-1 ring-[#FDE047]">
              {activeMeta.stepNumber} / 06
            </span>
            <span className="font-semibold text-[#0E1116]">{activeMeta.title}</span>
            <span className="hidden text-[#4B5563] sm:inline">· {activeMeta.blurb}</span>
          </div>
          <span className="text-[11px] font-medium text-[#4B5563]">
            Interactive demo — example data
          </span>
        </div>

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
                    Watch messages arrive, assign an owner, and keep private team notes.
                  </p>
                </div>
                {threads.map((thread) => {
                  const isSelected = selectedThreadBase.id === thread.id;
                  const threadShown = isSelected ? derivedThread : thread;
                  return (
                    <button
                      key={thread.id}
                      type="button"
                      onClick={() => handleSelectThread(thread.id)}
                      className={cn(
                        "w-full p-4 text-left transition-colors",
                        isSelected
                          ? "bg-white ring-1 ring-inset ring-[#BAE6FD]"
                          : "hover:bg-white/70",
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#0E1116]">
                          {threadShown.name}
                        </span>
                        {threadShown.unread ? (
                          <span className="rounded bg-[#FACC15] px-1.5 py-0.5 text-[10px] font-bold text-[#0E1116]">
                            New
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 truncate text-xs text-[#4B5563]">
                        {threadShown.messages[threadShown.messages.length - 1]?.text}
                      </p>
                      <span className="mt-1.5 block text-[11px] font-medium text-[#0369A1]">
                        Owner: {threadShown.assignee}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex min-h-[380px] min-w-0 flex-col justify-between bg-white p-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E6ED] pb-3">
                    <div>
                      <p className="text-sm font-semibold text-[#0E1116]">{derivedThread.name}</p>
                      <p className="text-xs text-[#4B5563]">{derivedThread.company}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <select
                        aria-label="Assign teammate"
                        value={derivedThread.assignee}
                        onChange={(e) => {
                          dispatch({ type: "USER_INTERACT" });
                          const next = e.target.value;
                          setThreads((prev) =>
                            prev.map((t) =>
                              t.id === selectedThreadBase.id ? { ...t, assignee: next } : t,
                            ),
                          );
                        }}
                        className="h-8 rounded-md border border-[#E2E6ED] bg-[#F5F6F8] px-2.5 text-xs font-medium text-[#0E1116]"
                      >
                        <option value="Needs an owner">Needs an owner</option>
                        <option value="Ananya Sharma">Ananya Sharma</option>
                        <option value="Vikram Rao">Vikram Rao</option>
                        <option value="Priya Nair">Priya Nair</option>
                      </select>
                      <span
                        className={cn(
                          "rounded-md px-2.5 py-1 text-[11px] font-semibold",
                          s >= 3
                            ? "bg-[#DCFCE7] text-[#15803D]"
                            : "bg-[#E0F2FE] text-[#0369A1]",
                        )}
                      >
                        {s >= 3 ? "Team replied ✓" : derivedThread.windowText}
                      </span>
                    </div>
                  </div>

                  <div
                    className="mt-4 max-h-[210px] space-y-2.5 overflow-y-auto pr-1"
                    data-lenis-prevent
                  >
                    <AnimatePresence initial={false}>
                      {derivedThread.messages.map((msg) => (
                        <motion.div
                          key={msg.id}
                          initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22 }}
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
                              <Lock className="size-3" aria-hidden="true" />
                              Private team note
                            </span>
                          ) : null}
                          <p>{msg.text}</p>
                          <span className="mt-1 block text-[10px] text-[#4B5563]">{msg.time}</span>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-2.5">
                  <div className="mb-2 flex gap-1.5">
                    {(
                      [
                        { id: "agent", label: "Customer Reply" },
                        { id: "note", label: "Private Note" },
                      ] as const
                    ).map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => {
                          dispatch({ type: "USER_INTERACT" });
                          setComposerMode(mode.id);
                        }}
                        className={cn(
                          "rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors",
                          composerMode === mode.id
                            ? mode.id === "note"
                              ? "bg-[#FEF9C3] text-[#0E1116] ring-1 ring-[#FDE047]"
                              : "bg-white text-[#0E1116] shadow-2xs"
                            : "text-[#4B5563] hover:text-[#0E1116]",
                        )}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={composerText}
                      onFocus={() => dispatch({ type: "USER_INTERACT" })}
                      onChange={(e) => {
                        dispatch({ type: "USER_INTERACT" });
                        setComposerText(e.target.value);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSendSampleMessage();
                      }}
                      placeholder={
                        composerMode === "note"
                          ? "Write a private note for your team..."
                          : "Type an example reply..."
                      }
                      aria-label="Example message composer"
                      className="h-9 flex-1 rounded-lg border border-[#E2E6ED] bg-white px-3 text-xs text-[#0E1116] outline-none focus:border-[#0369A1]"
                    />
                    <button
                      type="button"
                      onClick={handleSendSampleMessage}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#EAB308] bg-[#FACC15] px-3.5 text-xs font-semibold text-[#0E1116] hover:bg-[#EAB308]"
                    >
                      <Send className="size-3.5" aria-hidden="true" />
                      <span>Add</span>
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
              className="grid divide-y divide-[#E2E6ED] p-5 sm:p-6 lg:grid-cols-2 lg:divide-x lg:divide-y-0"
            >
              <div className="space-y-4 pb-6 lg:pr-8 lg:pb-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#0E1116]">
                      Know every customer.
                    </h3>
                    <p className="mt-1 text-xs text-[#4B5563]">
                      Customer details, tags, owner, and past enquiries update cleanly beside chats.
                    </p>
                  </div>
                  <span
                    className={cn(
                      "rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition-colors",
                      s >= 1
                        ? "border-[#BAE6FD] bg-[#E0F2FE] text-[#0369A1]"
                        : "border-[#E2E6ED] bg-[#F5F6F8] text-[#4B5563]",
                    )}
                  >
                    {s >= 1 ? "Profile synced" : "Loading record"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-4 text-xs">
                  <div className="rounded-lg border border-[#E2E6ED] bg-white p-3">
                    <span className="text-[#4B5563]">Customer</span>
                    <p className="mt-1 font-semibold text-[#0E1116]">Rohan Kulkarni</p>
                  </div>
                  <div className="rounded-lg border border-[#E2E6ED] bg-white p-3">
                    <span className="text-[#4B5563]">Team Owner</span>
                    <p className="mt-1 font-semibold text-[#0369A1]">
                      {s >= 2 ? "Ananya Sharma" : "Assigning..."}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#E2E6ED] bg-white p-3">
                    <span className="text-[#4B5563]">City</span>
                    <p className="mt-1 font-semibold text-[#0E1116]">Bengaluru (East)</p>
                  </div>
                  <div className="rounded-lg border border-[#E2E6ED] bg-white p-3">
                    <span className="text-[#4B5563]">Opportunity</span>
                    <p className="mt-1 font-mono font-semibold text-[#0369A1]">
                      ₹1,20,000 (Example)
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#0E1116]">Customer tags</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {["Site Visit", "Bengaluru", "Saturday 11 AM", "Brochure Sent"].map((tag) => {
                      const selected = visibleTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => {
                            dispatch({ type: "USER_INTERACT" });
                            setCustomerTags((prev) =>
                              prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag],
                            );
                          }}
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

              <div className="pt-6 lg:pt-0 lg:pl-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#0E1116]">
                    Conversation &amp; next step
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      dispatch({ type: "USER_INTERACT" });
                      setCustomTimelineNote(
                        "Just now · Note added: Customer confirmed East Gate arrival",
                      );
                    }}
                    className="rounded-lg border border-[#EAB308] bg-[#FACC15] px-3 py-1.5 text-xs font-semibold text-[#0E1116] hover:bg-[#EAB308]"
                  >
                    + Add example note
                  </button>
                </div>

                <div className="mt-4 space-y-2.5">
                  <AnimatePresence initial={false}>
                    {visibleTimeline.map((ev) => (
                      <motion.div
                        key={ev}
                        initial={reducedMotion ? false : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.22 }}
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
              className="p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#0E1116]">
                    Keep track of every opportunity.
                  </h3>
                  <p className="mt-1 text-xs text-[#4B5563]">
                    Watch Rohan&apos;s walkthrough move through stages while stage totals update
                    automatically.
                  </p>
                </div>
                {s >= 3 && !manualDeals ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF9C3] px-3 py-1 text-xs font-semibold text-[#0E1116] ring-1 ring-[#FDE047]">
                    <Check className="size-3.5" aria-hidden="true" />
                    <span>Next action: Confirm visit slot</span>
                  </span>
                ) : null}
              </div>

              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                {PIPELINE_STAGES.map((stage) => {
                  const stageDeals = activeDeals.filter((d) => d.stage === stage);
                  const total = stageDeals.reduce((sum, d) => sum + d.valueInr, 0);
                  return (
                    <div
                      key={stage}
                      className={cn(
                        "flex min-h-[215px] flex-col rounded-xl border p-3.5",
                        stage === "Closed deal"
                          ? "border-[#FDE047] bg-[#FEF9C3]/45"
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
                                aria-label={`Move ${deal.title} forward`}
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

          {/* 4. AUTOMATION */}
          {activeTab === "automation" ? (
            <motion.div
              key="tab-automation"
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASING.emphasizedOut }}
              className="space-y-5 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[#0E1116]">
                    Make routine work easier.
                  </h3>
                  <p className="mt-1 text-xs text-[#4B5563]">
                    When a customer sends a message, Zest checks what happens next and prepares your
                    follow-up.
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {(["open", "closed"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        dispatch({ type: "USER_INTERACT" });
                        setAutoScenario(mode);
                      }}
                      className={cn(
                        "rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors",
                        autoScenario === mode
                          ? "border-[#0369A1] bg-[#E0F2FE] text-[#0369A1]"
                          : "border-[#E2E6ED] bg-[#F5F6F8] text-[#4B5563]",
                      )}
                    >
                      {mode === "open" ? "Customer replied recently" : "Window closed"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid items-stretch gap-3 md:grid-cols-4">
                {[
                  {
                    step: "01",
                    title: "New customer message",
                    detail: "Rohan asks about Saturday 11 AM visit",
                    active: s >= 0,
                  },
                  {
                    step: "02",
                    title: "Choose what happens next",
                    detail: "Checks customer request and 24-hour reply rule",
                    active: s >= 1,
                  },
                  {
                    step: "03",
                    title:
                      autoScenario === "open"
                        ? "Assign Ananya Sharma"
                        : "Hold reply safely",
                    detail:
                      autoScenario === "open"
                        ? "Inside 24h window — routed to East Bengaluru advisor"
                        : "Window closed — switch to approved message template",
                    active: s >= 2,
                  },
                  {
                    step: "04",
                    title:
                      autoScenario === "open"
                        ? "Follow-up prepared"
                        : "Review required",
                    detail:
                      autoScenario === "open"
                        ? "Confirmation ready inside Shared Inbox"
                        : "Team picks approved template before sending",
                    active: s >= 3,
                  },
                ].map((node, idx) => (
                  <motion.div
                    key={node.step}
                    animate={
                      reducedMotion
                        ? undefined
                        : {
                            scale: s === idx ? 1.015 : 1,
                          }
                    }
                    transition={SPRING.snappy}
                    className={cn(
                      "rounded-xl border p-4 text-xs transition-colors",
                      node.active
                        ? s === idx
                          ? "border-[#EAB308] bg-white ring-2 ring-[#FEF9C3]"
                          : "border-[#BAE6FD] bg-white"
                        : "border-[#E2E6ED] bg-[#F5F6F8] opacity-60",
                    )}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] font-semibold">
                      <span className="text-[#0369A1]">Step {node.step}</span>
                      {node.active ? (
                        <CheckCircle2 className="size-3.5 text-[#15803D]" aria-hidden="true" />
                      ) : null}
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#0E1116]">{node.title}</p>
                    <p className="mt-1 leading-relaxed text-[#4B5563]">{node.detail}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : null}

          {/* 5. CAMPAIGNS */}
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
                  Select opted-in contacts, preview your approved template message, and review
                  before anything is queued.
                </p>

                <div className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-4 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#0E1116]">Sample audience selected</span>
                    <span className="rounded bg-[#E0F2FE] px-2 py-0.5 font-semibold text-[#0369A1]">
                      Permission verified (Example)
                    </span>
                  </div>
                  <p className="mt-2 text-[#4B5563]">
                    Preview customer name:{" "}
                    {(["Rohan", "Meera"] as const).map((name) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => {
                          dispatch({ type: "USER_INTERACT" });
                          setSampleLead(name);
                        }}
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
                  onClick={() => {
                    dispatch({ type: "USER_INTERACT" });
                    setCampaignChecked(true);
                  }}
                  className="rounded-lg border border-[#EAB308] bg-[#FACC15] px-4 py-2 text-xs font-semibold text-[#0E1116] hover:bg-[#EAB308]"
                >
                  Check audience &amp; preview status
                </button>
              </div>

              <div className="space-y-4 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0E1116]">Approved Template Preview</span>
                  <span className="rounded bg-white px-2 py-0.5 text-[11px] font-medium text-[#4B5563]">
                    Simulated status · Nothing sent
                  </span>
                </div>

                <div className="rounded-xl border border-[#E2E6ED] bg-white p-4 text-sm leading-relaxed text-[#0E1116]">
                  Hi <strong>{sampleLead}</strong>, your Saturday walkthrough at Crestline Block B
                  is confirmed for 11:00 AM. Reply here anytime if you need to adjust the slot.
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs">
                  {[
                    {
                      label: "Audience check",
                      val: s >= 1 || isCampaignVerified ? "Verified ✓" : "Selecting...",
                    },
                    {
                      label: "Template review",
                      val: isCampaignVerified ? "Approved ✓" : "Checking...",
                    },
                    {
                      label: "Delivery preview",
                      val: isCampaignSentSummary ? "Simulated ✓" : "Ready",
                    },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-lg border border-[#E2E6ED] bg-white p-2.5"
                    >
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

          {/* 6. OPTIONAL AI ASSISTANCE */}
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
                  Want help writing faster replies? Connect your own AI account in Settings. Your
                  team always reviews and edits every draft before anything is sent.
                </p>

                <div
                  className={cn(
                    "rounded-xl border bg-[#F5F6F8] p-4 text-xs transition-colors",
                    s === 0 ? "border-[#BAE6FD]" : "border-[#E2E6ED]",
                  )}
                >
                  <span className="font-semibold text-[#0369A1]">Incoming customer question</span>
                  <p className="mt-1.5 text-sm text-[#0E1116]">
                    &ldquo;Hi, can we confirm East Gate visitor parking for Saturday at 11
                    AM?&rdquo;
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    dispatch({ type: "USER_INTERACT" });
                    setAiApproved(false);
                    setManualAiDraft(SUGGESTED_AI_REPLY);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#EAB308] bg-[#FACC15] px-4 py-2 text-xs font-semibold text-[#0E1116] hover:bg-[#EAB308]"
                >
                  <Sparkles className="size-3.5" aria-hidden="true" />
                  <span>Write suggested reply</span>
                </button>
              </div>

              <div className="space-y-3 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#0E1116]">
                    {s === 2 && !isAiApproved
                      ? "Your team stays in control — review draft"
                      : isAiApproved
                        ? "Draft reviewed & ready"
                        : "Drafting example reply..."}
                  </span>
                  <span className="text-[#4B5563]">Example preview · Nothing sent</span>
                </div>

                <textarea
                  rows={4}
                  aria-label="Editable AI reply draft"
                  value={displayedAiDraft}
                  onFocus={() => dispatch({ type: "USER_INTERACT" })}
                  onChange={(e) => {
                    dispatch({ type: "USER_INTERACT" });
                    setManualAiDraft(e.target.value);
                  }}
                  placeholder="Example reply draft appears here for your team to review or edit..."
                  className="w-full rounded-xl border border-[#E2E6ED] bg-white p-3.5 text-xs leading-relaxed text-[#0E1116] outline-none focus:border-[#0369A1]"
                />

                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#4B5563]">
                    <ShieldAlert className="size-3.5 text-[#0369A1]" aria-hidden="true" />
                    Optional · Connect your own AI account
                  </span>
                  <button
                    type="button"
                    disabled={!displayedAiDraft}
                    onClick={() => {
                      dispatch({ type: "USER_INTERACT" });
                      setAiApproved(true);
                    }}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors disabled:opacity-40",
                      isAiApproved
                        ? "bg-[#15803D] text-white"
                        : "bg-[#0E1116] text-white",
                    )}
                  >
                    <Check className="size-3.5" aria-hidden="true" />
                    <span>{isAiApproved ? "Ready to send" : "Approve reply"}</span>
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
