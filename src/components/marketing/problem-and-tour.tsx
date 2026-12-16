"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Clock,
  Compass,
  Filter,
  Kanban,
  MessageSquareText,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  UserCheck,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { TRANSITION, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const TOUR_STAGES = [
  {
    id: "discover",
    step: "01",
    name: "Discover",
    headline: "Customers reach you from ads, websites, or store QR codes.",
    desc: "When a prospect clicks a WhatsApp button or scans a standee, their enquiry lands straight in Zest—tagged by entry source instead of vanishing into a shared handset.",
    icon: Compass,
    previewTitle: "Inbound entry point captured",
    previewMeta: "Source: Click-to-WhatsApp Ad · New Lead",
    previewItems: [
      { label: "Contact created", value: "Meera Nair (+91 98••• ••410)" },
      { label: "Enquiry note", value: "Asking about batch schedule & weekend demo" },
      { label: "Service window", value: "Active customer service window open" },
    ],
  },
  {
    id: "converse",
    step: "02",
    name: "Converse",
    headline: "Reply fast from one shared inbox without passing phones.",
    desc: "Every teammate logs into Zest from their own laptop or mobile browser while customers still see your one trusted business WhatsApp number.",
    icon: MessageSquareText,
    previewTitle: "Shared Team Inbox · Open Thread",
    previewMeta: "Unread · 23h 40m left in 24h window",
    previewItems: [
      { label: "Customer", value: "Can I attend this Saturday's trial workshop?" },
      { label: "Private note", value: "Academic counsellor: prioritize morning slot" },
      { label: "Quick snippet", value: "Sent trial class schedule & location card" },
    ],
  },
  {
    id: "qualify",
    step: "03",
    name: "Qualify",
    headline: "Organize requirements right beside the conversation.",
    desc: "Add custom fields like course track, city, or property budget without leaving the chat thread or updating an external spreadsheet.",
    icon: Filter,
    previewTitle: "Contact Profile · Structured Fields",
    previewMeta: "Tags: Foundation Batch · Evening",
    previewItems: [
      { label: "Requirement", value: "Classroom + Recorded Backup" },
      { label: "Budget tier", value: "₹65,000 – ₹75,000 annual" },
      { label: "Priority", value: "High intent — parent requested call" },
    ],
  },
  {
    id: "assign",
    step: "04",
    name: "Assign",
    headline: "Put clear ownership on every single customer thread.",
    desc: "Route enquiries to the right counsellor, broker, or account manager automatically or in one click so two teammates never send conflicting answers.",
    icon: UserCheck,
    previewTitle: "Ownership & Team Handoff",
    previewMeta: "Assigned to: Vikram Kulkarni (Admissions)",
    previewItems: [
      { label: "Inbox filter", value: "Assigned to me · Waiting on reply" },
      { label: "Role guard", value: "Only Agents+ reply; Viewers read safely" },
      { label: "Audit trail", value: "Handoff recorded with timestamp" },
    ],
  },
  {
    id: "follow-up",
    step: "05",
    name: "Follow up",
    headline: "Schedule timely follow-ups before warm leads cool off.",
    desc: "Trigger timed reminders or switch smoothly into Meta-approved message templates once the 24-hour free-form reply window expires.",
    icon: CalendarCheck2,
    previewTitle: "Automated Follow-up & Compliance",
    previewMeta: "Rule: 24h window elapsed → Template mode",
    previewItems: [
      { label: "Scheduled check-in", value: "Send demo reminder 2 hours before start" },
      { label: "Approved template", value: "demo_reminder_v2 (Utility category)" },
      { label: "Opt-out respect", value: "Stops cleanly if customer opts out" },
    ],
  },
  {
    id: "convert",
    step: "06",
    name: "Convert",
    headline: "Move qualified enquiries cleanly across your visual pipeline.",
    desc: "See every live deal across stages from New Enquiry to Won Customer with real pipeline totals updating as teammates progress conversations.",
    icon: Kanban,
    previewTitle: "Sales Pipeline · Stage Transition",
    previewMeta: "Stage moved: Proposal → Converted Customer",
    previewItems: [
      { label: "Deal record", value: "Foundation Annual Enrollment" },
      { label: "Deal value", value: "₹68,000 confirmed" },
      { label: "Stage total", value: "Converted column updated automatically" },
    ],
  },
  {
    id: "retain",
    step: "07",
    name: "Retain",
    headline: "Keep long-term customers close with relevant updates.",
    desc: "Use segmented tags and approved WhatsApp campaigns for onboarding check-ins, renewal notices, and order updates—backed by clean delivery stats.",
    icon: RefreshCw,
    previewTitle: "Customer Retention & Campaign Reach",
    previewMeta: "Segment: Enrolled Students · Approved Template",
    previewItems: [
      { label: "Template preview", value: "Term orientation kit & class link update" },
      { label: "Delivery visibility", value: "Sent → Delivered → Read breakdown" },
      { label: "Ongoing support", value: "Replies reopen straight in Shared Inbox" },
    ],
  },
] as const;

export function ProblemAndStoryTour() {
  const reducedMotion = useReducedMotion();
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const currentStage = TOUR_STAGES[activeStageIdx];
  const StageIcon = currentStage.icon;

  return (
    <>
      {/* Business Problem Transformation */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            Why businesses switch from personal WhatsApp
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
            Stop letting real revenue slip between personal phones.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-text-secondary">
            When sales teams work out of individual phones or shared handsets, good leads wait in
            silence while follow-ups get forgotten. Zest turns scattered chats into one calm system.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Before Zest */}
          <div className="rounded-2xl border border-border bg-surface-muted/70 p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
                  <Smartphone className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    Without Zest: Disconnected chats
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Personal phones, sticky notes &amp; manual follow-ups
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {[
                {
                  title: "Enquiries buried across three different phones",
                  detail: "No single view of who asked what yesterday or who was promised a callback.",
                },
                {
                  title: "Duplicate or contradictory team replies",
                  detail: "Two staff members quoting different prices to the same customer.",
                },
                {
                  title: "Leads forgotten after the first hello",
                  detail: "No pipeline stage or follow-up reminder once a chat scrolls off screen.",
                },
                {
                  title: "Context walks out the door when staff leave",
                  detail: "Customer preferences and history trapped inside personal chat backups.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-border/80 bg-background/80 p-3.5"
                >
                  <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-text-secondary">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* With Zest */}
          <div className="rounded-2xl border border-primary/25 bg-surface p-6 shadow-soft-1 sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <ShieldCheck className="size-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-semibold text-foreground">
                    With Zest: One organized command desk
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Shared visibility, clear owners &amp; predictable pipeline progress
                  </p>
                </div>
              </div>
              <Badge variant="default">Official Cloud API</Badge>
            </div>

            <div className="mt-5 space-y-3">
              {[
                {
                  title: "Every enquiry lands in one shared inbox",
                  detail: "Searchable history, unread counters, and unassigned filters keep response fast.",
                },
                {
                  title: "Clear owner & private internal notes",
                  detail: "Assign every customer to one teammate and leave background notes safely invisible to buyers.",
                },
                {
                  title: "Visual pipeline connected straight to the chat",
                  detail: "See enquiry status, follow-up reminders, and deal totals alongside every thread.",
                },
                {
                  title: "Company-owned contact records forever",
                  detail: "Full conversation timeline, custom tags, and clean CSV exports belong to your workspace.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-primary/15 bg-primary-soft/35 p-3.5"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-status-good" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-text-secondary">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guided Storytelling Tour: Discover -> Converse -> Qualify -> Assign -> Follow up -> Convert -> Retain */}
      <section className="border-y border-border bg-surface-muted/45 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              Complete customer journey
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
              From first “Hi” to repeat customer—every stage connected.
            </h2>
          </div>

          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_1.05fr]">
            {/* Left interactive stage list */}
            <div className="space-y-2" role="tablist" aria-label="7 stages of customer journey">
              {TOUR_STAGES.map((stage, idx) => {
                const selected = idx === activeStageIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveStageIdx(idx)}
                    className={cn(
                      "w-full rounded-xl border p-4 text-left transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none",
                      selected
                        ? "border-primary/40 bg-surface shadow-soft-1"
                        : "border-transparent bg-transparent hover:border-border hover:bg-surface/60",
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            "inline-flex size-7 items-center justify-center rounded-md font-mono text-xs font-semibold tabular-nums",
                            selected
                              ? "bg-primary text-primary-foreground"
                              : "bg-surface-muted text-text-secondary",
                          )}
                        >
                          {stage.step}
                        </span>
                        <span className="text-sm font-semibold text-foreground">{stage.name}</span>
                      </div>
                      <ArrowRight
                        className={cn(
                          "size-4 transition-transform",
                          selected ? "translate-x-0 text-primary" : "text-text-tertiary",
                        )}
                        aria-hidden="true"
                      />
                    </div>
                    {selected ? (
                      <div className="mt-2.5 pl-10">
                        <p className="text-sm font-medium text-foreground">{stage.headline}</p>
                        <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                          {stage.desc}
                        </p>
                      </div>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Sticky visual stage inspector */}
            <div className="lg:sticky lg:top-24">
              <div className="rounded-2xl border border-border bg-surface p-5 shadow-soft-2 sm:p-6">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={currentStage.id}
                    initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                    animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={TRANSITION.fast}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                          <StageIcon className="size-4" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                            Stage {currentStage.step} · {currentStage.name}
                          </p>
                          <p className="text-sm font-semibold text-foreground">
                            {currentStage.previewTitle}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline" className="gap-1 text-[11px]">
                        <Clock className="size-3" aria-hidden="true" />
                        <span>Sample view</span>
                      </Badge>
                    </div>

                    <div className="mt-4 rounded-xl border border-border bg-background px-4 py-2.5 text-xs font-medium text-text-secondary">
                      {currentStage.previewMeta}
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {currentStage.previewItems.map((row) => (
                        <div
                          key={row.label}
                          className="rounded-xl border border-border bg-surface-muted/40 p-3.5"
                        >
                          <p className="text-[11px] font-semibold tracking-wide text-text-tertiary uppercase">
                            {row.label}
                          </p>
                          <p className="mt-1 text-sm font-medium text-foreground">{row.value}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-text-secondary">
                      <span className="inline-flex items-center gap-1.5">
                        <Users className="size-3.5 text-primary" aria-hidden="true" />
                        <span>Synced across desktop &amp; mobile workspace</span>
                      </span>
                      <span className="font-mono tabular-nums">
                        {activeStageIdx + 1} / {TOUR_STAGES.length}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
