"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  CalendarClock,
  CheckCheck,
  CheckCircle2,
  Inbox,
  Kanban,
  MessageCircle,
  Pause,
  Play,
  Sparkles,
  UserPlus,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { useLandingSession } from "@/hooks/use-landing-session";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";
import { TRANSITION, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface JourneyStep {
  id: number;
  label: string;
  caption: string;
  assignee: string;
  stage: string;
  pipelineTotal: string;
  followUp: string;
  badgeTone: "zest" | "good" | "muted";
}

const JOURNEY_STEPS: readonly JourneyStep[] = [
  {
    id: 1,
    label: "1. New enquiry arrives",
    caption: "Rohan sends a WhatsApp message asking about 3BHK pricing.",
    assignee: "Unassigned",
    stage: "Incoming",
    pipelineTotal: "₹0",
    followUp: "Waiting on team",
    badgeTone: "zest",
  },
  {
    id: 2,
    label: "2. Opens in shared inbox",
    caption: "Every agent sees the live thread with a 24-hour reply timer.",
    assignee: "Inbox Queue",
    stage: "New Enquiry",
    pipelineTotal: "₹0",
    followUp: "23h 59m left to reply",
    badgeTone: "muted",
  },
  {
    id: 3,
    label: "3. Contact saved automatically",
    caption: "Phone number, city tag, and source details stay attached to Rohan.",
    assignee: "Inbox Queue",
    stage: "New Enquiry",
    pipelineTotal: "₹0",
    followUp: "Tag: Whitefield · 3BHK",
    badgeTone: "muted",
  },
  {
    id: 4,
    label: "4. Sales rep assigned",
    caption: "Assigned to Ananya (South Bengaluru specialist) with private notes.",
    assignee: "Ananya Kapoor",
    stage: "Assigned",
    pipelineTotal: "₹0",
    followUp: "Ananya replied with floor plans",
    badgeTone: "zest",
  },
  {
    id: 5,
    label: "5. Enters sales pipeline",
    caption: "Deal card added to your visual pipeline so nothing gets buried in chats.",
    assignee: "Ananya Kapoor",
    stage: "Qualified Lead",
    pipelineTotal: "₹1,45,00,000",
    followUp: "Budget confirmed: ₹1.45 Cr",
    badgeTone: "zest",
  },
  {
    id: 6,
    label: "6. Follow-up scheduled",
    caption: "Saturday 11 AM site-visit reminder lined up right inside Zest.",
    assignee: "Ananya Kapoor",
    stage: "Site Visit",
    pipelineTotal: "₹1,45,00,000",
    followUp: "Reminder: Sat 11:00 AM",
    badgeTone: "muted",
  },
  {
    id: 7,
    label: "7. Deal moves stages",
    caption: "Negotiation completed cleanly—team and manager view updated instantly.",
    assignee: "Ananya Kapoor",
    stage: "Negotiation",
    pipelineTotal: "₹1,45,00,000",
    followUp: "Token terms reviewed",
    badgeTone: "zest",
  },
  {
    id: 8,
    label: "8. Closed customer outcome",
    caption: "Deal marked won. Full history stays searchable for post-sale support.",
    assignee: "Ananya Kapoor",
    stage: "Converted Customer",
    pipelineTotal: "₹1,45,00,000 Won",
    followUp: "Onboarding welcome sent",
    badgeTone: "good",
  },
] as const;

export function HeroJourneyShowcase() {
  const reducedMotion = useReducedMotion();
  const { isAuthenticated } = useLandingSession();
  const authCta = resolveLandingAuthCta(isAuthenticated);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (reducedMotion || !playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % JOURNEY_STEPS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [playing, reducedMotion]);

  const active = JOURNEY_STEPS[stepIdx];

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:grid-cols-[1.05fr_1fr] lg:px-8">
        {/* Left editorial column */}
        <div>
          <Badge variant="default" className="mb-5 gap-1.5 px-3 py-1 text-xs">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            <span>Built on official WhatsApp Cloud API</span>
          </Badge>

          <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]">
            Every conversation is an opportunity.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg">
            Bring your WhatsApp enquiries, customer relationships, team follow-ups, and visual sales
            pipeline into one calm workspace built for fast-moving businesses.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {authCta.mode === "signedIn" ? (
              <>
                <Link
                  href="/dashboard"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "min-h-[46px] gap-2 px-5 text-sm",
                  )}
                >
                  <span>Open dashboard</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/demo"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "min-h-[46px] px-5 text-sm",
                  )}
                >
                  Explore interactive demo
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/demo"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "min-h-[46px] gap-2 px-5 text-sm",
                  )}
                >
                  <span>Explore interactive demo</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/signup"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "min-h-[46px] px-5 text-sm",
                  )}
                >
                  Start free workspace
                </Link>
              </>
            )}
          </div>

          <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6 text-xs">
            <div>
              <p className="font-semibold text-foreground tabular-nums">Plans from ₹299</p>
              <p className="mt-0.5 text-text-secondary">Zero Meta message markup</p>
            </div>
            <div>
              <p className="font-semibold text-foreground">Shared team desk</p>
              <p className="mt-0.5 text-text-secondary">No phone handoffs</p>
            </div>
            <div>
              <p className="font-semibold text-foreground">Ready in minutes</p>
              <p className="mt-0.5 text-text-secondary">Interactive sandbox included</p>
            </div>
          </div>
        </div>

        {/* Right live interactive customer-journey card */}
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-soft-2 sm:p-5">
          {/* Header strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-medium text-text-secondary">
                <Sparkles className="size-3 text-primary" aria-hidden="true" />
                Interactive journey preview (sample data)
              </span>
            </div>

            {!reducedMotion ? (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause guided journey" : "Play guided journey"}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-xs font-medium text-text-secondary transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
              >
                {playing ? (
                  <>
                    <Pause className="size-3" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="size-3" aria-hidden="true" />
                    <span>Play</span>
                  </>
                )}
              </button>
            ) : null}
          </div>

          {/* 8-step clickable timeline pills */}
          <div
            role="tablist"
            aria-label="8-step enquiry workflow"
            className="mt-3 grid grid-cols-4 gap-1.5 sm:grid-cols-8"
          >
            {JOURNEY_STEPS.map((s, idx) => (
              <button
                key={s.id}
                role="tab"
                type="button"
                aria-selected={idx === stepIdx}
                aria-label={s.label}
                onClick={() => {
                  setStepIdx(idx);
                  setPlaying(false);
                }}
                className={cn(
                  "flex min-h-[36px] items-center justify-center rounded-md border text-xs font-semibold tabular-nums transition-colors focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none",
                  idx === stepIdx
                    ? "border-primary bg-primary text-primary-foreground"
                    : idx < stepIdx
                      ? "border-primary/25 bg-primary-soft text-primary"
                      : "border-border bg-background text-text-secondary hover:bg-surface-muted",
                )}
              >
                0{s.id}
              </button>
            ))}
          </div>

          {/* Synchronized step visual card */}
          <div className="mt-4 min-h-[290px] rounded-xl border border-border bg-background p-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={TRANSITION.fast}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground">{active.label}</p>
                  <Badge
                    variant={
                      active.badgeTone === "good"
                        ? "success"
                        : active.badgeTone === "zest"
                          ? "default"
                          : "outline"
                    }
                  >
                    {active.stage}
                  </Badge>
                </div>

                <p className="text-xs leading-relaxed text-text-secondary">{active.caption}</p>

                {/* Simulated customer chat bubble */}
                <div className="space-y-2 rounded-lg border border-border bg-surface p-3.5">
                  <div className="flex items-start gap-2.5">
                    <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-muted text-xs font-semibold text-foreground">
                      RD
                    </span>
                    <div className="flex-1 rounded-lg bg-surface-muted px-3 py-2 text-xs text-foreground">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold">Rohan Deshmukh</span>
                        <span className="inline-flex items-center gap-1 text-[10px] text-status-good">
                          <MessageCircle className="size-3" aria-hidden="true" />
                          WhatsApp
                        </span>
                      </div>
                      <p className="mt-1 text-text-secondary">
                        Hi, looking for a 3BHK near Whitefield — can we schedule a visit this week?
                      </p>
                    </div>
                  </div>

                  {stepIdx >= 3 ? (
                    <div className="ml-8 rounded-lg bg-primary-soft px-3 py-2 text-xs text-foreground">
                      <p>
                        Hi Rohan, Ananya here! Sharing the 3BHK brochure &amp; locking your site
                        visit slot.
                      </p>
                      <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-text-secondary">
                        <span>Sent via Zest</span>
                        <CheckCheck className="size-3.5 text-status-good" aria-hidden="true" />
                      </div>
                    </div>
                  ) : null}
                </div>

                {/* Linked CRM record summary updating live */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg border border-border bg-surface p-2.5">
                    <div className="flex items-center gap-1 text-[11px] text-text-tertiary">
                      {stepIdx >= 3 ? (
                        <UserPlus className="size-3 text-primary" aria-hidden="true" />
                      ) : (
                        <Inbox className="size-3" aria-hidden="true" />
                      )}
                      <span>Owner</span>
                    </div>
                    <p className="mt-1 truncate text-xs font-semibold text-foreground">
                      {active.assignee}
                    </p>
                  </div>

                  <div className="rounded-lg border border-border bg-surface p-2.5">
                    <div className="flex items-center gap-1 text-[11px] text-text-tertiary">
                      <Kanban className="size-3 text-primary" aria-hidden="true" />
                      <span>Pipeline</span>
                    </div>
                    <p className="mt-1 truncate text-xs font-semibold text-foreground tabular-nums">
                      {active.pipelineTotal}
                    </p>
                  </div>

                  <div className="rounded-lg border border-border bg-surface p-2.5">
                    <div className="flex items-center gap-1 text-[11px] text-text-tertiary">
                      {stepIdx === 7 ? (
                        <CheckCircle2 className="size-3 text-status-good" aria-hidden="true" />
                      ) : (
                        <CalendarClock className="size-3 text-primary" aria-hidden="true" />
                      )}
                      <span>Next Action</span>
                    </div>
                    <p className="mt-1 truncate text-xs font-medium text-foreground">
                      {active.followUp}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
