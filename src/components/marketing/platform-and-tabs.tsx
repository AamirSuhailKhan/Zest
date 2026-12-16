"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Bot,
  CheckCheck,
  GitBranch,
  Inbox,
  Kanban,
  Megaphone,
  Play,
  Send,
  UserCheck,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EASING, TRANSITION, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ModuleId =
  | "inbox"
  | "profiles"
  | "pipelines"
  | "campaigns"
  | "automations"
  | "ai"
  | "team";

const ARCHITECTURE_MODULES: ReadonlyArray<{
  id: ModuleId;
  label: string;
  angleX: number;
  angleY: number;
  title: string;
  summary: string;
  bullets: readonly string[];
  icon: typeof Inbox;
}> = [
  {
    id: "inbox",
    label: "WhatsApp Inbox",
    angleX: 110,
    angleY: 65,
    title: "Shared Team Inbox",
    summary: "All customer messages route directly through your official WhatsApp Cloud API webhook.",
    bullets: ["Unread & unassigned filters", "24h window guard & template switch", "Delivery & read status ticks"],
    icon: Inbox,
  },
  {
    id: "profiles",
    label: "Customer Profiles",
    angleX: 110,
    angleY: 215,
    title: "Unified Buyer Context",
    summary: "Store structured attributes, city/product tags, and conversation history side-by-side.",
    bullets: ["Country-aware phone deduplication", "Custom text, select & tag fields", "Clean CSV import & export"],
    icon: Users,
  },
  {
    id: "pipelines",
    label: "Sales Pipelines",
    angleX: 250,
    angleY: 270,
    title: "Visual Kanban CRM",
    summary: "Track every deal from incoming enquiry through negotiation without extra spreadsheets.",
    bullets: ["Customizable pipeline stages", "Live ₹ totals per column", "Direct owner assignment"],
    icon: Kanban,
  },
  {
    id: "campaigns",
    label: "Campaigns",
    angleX: 390,
    angleY: 215,
    title: "Approved Template Broadcasts",
    summary: "Message opted-in customer segments using Meta-approved templates with transparent delivery telemetry.",
    bullets: ["Live variable preview", "Segment targeting by tags", "Direct Meta per-message billing"],
    icon: Megaphone,
  },
  {
    id: "automations",
    label: "Automations & Flows",
    angleX: 390,
    angleY: 65,
    title: "Rule Engines & Flow Canvas",
    summary: "Route enquiries automatically, run interactive button menus (Beta), and schedule follow-ups.",
    bullets: ["Trigger → Condition → Action", "Interactive reply buttons", "Execution logs & safe retries"],
    icon: GitBranch,
  },
  {
    id: "ai",
    label: "Optional AI",
    angleX: 250,
    angleY: 32,
    title: "Assistant with Human Takeover",
    summary: "Connect your own OpenAI or Anthropic key to suggest replies—never mandatory, always optional.",
    bullets: ["Suggested draft strip in composer", "Knowledge base doc indexing", "Instant agent takeover switch"],
    icon: Bot,
  },
  {
    id: "team",
    label: "Team Roles",
    angleX: 250,
    angleY: 148,
    title: "Organized Access & Handoff",
    summary: "Scoped invitation links with Owner, Admin, Agent, and Viewer permissions enforced across workspace & DB.",
    bullets: ["Scoped team invitations", "Internal team-only chat notes", "Clear owner accountability"],
    icon: UserCheck,
  },
];

type FeatureTabId = "inbox" | "crm" | "pipeline" | "campaigns" | "automations" | "ai";

const FEATURE_TABS: ReadonlyArray<{
  id: FeatureTabId;
  label: string;
  headline: string;
  benefit: string;
  learnHref: string;
}> = [
  {
    id: "inbox",
    label: "Inbox",
    headline: "Multi-agent inbox built for speed and clear accountability.",
    benefit: "See messages arrive, assign ownership in one click, and answer before customer interest cools.",
    learnHref: "/demo",
  },
  {
    id: "crm",
    label: "CRM",
    headline: "Every phone number enriched with tags, fields, and full context.",
    benefit: "Stop asking repeat customers for their preferences or previous orders.",
    learnHref: "/demo",
  },
  {
    id: "pipeline",
    label: "Pipeline",
    headline: "Visual sales stages tied straight to customer conversations.",
    benefit: "Move deals cleanly and track live pipeline values without manual data entry.",
    learnHref: "/demo",
  },
  {
    id: "campaigns",
    label: "Campaigns",
    headline: "Opted-in WhatsApp template broadcasts with clear delivery reporting.",
    benefit: "Preview templates accurately and pay Meta directly without hidden middleman markups.",
    learnHref: "/pricing",
  },
  {
    id: "automations",
    label: "Automations",
    headline: "Visual workflows that route enquiries and schedule follow-ups cleanly.",
    benefit: "Save hours of repetitive triage while honoring WhatsApp window and consent policies.",
    learnHref: "/solutions",
  },
  {
    id: "ai",
    label: "AI agents",
    headline: "Optional AI draft replies with your own API key and human review.",
    benefit: "Speed up routine FAQ answers while letting agents step in instantaneously.",
    learnHref: "/help",
  },
];

export function PlatformAndTabs() {
  const reducedMotion = useReducedMotion();
  const [selectedModId, setSelectedModId] = useState<ModuleId>("inbox");
  const [activeTab, setActiveTab] = useState<FeatureTabId>("inbox");

  // Interactive synthetic states per feature tab
  const [inboxStep, setInboxStep] = useState<0 | 1 | 2>(1);
  const [selectedContactIdx, setSelectedContactIdx] = useState(0);
  const [pipelineStageIdx, setPipelineStageIdx] = useState(1);
  const [campaignSegment, setCampaignSegment] = useState<"all" | "vip">("vip");
  const [autoActiveNode, setAutoActiveNode] = useState(0);
  const [aiReviewed, setAiReviewed] = useState(false);

  const selectedMod =
    ARCHITECTURE_MODULES.find((m) => m.id === selectedModId) ?? ARCHITECTURE_MODULES[0];
  const currentTabMeta =
    FEATURE_TABS.find((t) => t.id === activeTab) ?? FEATURE_TABS[0];

  const runAutomationTrace = () => {
    setAutoActiveNode(0);
    window.setTimeout(() => setAutoActiveNode(1), 350);
    window.setTimeout(() => setAutoActiveNode(2), 700);
    window.setTimeout(() => setAutoActiveNode(3), 1050);
  };

  return (
    <>
      {/* Section 12: Unified Zest Platform Architecture */}
      <section
        id="platform-architecture"
        className="scroll-mt-20 border-b border-border bg-[#F6F5EF] py-20 text-[#14221B] dark:border-border dark:bg-background dark:text-foreground sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#105641] uppercase dark:text-[#BDF9B5]">
              Unified Architecture
            </p>
            <h2 className="mt-2 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
              One Zest{" "}
              <span className="font-serif italic text-[#105641] dark:text-[#BDF9B5]">
                customer relationship system
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#64736A] dark:text-text-secondary">
              Select any capability node around Zest&apos;s relationship core to inspect how inbox,
              profiles, pipelines, campaigns, and workflows work as one connected platform.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1.15fr_0.95fr]">
            {/* Interactive Architecture Diagram */}
            <div className="rounded-3xl border border-[#D8E1D8] bg-[#071F19] p-5 text-[#F6F5EF] shadow-soft-2 sm:p-7">
              <div className="relative aspect-[5/3] w-full">
                <svg
                  viewBox="0 0 500 300"
                  className="h-full w-full"
                  role="img"
                  aria-label="Unified Zest Customer Relationship Platform architecture diagram"
                >
                  {/* Animated vector paths connecting outer modules to center */}
                  {ARCHITECTURE_MODULES.filter((m) => m.id !== "team").map((m, idx) => {
                    const active = m.id === selectedModId;
                    return (
                      <g key={m.id}>
                        <motion.line
                          x1={250}
                          y1={148}
                          x2={m.angleX}
                          y2={m.angleY}
                          stroke={active ? "#BDF9B5" : "#45A982"}
                          strokeWidth={active ? 2.5 : 1.3}
                          strokeOpacity={active ? 0.95 : 0.35}
                          strokeDasharray="5 5"
                          initial={reducedMotion ? false : { pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{
                            duration: 0.9,
                            delay: idx * 0.08,
                            ease: EASING.emphasizedOut,
                          }}
                        />
                        {!reducedMotion && active ? (
                          <motion.circle
                            r="4"
                            fill="#BDF9B5"
                            animate={{
                              cx: [m.angleX, 250],
                              cy: [m.angleY, 148],
                            }}
                            transition={{
                              duration: 1.6,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                        ) : null}
                      </g>
                    );
                  })}

                  {/* Center Hub */}
                  <g
                    onClick={() => setSelectedModId("team")}
                    className="cursor-pointer"
                  >
                    <circle
                      cx="250"
                      cy="148"
                      r="44"
                      fill="#105641"
                      stroke={selectedModId === "team" ? "#BDF9B5" : "#45A982"}
                      strokeWidth="2"
                    />
                    <text
                      x="250"
                      y="145"
                      textAnchor="middle"
                      fill="#BDF9B5"
                      fontSize="13"
                      fontWeight="700"
                    >
                      Zest Core
                    </text>
                    <text
                      x="250"
                      y="162"
                      textAnchor="middle"
                      fill="#D8E1D8"
                      fontSize="9.5"
                    >
                      Team + Data
                    </text>
                  </g>

                  {/* Outer interactive SVG nodes */}
                  {ARCHITECTURE_MODULES.filter((m) => m.id !== "team").map((m) => {
                    const isActive = m.id === selectedModId;
                    return (
                      <g
                        key={m.id}
                        onClick={() => setSelectedModId(m.id)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={m.angleX - 62}
                          y={m.angleY - 19}
                          width="124"
                          height="38"
                          rx="19"
                          fill={isActive ? "#BDF9B5" : "#0E2F26"}
                          stroke={isActive ? "#BDF9B5" : "#45A982"}
                          strokeWidth="1.5"
                        />
                        <text
                          x={m.angleX}
                          y={m.angleY + 4}
                          textAnchor="middle"
                          fill={isActive ? "#071F19" : "#F6F5EF"}
                          fontSize="11"
                          fontWeight="600"
                        >
                          {m.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Accessible keyboard module switcher row */}
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                {ARCHITECTURE_MODULES.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setSelectedModId(mod.id)}
                    className={cn(
                      "min-h-[34px] rounded-full px-3 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-[#BDF9B5] focus-visible:outline-none",
                      selectedModId === mod.id
                        ? "bg-[#BDF9B5] text-[#071F19]"
                        : "bg-white/5 text-[#D8E1D8] hover:bg-white/10",
                    )}
                  >
                    {mod.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Module Detail Inspector */}
            <div className="rounded-3xl border border-[#D8E1D8] bg-white p-6 shadow-soft-1 dark:border-border dark:bg-surface sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={selectedMod.id}
                  initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={TRANSITION.fast}
                  className="space-y-5"
                >
                  <div className="inline-flex size-11 items-center justify-center rounded-xl bg-[#E5F2EB] text-[#105641] dark:bg-[#10392E] dark:text-[#BDF9B5]">
                    <selectedMod.icon className="size-5" aria-hidden="true" />
                  </div>

                  <div>
                    <Badge variant="default" className="mb-2">
                      Connected Platform Module
                    </Badge>
                    <h3 className="text-2xl font-semibold text-[#14221B] dark:text-foreground">
                      {selectedMod.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64736A] dark:text-text-secondary">
                      {selectedMod.summary}
                    </p>
                  </div>

                  <ul className="space-y-2.5 border-t border-border pt-4 text-sm text-foreground">
                    {selectedMod.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5">
                        <span
                          className="size-2 shrink-0 rounded-full bg-[#105641] dark:bg-[#BDF9B5]"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2">
                    <Link
                      href="/demo"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#105641] hover:underline dark:text-[#BDF9B5]"
                    >
                      <span>Test inside live sandbox</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Section 13: Interactive Platform Feature Tabs */}
      <section id="feature-tabs" className="scroll-mt-20 bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-wider text-[#105641] uppercase dark:text-[#BDF9B5]">
              Interactive Showcase
            </p>
            <h2 className="mt-2 text-4xl font-medium tracking-[-0.03em] text-foreground sm:text-5xl">
              Inspect every workspace tool{" "}
              <span className="font-serif italic text-[#105641] dark:text-[#BDF9B5]">
                in motion
              </span>
            </h2>
          </div>

          {/* 6 Feature Tabs */}
          <div
            role="tablist"
            aria-label="Zest product modules"
            className="mt-10 flex flex-wrap justify-center gap-2"
          >
            {FEATURE_TABS.map((t) => {
              const selected = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(t.id)}
                  className={cn(
                    "min-h-[42px] rounded-full border px-5 text-sm font-semibold transition-all focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none",
                    selected
                      ? "border-[#105641] bg-[#105641] text-white dark:border-[#BDF9B5] dark:bg-[#BDF9B5] dark:text-[#071F19]"
                      : "border-border bg-surface text-text-secondary hover:border-[#105641]/40 hover:text-foreground",
                  )}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Animated Tab Stage */}
          <div className="mt-8 rounded-3xl border border-border bg-surface p-6 shadow-soft-2 sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeTab}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={TRANSITION.fast}
                className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]"
              >
                <div className="space-y-4">
                  <Badge variant="outline">Isolated Sample Preview</Badge>
                  <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {currentTabMeta.headline}
                  </h3>
                  <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
                    {currentTabMeta.benefit}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={currentTabMeta.learnHref}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#105641] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0B4131] dark:bg-[#BDF9B5] dark:text-[#071F19]"
                    >
                      <span>Explore in demo</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                {/* Module-specific interactive sandbox canvas */}
                <div className="min-h-[290px] rounded-2xl border border-border bg-[#F6F5EF] p-5 dark:bg-[#071F19]">
                  {activeTab === "inbox" ? (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-foreground">
                          Inbox Flow Simulation
                        </span>
                        <div className="flex gap-1.5">
                          {(
                            [
                              [0, "1. Arrive"],
                              [1, "2. Assign"],
                              [2, "3. Reply"],
                            ] as const
                          ).map(([s, label]) => (
                            <Button
                              key={label}
                              type="button"
                              size="xs"
                              variant={inboxStep === s ? "default" : "outline"}
                              onClick={() => setInboxStep(s)}
                            >
                              {label}
                            </Button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2.5 rounded-xl border border-border bg-surface p-4 text-xs">
                        <div className="rounded-lg bg-surface-muted p-3">
                          <span className="font-semibold">Aarav Mehta:</span> Do you deliver 200
                          ceramic mugs to Mumbai with custom branding?
                        </div>
                        {inboxStep >= 1 ? (
                          <div className="flex items-center justify-between rounded-lg border border-[#105641]/25 bg-[#E5F2EB] px-3 py-2 text-[#105641] dark:bg-[#10392E] dark:text-[#BDF9B5]">
                            <span>Assigned to Ananya Rao</span>
                            <span>Status: Active</span>
                          </div>
                        ) : null}
                        {inboxStep >= 2 ? (
                          <div className="ml-8 rounded-lg bg-[#105641] px-3 py-2.5 text-white dark:bg-[#BDF9B5] dark:text-[#071F19]">
                            <p>Yes Aarav! Sharing custom logo pricing &amp; 5-day Mumbai dispatch dates.</p>
                            <div className="mt-1 flex justify-end">
                              <CheckCheck className="size-3.5" aria-hidden="true" />
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ) : null}

                  {activeTab === "crm" ? (
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        {["Aarav Mehta", "Meera Krishnan"].map((name, i) => (
                          <Button
                            key={name}
                            type="button"
                            size="xs"
                            variant={selectedContactIdx === i ? "default" : "outline"}
                            onClick={() => setSelectedContactIdx(i)}
                          >
                            {name}
                          </Button>
                        ))}
                      </div>
                      <div className="rounded-xl border border-border bg-surface p-4 text-xs">
                        <p className="text-sm font-semibold text-foreground">
                          {selectedContactIdx === 0 ? "Aarav Mehta" : "Meera Krishnan"}
                        </p>
                        <p className="mt-0.5 text-text-secondary">
                          {selectedContactIdx === 0
                            ? "Mumbai · Corporate Merchandise"
                            : "Bengaluru · Weekend NEET Parent"}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {(selectedContactIdx === 0
                            ? ["Corporate", "200+ Units", "Urgent"]
                            : ["Foundation 2027", "Parent Callback"]
                          ).map((tag) => (
                            <Badge key={tag} variant="outline">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <p className="mt-3 border-t border-border pt-3 text-text-secondary">
                          Timeline:{" "}
                          {selectedContactIdx === 0
                            ? "Enquiry → Assigned Ananya → Sample Mockup Sent"
                            : "Enquiry → Batch Fee Shared → Demo Confirmed Sat 11 AM"}
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {activeTab === "pipeline" ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-foreground">Click stage to move deal:</span>
                        <span className="font-mono font-semibold text-[#105641] dark:text-[#BDF9B5]">
                          ₹1,40,000 Deal
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {["Qualified", "Proposal Sent", "Won"].map((st, idx) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setPipelineStageIdx(idx)}
                            className={cn(
                              "rounded-xl border p-3 text-left text-xs transition-colors",
                              pipelineStageIdx === idx
                                ? "border-[#105641] bg-surface shadow-soft-1 dark:border-[#BDF9B5]"
                                : "border-border bg-surface/50 opacity-75 hover:opacity-100",
                            )}
                          >
                            <p className="font-semibold text-foreground">{st}</p>
                            {pipelineStageIdx === idx ? (
                              <div className="mt-2 rounded-lg bg-[#E5F2EB] p-2 font-medium text-[#105641] dark:bg-[#10392E] dark:text-[#BDF9B5]">
                                Custom Merch Order
                              </div>
                            ) : (
                              <p className="mt-2 text-[11px] text-text-tertiary">Move here →</p>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {activeTab === "campaigns" ? (
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          size="xs"
                          variant={campaignSegment === "vip" ? "default" : "outline"}
                          onClick={() => setCampaignSegment("vip")}
                        >
                          VIP Buyers (320)
                        </Button>
                        <Button
                          type="button"
                          size="xs"
                          variant={campaignSegment === "all" ? "default" : "outline"}
                          onClick={() => setCampaignSegment("all")}
                        >
                          Workshop Opt-ins (840)
                        </Button>
                      </div>
                      <div className="rounded-xl border border-border bg-surface p-4 text-xs">
                        <p className="font-semibold text-foreground">
                          Approved Template Preview ({campaignSegment === "vip" ? 320 : 840} recipients)
                        </p>
                        <p className="mt-2 rounded-lg bg-[#F6F5EF] p-3 text-text-secondary dark:bg-[#0C2A22]">
                          “Hi Anjali, early access to our seasonal collection is open today. Reply YES to
                          receive our catalog link.”
                        </p>
                        <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-surface-muted">
                          <div className={campaignSegment === "vip" ? "w-[78%] bg-[#105641]" : "w-[68%] bg-[#105641]"} />
                          <div className="w-[18%] bg-[#45A982]" />
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {activeTab === "automations" ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-foreground">
                          Automated Follow-Up Flow
                        </span>
                        <Button type="button" size="xs" onClick={runAutomationTrace} className="gap-1">
                          <Play className="size-3" aria-hidden="true" />
                          <span>Run test</span>
                        </Button>
                      </div>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {["1. Enquiry", "2. Tag City", "3. Assign Rep", "4. Reminder"].map(
                          (node, i) => (
                            <div
                              key={node}
                              className={cn(
                                "rounded-xl border p-3 text-center text-xs font-semibold transition-all",
                                autoActiveNode === i
                                  ? "border-[#105641] bg-[#105641] text-white dark:border-[#BDF9B5] dark:bg-[#BDF9B5] dark:text-[#071F19]"
                                  : "border-border bg-surface text-foreground",
                              )}
                            >
                              {node}
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  ) : null}

                  {activeTab === "ai" ? (
                    <div className="space-y-4">
                      <div className="rounded-xl border border-border bg-surface p-4 text-xs">
                        <p className="font-semibold text-[#105641] dark:text-[#BDF9B5]">
                          Suggested Reply (Human Review Required)
                        </p>
                        <p className="mt-2 leading-relaxed text-foreground">
                          “Yes, our weekend batches run Saturday and Sunday from 9:30 AM to 1 PM.
                          Would you like me to reserve a seat for tomorrow&apos;s demo session?”
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          <Button
                            type="button"
                            size="xs"
                            onClick={() => setAiReviewed((v) => !v)}
                            className="gap-1.5"
                          >
                            <Send className="size-3" aria-hidden="true" />
                            <span>{aiReviewed ? "Approved by agent ✓" : "Approve & send"}</span>
                          </Button>
                          <span className="text-[11px] text-text-secondary">
                            Uses your optional BYO API key
                          </span>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
