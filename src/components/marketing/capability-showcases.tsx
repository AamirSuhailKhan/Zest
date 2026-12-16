"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Bot,
  CalendarClock,
  CheckCheck,
  Clock,
  Lock,
  Megaphone,
  MessageSquare,
  Send,
  Sparkles,
  Tag,
  UserCheck,
  Zap,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type InboxFilter = "all" | "unassigned" | "waiting";

const SAMPLE_THREADS = [
  {
    id: "t1",
    name: "Kiran Furniture Mart",
    preview: "Need quote for 50 office chairs delivered to Hyderabad.",
    assignee: "Ananya",
    status: "waiting" as const,
    unread: 2,
    windowLeft: "21h 14m",
  },
  {
    id: "t2",
    name: "Siddharth Rao",
    preview: "Checking Saturday test-batch availability for NEET 2027.",
    assignee: "Unassigned",
    status: "unassigned" as const,
    unread: 1,
    windowLeft: "23h 48m",
  },
  {
    id: "t3",
    name: "Bloom Skin Studio",
    preview: "Approved invoice shared, please schedule onboarding.",
    assignee: "Vikram",
    status: "waiting" as const,
    unread: 0,
    windowLeft: "Expired · Template only",
  },
];

interface DemoDeal {
  id: string;
  name: string;
  company: string;
  valueInr: number;
  owner: string;
  stage: "new" | "qualified" | "followup" | "negotiation" | "converted";
}

const INITIAL_DEALS: DemoDeal[] = [
  {
    id: "d1",
    name: "Whitefield 3BHK Enquiry",
    company: "Rohan Deshmukh",
    valueInr: 1_45_00_000,
    owner: "Ananya",
    stage: "qualified",
  },
  {
    id: "d2",
    name: "50 Office Chairs Bulk",
    company: "Kiran Mart",
    valueInr: 3_25_000,
    owner: "Vikram",
    stage: "followup",
  },
  {
    id: "d3",
    name: "Annual Batch Seat",
    company: "Meera Nair",
    valueInr: 68_000,
    owner: "Priya",
    stage: "negotiation",
  },
  {
    id: "d4",
    name: "Clinic Retainer Package",
    company: "Apollo Dental",
    valueInr: 85_000,
    owner: "Ananya",
    stage: "new",
  },
];

const PIPELINE_STAGES: ReadonlyArray<{ id: DemoDeal["stage"]; label: string }> = [
  { id: "new", label: "New Enquiries" },
  { id: "qualified", label: "Qualified" },
  { id: "followup", label: "Follow-up" },
  { id: "negotiation", label: "Negotiation" },
  { id: "converted", label: "Converted" },
];

const WORKFLOW_NODES = [
  { label: "New WhatsApp enquiry", detail: "Inbound message from ad, QR code, or number" },
  { label: "Identify requirement", detail: "Match keywords or quick-reply button selection" },
  { label: "Assign salesperson", detail: "Route to available team member with ownership" },
  { label: "Send an eligible response", detail: "Instant reply inside the active 24h customer window" },
  { label: "Schedule follow-up", detail: "Queue approved Meta template if customer hasn't replied" },
  { label: "Update lead status", detail: "Move contact & deal card automatically in Zest" },
] as const;

export function CapabilityShowcases() {
  const [inboxFilter, setInboxFilter] = useState<InboxFilter>("all");
  const [deals, setDeals] = useState<DemoDeal[]>(INITIAL_DEALS);
  const [aiDraftEnabled, setAiDraftEnabled] = useState(true);

  const visibleThreads = SAMPLE_THREADS.filter((t) => {
    if (inboxFilter === "unassigned") return t.status === "unassigned";
    if (inboxFilter === "waiting") return t.status === "waiting";
    return true;
  });

  const advanceDealStage = (dealId: string) => {
    setDeals((prev) =>
      prev.map((d) => {
        if (d.id !== dealId) return d;
        const idx = PIPELINE_STAGES.findIndex((s) => s.id === d.stage);
        const nextStage = PIPELINE_STAGES[(idx + 1) % PIPELINE_STAGES.length].id;
        return { ...d, stage: nextStage };
      }),
    );
  };

  return (
    <div className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      {/* 1. Shared Inbox Showcase */}
      <section id="inbox-showcase" className="scroll-mt-24 grid items-center gap-8 lg:grid-cols-[0.95fr_1.2fr]">
        <div>
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            Shared Team Inbox
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-foreground">
            Answer every buyer from one calm multi-agent desk.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
            Filter unassigned messages, collaborate using private team notes, see delivery status
            ticks in real time, and watch the 24-hour customer reply timer so your team never gets
            caught off guard.
          </p>

          <ul className="mt-6 space-y-2.5 text-sm text-text-secondary">
            <li className="flex items-center gap-2.5">
              <Tag className="size-4 text-primary" aria-hidden="true" />
              <span>Tags, custom customer fields &amp; full deal link beside chat</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Lock className="size-4 text-primary" aria-hidden="true" />
              <span>Private internal notes never visible to WhatsApp contacts</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="size-4 text-primary" aria-hidden="true" />
              <span>Automatic template picker once the 24-hour window expires</span>
            </li>
          </ul>
        </div>

        {/* 3-panel miniature interactive inbox */}
        <div className="rounded-2xl border border-border bg-surface shadow-soft-2 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-muted/60 px-4 py-3">
            <span className="text-xs font-semibold text-foreground">
              Shared Inbox (Sample Preview)
            </span>
            <div className="flex gap-1">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "unassigned", label: "Unassigned" },
                  { id: "waiting", label: "Waiting reply" },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setInboxFilter(f.id)}
                  className={cn(
                    "min-h-[32px] rounded-md px-2.5 text-xs font-medium transition-colors",
                    inboxFilter === f.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-background text-text-secondary hover:text-foreground",
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-[210px_1fr_190px]">
            {/* List column */}
            <div className="divide-y divide-border border-b border-border md:border-r md:border-b-0">
              {visibleThreads.map((thread, idx) => (
                <div
                  key={thread.id}
                  className={cn(
                    "p-3 text-left",
                    idx === 0 ? "bg-primary-soft/60" : "bg-surface",
                  )}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <p className="truncate text-xs font-semibold text-foreground">{thread.name}</p>
                    {thread.unread > 0 ? (
                      <span className="inline-flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground tabular-nums">
                        {thread.unread}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 truncate text-[11px] text-text-secondary">{thread.preview}</p>
                  <p className="mt-1 text-[10px] font-medium text-text-tertiary">
                    Owner: {thread.assignee}
                  </p>
                </div>
              ))}
            </div>

            {/* Thread column */}
            <div className="flex flex-col justify-between bg-background/50 p-3.5">
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b border-border pb-2">
                  <span className="font-semibold text-foreground">Kiran Furniture Mart</span>
                  <span className="rounded-full bg-status-good/10 px-2 py-0.5 text-[10px] font-medium text-status-good">
                    21h 14m window
                  </span>
                </div>

                <div className="rounded-lg bg-surface-muted px-3 py-2 text-foreground">
                  <p>Need quote for 50 office chairs delivered to Hyderabad by Friday.</p>
                </div>

                <div className="rounded-lg border border-warning/30 bg-warning/10 px-3 py-2 text-[11px] text-foreground">
                  <span className="font-semibold">Internal note:</span> Offer 8% bulk discount tier
                  + confirm freight cost before sending PDF.
                </div>

                <div className="ml-auto max-w-[85%] rounded-lg bg-primary-soft px-3 py-2 text-foreground">
                  <p>Sharing the bulk quote &amp; dispatch timeline right now!</p>
                  <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-text-secondary">
                    <span>Read</span>
                    <CheckCheck className="size-3 text-status-good" aria-hidden="true" />
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2 text-xs text-text-tertiary">
                <span>Type a reply or /snippet...</span>
                <Send className="size-3.5 text-primary" aria-hidden="true" />
              </div>
            </div>

            {/* Contact details column */}
            <div className="border-t border-border bg-surface p-3 text-xs md:border-t-0 md:border-l">
              <p className="font-semibold text-foreground">Customer Details</p>
              <div className="mt-2.5 space-y-2 text-[11px]">
                <div>
                  <span className="text-text-tertiary">Assigned to</span>
                  <p className="font-medium text-foreground">Ananya Kapoor</p>
                </div>
                <div>
                  <span className="text-text-tertiary">Deal stage</span>
                  <p className="font-medium text-primary">Follow-up · ₹3,25,000</p>
                </div>
                <div>
                  <span className="text-text-tertiary">Tags</span>
                  <div className="mt-1 flex flex-wrap gap-1">
                    <span className="rounded bg-surface-muted px-1.5 py-0.5 text-foreground">
                      B2B Bulk
                    </span>
                    <span className="rounded bg-surface-muted px-1.5 py-0.5 text-foreground">
                      Hyderabad
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Sales CRM & Pipeline Showcase */}
      <section id="pipeline-showcase" className="scroll-mt-24 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              Interactive Sales Pipeline
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-foreground">
              Watch enquiries become revenue—click any card to advance its stage.
            </h2>
            <p className="mt-2 text-sm text-text-secondary">
              Try moving these sample deals across stages below (local demo preview only—nothing
              touches production data).
            </p>
          </div>
          <Link
            href="/demo"
            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}
          >
            <span>Open full sandbox</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-3 overflow-x-auto pb-2 md:grid-cols-5">
          {PIPELINE_STAGES.map((stage) => {
            const stageDeals = deals.filter((d) => d.stage === stage.id);
            const totalInr = stageDeals.reduce((acc, d) => acc + d.valueInr, 0);

            return (
              <div
                key={stage.id}
                className={cn(
                  "flex min-w-[210px] flex-col rounded-xl border p-3.5",
                  stage.id === "converted"
                    ? "border-status-good/30 bg-status-good/5"
                    : "border-border bg-surface",
                )}
              >
                <div className="border-b border-border pb-2.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-semibold text-foreground">{stage.label}</span>
                    <span className="rounded-full bg-surface-muted px-1.5 py-0.5 text-[10px] font-semibold text-text-secondary tabular-nums">
                      {stageDeals.length}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-xs font-semibold text-primary tabular-nums">
                    ₹{totalInr.toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="mt-3 space-y-2">
                  {stageDeals.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-border px-3 py-6 text-center text-[11px] text-text-tertiary">
                      Click a card to move it here
                    </div>
                  ) : (
                    stageDeals.map((deal) => (
                      <button
                        key={deal.id}
                        type="button"
                        onClick={() => advanceDealStage(deal.id)}
                        className="w-full rounded-lg border border-border bg-background p-3 text-left transition-colors hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                      >
                        <p className="text-xs font-semibold text-foreground">{deal.name}</p>
                        <p className="mt-0.5 text-[11px] text-text-secondary">{deal.company}</p>
                        <div className="mt-2.5 flex items-center justify-between text-[11px] tabular-nums">
                          <span className="font-mono font-semibold text-foreground">
                            ₹{deal.valueInr.toLocaleString("en-IN")}
                          </span>
                          <span className="text-primary">Next stage →</span>
                        </div>
                      </button>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Automation, Campaigns & Optional AI Showcases */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Automation */}
        <section
          id="automation-showcase"
          className="scroll-mt-24 flex flex-col justify-between rounded-2xl border border-border bg-surface p-6"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <Zap className="size-4" aria-hidden="true" />
              </span>
              <Badge variant="outline">Consent &amp; Rules</Badge>
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
              Calm, rule-based follow-ups
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-text-secondary">
              Every rule respects WhatsApp consent rules and uses pre-approved templates outside the
              24-hour service window.
            </p>

            <div className="mt-5 space-y-1.5">
              {WORKFLOW_NODES.map((node, i) => (
                <div key={node.label} className="flex items-start gap-2.5">
                  <div className="flex flex-col items-center">
                    <span className="flex size-5 items-center justify-center rounded-full bg-primary-soft text-[10px] font-bold text-primary tabular-nums">
                      {i + 1}
                    </span>
                    {i < WORKFLOW_NODES.length - 1 ? (
                      <span className="h-3.5 w-px bg-border" aria-hidden="true" />
                    ) : null}
                  </div>
                  <div className="pb-1">
                    <p className="text-xs font-semibold text-foreground">{node.label}</p>
                    <p className="text-[11px] text-text-secondary">{node.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Campaigns */}
        <section
          id="campaigns-showcase"
          className="scroll-mt-24 flex flex-col justify-between rounded-2xl border border-border bg-surface p-6"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <Megaphone className="size-4" aria-hidden="true" />
              </span>
              <Badge variant="outline">Approved Templates</Badge>
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
              Targeted broadcasts with honest pricing
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-text-secondary">
              Filter contacts by tag, preview personalized Meta templates, schedule sends, and
              inspect sent, delivered, and read counts clearly.
            </p>

            <div className="mt-5 rounded-xl border border-border bg-background p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground">Diwali Renewal Notice</span>
                <span className="font-mono text-text-secondary tabular-nums">480 contacts</span>
              </div>
              <div className="mt-3 flex h-2.5 overflow-hidden rounded-full bg-surface-muted">
                <div className="w-[72%] bg-primary" />
                <div className="w-[23%] bg-status-good" />
                <div className="w-[5%] bg-border" />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-[11px] tabular-nums">
                <div>
                  <span className="text-text-tertiary">Sent</span>
                  <p className="font-semibold text-foreground">100%</p>
                </div>
                <div>
                  <span className="text-text-tertiary">Delivered</span>
                  <p className="font-semibold text-status-good">95%</p>
                </div>
                <div>
                  <span className="text-text-tertiary">Read</span>
                  <p className="font-semibold text-primary">72%</p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 rounded-lg border border-border bg-surface-muted/50 px-3 py-2 text-[11px] leading-relaxed text-text-secondary">
            Note: Meta WhatsApp Business API delivery charges apply directly on your WABA per
            delivered template. We never add hidden markups or promise unlimited free blasts.
          </p>
        </section>

        {/* Optional AI */}
        <section
          id="ai-showcase"
          className="scroll-mt-24 flex flex-col justify-between rounded-2xl border border-border bg-surface p-6"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                <Bot className="size-4" aria-hidden="true" />
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={aiDraftEnabled}
                onClick={() => setAiDraftEnabled((v) => !v)}
                className={cn(
                  "inline-flex min-h-[30px] items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium transition-colors",
                  aiDraftEnabled
                    ? "border-primary/30 bg-primary-soft text-primary"
                    : "border-border bg-surface-muted text-text-secondary",
                )}
              >
                <Sparkles className="size-3" aria-hidden="true" />
                <span>{aiDraftEnabled ? "AI Assist: ON" : "AI Assist: OFF"}</span>
              </button>
            </div>

            <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
              Optional AI that never hijacks your customers
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-text-secondary">
              Use Zest seamlessly with zero AI required—or connect your own OpenAI/Anthropic key to
              draft helpful replies from your uploaded FAQ docs with one-click human takeover.
            </p>

            <div className="mt-5 rounded-xl border border-border bg-background p-4 text-xs">
              {aiDraftEnabled ? (
                <div className="space-y-3">
                  <div className="rounded-lg border border-dashed border-primary/40 bg-primary-soft/50 p-3">
                    <p className="font-semibold text-primary">Draft suggestion ready</p>
                    <p className="mt-1 leading-relaxed text-foreground">
                      “Weekend foundation classes run Saturday &amp; Sunday 9 AM–1 PM. Would you
                      like to book this Saturday&apos;s free demo?”
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-medium text-status-warning">
                    <UserCheck className="size-3.5" aria-hidden="true" />
                    <span>Human agent approves or takes over anytime</span>
                  </div>
                </div>
              ) : (
                <div className="space-y-2 py-3 text-text-secondary">
                  <MessageSquare className="size-4 text-foreground" aria-hidden="true" />
                  <p className="font-medium text-foreground">Pure manual &amp; template mode</p>
                  <p className="text-[11px]">
                    AI features stay cleanly disabled. Reply with saved quick-replies, templates,
                    and rule-based workflows at ₹0 AI cost.
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-[11px] text-text-tertiary">
            <CalendarClock className="size-3.5" aria-hidden="true" />
            <span>You choose per-workspace; never mandatory.</span>
          </div>
        </section>
      </div>
    </div>
  );
}
