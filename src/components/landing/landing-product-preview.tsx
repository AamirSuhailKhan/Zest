"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Bot,
  CheckCheck,
  Clock,
  GitBranch,
  Inbox,
  Kanban,
  Send,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Badge } from "@/components/ui/badge";
import { BRAND } from "@/lib/brand";
import {
  getNextPreviewTab,
  PREVIEW_TABS,
  type PreviewTab,
} from "@/lib/landing/helpers";
import { SPRING, TRANSITION, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

const TAB_ICONS: Record<PreviewTab, typeof Inbox> = {
  inbox: Inbox,
  pipeline: Kanban,
  automation: GitBranch,
  ai: Sparkles,
};

export function LandingProductPreview() {
  const t = useTranslations("Landing.preview");
  const reducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<PreviewTab>("inbox");
  const tabRefs = useRef<Partial<Record<PreviewTab, HTMLButtonElement | null>>>({});

  const selectTabWithFocus = (next: PreviewTab) => {
    setActiveTab(next);
    tabRefs.current[next]?.focus();
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectTabWithFocus(getNextPreviewTab(activeTab, "next"));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectTabWithFocus(getNextPreviewTab(activeTab, "prev"));
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTabWithFocus(PREVIEW_TABS[0]);
    } else if (e.key === "End") {
      e.preventDefault();
      selectTabWithFocus(PREVIEW_TABS[PREVIEW_TABS.length - 1]);
    }
  };

  return (
    <div className="rounded-xl border border-border bg-surface shadow-soft-2 overflow-hidden">
      {/* Window chrome bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface-muted/60 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
          </div>
          <span className="ml-1 text-xs font-medium text-text-secondary">
            {t("windowTitle", { brand: BRAND.name })}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-medium text-primary">
          <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
          <span>{t("liveLabel")}</span>
        </div>
      </div>

      {/* View switcher */}
      <div className="border-b border-border bg-background/60 px-3 py-2 sm:px-4">
        <div
          role="tablist"
          aria-label={t("tablistLabel")}
          className="flex flex-wrap items-center gap-1"
        >
          {PREVIEW_TABS.map((tab) => {
            const Icon = TAB_ICONS[tab];
            const selected = activeTab === tab;
            return (
              <button
                key={tab}
                ref={(el) => {
                  tabRefs.current[tab] = el;
                }}
                id={`preview-tab-${tab}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={`preview-panel-${tab}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab)}
                onKeyDown={handleTabKeyDown}
                className={cn(
                  "relative inline-flex min-h-[44px] items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none sm:min-h-[34px]",
                  selected
                    ? "text-primary"
                    : "text-text-secondary hover:bg-surface-muted hover:text-foreground",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "landing-preview-tab"}
                    transition={reducedMotion ? { duration: 0 } : SPRING.snappy}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-sm bg-primary-soft"
                  />
                ) : null}
                <Icon className="relative z-10 size-3.5" strokeWidth={1.6} aria-hidden="true" />
                <span className="relative z-10">{t(`tabs.${tab}`)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive workspace stage — fixed minimum height prevents CLS when switching tabs */}
      <div
        id={`preview-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`preview-tab-${activeTab}`}
        className="min-h-[356px] bg-background/40 p-3 sm:p-4"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={reducedMotion ? TRANSITION.instant : TRANSITION.fast}
            className="h-full"
          >
            {activeTab === "inbox" ? <InboxPreview t={t} /> : null}
            {activeTab === "pipeline" ? <PipelinePreview t={t} /> : null}
            {activeTab === "automation" ? <AutomationPreview t={t} /> : null}
            {activeTab === "ai" ? <AiPreview t={t} /> : null}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

type PreviewTranslator = ReturnType<typeof useTranslations<"Landing.preview">>;

function InboxPreview({ t }: { t: PreviewTranslator }) {
  return (
    <div className="grid gap-3 rounded-lg border border-border bg-surface overflow-hidden md:grid-cols-[240px_1fr]">
      {/* Left list */}
      <div className="hidden border-r border-border bg-background/40 md:flex md:flex-col">
        <div className="border-b border-border px-3.5 py-2.5 text-xs font-semibold text-foreground tabular-nums">
          {t("inbox.listHeader")}
        </div>
        <div className="divide-y divide-border/70 text-left">
          <div className="relative bg-primary-soft/80 px-3.5 py-3">
            <span className="absolute inset-y-0 left-0 w-0.5 bg-primary" aria-hidden="true" />
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-xs font-semibold text-foreground">
                {t("inbox.contactOne")}
              </span>
              <span className="text-[11px] font-medium text-text-primary tabular-nums">
                {t("inbox.timeOne")}
              </span>
            </div>
            <div className="mt-1 flex items-center justify-between gap-2">
              <p className="truncate text-xs text-text-secondary">{t("inbox.msgOne")}</p>
              <span className="inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground tabular-nums">
                2
              </span>
            </div>
          </div>

          <div className="px-3.5 py-3">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-xs font-medium text-foreground">
                {t("inbox.contactTwo")}
              </span>
              <span className="text-[11px] text-text-tertiary tabular-nums">
                {t("inbox.timeTwo")}
              </span>
            </div>
            <p className="mt-1 truncate text-xs text-text-tertiary">{t("inbox.msgTwo")}</p>
          </div>

          <div className="px-3.5 py-3">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-xs font-medium text-foreground">
                {t("inbox.contactThree")}
              </span>
              <span className="text-[11px] text-text-tertiary tabular-nums">
                {t("inbox.timeThree")}
              </span>
            </div>
            <p className="mt-1 truncate text-xs text-text-tertiary">{t("inbox.msgThree")}</p>
          </div>
        </div>
      </div>

      {/* Active thread */}
      <div className="flex flex-col justify-between bg-surface">
        <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2.5">
          <div>
            <p className="text-xs font-semibold text-foreground">{t("inbox.contactOne")}</p>
            <p className="text-[11px] text-text-tertiary tabular-nums">
              {t("inbox.threadPhone")}
            </p>
          </div>
          <Badge variant="default" className="gap-1 text-[11px]">
            <Clock className="size-3" aria-hidden="true" />
            <span>{t("inbox.windowRemaining")}</span>
          </Badge>
        </div>

        <div className="space-y-3 p-4 text-left text-xs">
          <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-surface-muted px-3.5 py-2.5 text-foreground sm:max-w-[75%]">
            <p>{t("inbox.customerMsg")}</p>
            <p className="mt-1 text-[10px] text-text-tertiary tabular-nums">
              {t("inbox.msgTime")}
            </p>
          </div>

          <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-primary-soft px-3.5 py-2.5 text-foreground sm:max-w-[75%]">
            <p>{t("inbox.agentMsg")}</p>
            <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-text-secondary tabular-nums">
              <span>{t("inbox.msgTime")}</span>
              <CheckCheck className="size-3.5 text-primary" aria-hidden="true" />
            </div>
          </div>

          <div className="rounded-lg border border-dashed border-primary/40 bg-primary-soft/50 px-3.5 py-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-primary">
                <Sparkles className="size-3" aria-hidden="true" />
                {t("inbox.ghostLabel")}
              </span>
              <span className="rounded-sm border border-border bg-surface px-1.5 py-0.5 text-[10px] font-medium text-text-secondary">
                {t("inbox.ghostHint")}
              </span>
            </div>
            <p className="mt-1 text-xs text-text-primary">{t("inbox.ghostText")}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-border bg-background/40 px-4 py-2.5">
          <span className="text-xs text-text-tertiary">{t("inbox.composerPlaceholder")}</span>
          <span className="inline-flex size-7 items-center justify-center rounded-sm bg-primary text-primary-foreground">
            <Send className="size-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
}

function PipelinePreview({ t }: { t: PreviewTranslator }) {
  const columns = [
    {
      stage: t("pipeline.stageOne"),
      summary: t("pipeline.stageOneCount"),
      title: t("pipeline.dealOneTitle"),
      owner: t("pipeline.dealOneOwner"),
      highlight: false,
    },
    {
      stage: t("pipeline.stageTwo"),
      summary: t("pipeline.stageTwoCount"),
      title: t("pipeline.dealTwoTitle"),
      owner: t("pipeline.dealTwoOwner"),
      highlight: false,
    },
    {
      stage: t("pipeline.stageThree"),
      summary: t("pipeline.stageThreeCount"),
      title: t("pipeline.dealThreeTitle"),
      owner: t("pipeline.dealThreeOwner"),
      highlight: true,
    },
  ];

  return (
    <div className="grid gap-3 md:grid-cols-3">
      {columns.map((col) => (
        <div
          key={col.stage}
          className={cn(
            "flex flex-col gap-2.5 rounded-lg border p-3.5 text-left",
            col.highlight
              ? "border-primary/30 bg-primary-soft/35"
              : "border-border bg-surface",
          )}
        >
          <div className="flex items-center justify-between gap-2 border-b border-border/70 pb-2">
            <span className="text-xs font-semibold text-foreground">{col.stage}</span>
            <span className="text-[11px] font-medium text-text-secondary tabular-nums">
              {col.summary}
            </span>
          </div>

          <div className="rounded-md border border-border bg-surface p-3 shadow-soft-1">
            <p className="text-xs font-medium text-foreground">{col.title}</p>
            <p className="mt-2 text-[11px] text-text-secondary">{col.owner}</p>
          </div>

          <div className="rounded-md border border-dashed border-border/80 bg-surface-muted/40 p-3">
            <div className="h-2.5 w-2/3 rounded bg-border/60" />
            <div className="mt-2 h-2 w-1/2 rounded bg-border/40" />
          </div>
        </div>
      ))}
    </div>
  );
}

function AutomationPreview({ t }: { t: PreviewTranslator }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      <div className="flex flex-col justify-between rounded-lg border border-border bg-surface p-4 text-left">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-foreground">
              {t("automation.broadcastTitle")}
            </p>
            <Badge variant="outline" className="tabular-nums">
              {t("automation.broadcastRecipients")}
            </Badge>
          </div>

          <div className="mt-4 flex h-2.5 overflow-hidden rounded-full bg-surface-muted">
            <div className="w-[74%] bg-primary" />
            <div className="w-[22%] bg-success" />
            <div className="w-[4%] bg-border" />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-3 text-xs tabular-nums">
          <div className="flex items-center gap-1.5 text-text-secondary">
            <span className="size-2 rounded-full bg-border" aria-hidden="true" />
            <span>{t("automation.sent")}</span>
          </div>
          <div className="flex items-center gap-1.5 text-text-secondary">
            <span className="size-2 rounded-full bg-success" aria-hidden="true" />
            <span>{t("automation.delivered")}</span>
          </div>
          <div className="flex items-center gap-1.5 font-medium text-primary">
            <span className="size-2 rounded-full bg-primary" aria-hidden="true" />
            <span>{t("automation.read")}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-lg border border-border bg-surface p-4 text-left">
        <p className="text-xs font-semibold text-foreground">{t("automation.flowTitle")}</p>
        <div className="mt-4 flex flex-col gap-2">
          <div className="rounded-md border border-primary/30 bg-primary-soft/60 px-3 py-2 text-xs font-medium text-foreground">
            {t("automation.nodeTrigger")}
          </div>
          <div className="mx-auto h-3 w-px bg-border" aria-hidden="true" />
          <div className="rounded-md border border-border bg-surface-muted px-3 py-2 text-xs font-medium text-foreground">
            {t("automation.nodeCondition")}
          </div>
          <div className="mx-auto h-3 w-px bg-border" aria-hidden="true" />
          <div className="rounded-md border border-border bg-surface px-3 py-2 text-xs font-medium text-primary shadow-soft-1">
            {t("automation.nodeAction")}
          </div>
        </div>
      </div>
    </div>
  );
}

function AiPreview({ t }: { t: PreviewTranslator }) {
  return (
    <div className="grid gap-3 md:grid-cols-[1fr_240px]">
      <div className="flex flex-col justify-between rounded-lg border border-border bg-surface p-4 text-left">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="default" className="gap-1">
              <Bot className="size-3" aria-hidden="true" />
              <span>{t("ai.badge")}</span>
            </Badge>
            <span className="font-mono text-[11px] text-text-tertiary">{t("ai.source")}</span>
          </div>

          <p className="mt-4 text-xs font-semibold text-foreground">{t("ai.draftHeader")}</p>
          <p className="mt-2 rounded-lg border border-primary/25 bg-primary-soft/50 p-3 text-xs leading-relaxed text-foreground">
            {t("ai.draftBody")}
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-amber-700 dark:text-amber-300">
          <UserCheck className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{t("ai.handoffNote")}</span>
        </div>
      </div>

      <div className="flex flex-col justify-center rounded-lg border border-border bg-surface p-5 text-left">
        <p className="text-xs font-medium text-text-secondary">{t("ai.metricLabel")}</p>
        <p className="mt-2 text-3xl font-semibold tracking-tight text-foreground tabular-nums">
          {t("ai.metricValue")}
        </p>
      </div>
    </div>
  );
}
