"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, Clock, LayoutTemplate } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { getSessionWindowState } from "@/lib/inbox/thread-helpers";

interface SessionWindowBarProps {
  lastCustomerMessageAt: string | null | undefined;
  onOpenTemplates: () => void;
  readOnly?: boolean;
}

/**
 * Sticky 24-hour customer service window strip above the composer.
 * Shifts progress bar from accent (>6h) → warning (6h–1h) → danger (<1h).
 * When expired, surfaces the primary "Send template" CTA.
 */
export function SessionWindowBar({
  lastCustomerMessageAt,
  onOpenTemplates,
  readOnly = false,
}: SessionWindowBarProps) {
  const tTimer = useTranslations("Inbox.sessionTimer");
  const tComposer = useTranslations("Inbox.composer");
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const state = getSessionWindowState(lastCustomerMessageAt, nowMs);

  const label = !state.hasCustomerMessage
    ? tTimer("noCustomerMessages")
    : state.expired
      ? tTimer("expired")
      : state.hoursLeft >= 1
        ? tTimer("xhRemaining", { hours: state.hoursLeft })
        : tTimer("xmRemaining", { minutes: Math.max(1, state.minutesLeft) });

  const barToneClass =
    state.tone === "accent"
      ? "bg-primary"
      : state.tone === "warning"
        ? "bg-warning"
        : "bg-danger";

  const textToneClass =
    state.tone === "accent"
      ? "text-text-secondary"
      : state.tone === "warning"
        ? "text-warning"
        : "text-danger";

  if (state.expired) {
    return (
      <div className="border-t border-border bg-surface px-3 py-2 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-sm border border-warning/30 bg-warning/10 px-3 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <AlertTriangle
              className="size-4 shrink-0 text-warning"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <div className="min-w-0">
              <p className="text-xs font-medium text-foreground">
                {tComposer("sessionExpiredHint")}
              </p>
              <p className="text-[11px] text-text-secondary">{label}</p>
            </div>
          </div>
          <Button
            size="sm"
            disabled={readOnly}
            onClick={onOpenTemplates}
            className="shrink-0"
          >
            <LayoutTemplate className="size-3.5" strokeWidth={1.5} />
            {tComposer("sendTemplate")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="border-t border-border bg-surface/95 px-3 py-1.5 backdrop-blur-xs sm:px-4">
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <span className="flex items-center gap-1.5 text-text-secondary">
          <Clock className="size-3 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span>{tTimer("windowLabel")}</span>
        </span>
        <span className={cn("font-medium tabular-nums", textToneClass)}>
          {label}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={tTimer("windowLabel")}
        aria-valuenow={Math.round(state.progressPct)}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-1 h-1 w-full overflow-hidden rounded-full bg-surface-muted"
      >
        <div
          className={cn(
            "h-full rounded-full transition-[width,background-color] duration-300",
            barToneClass,
          )}
          style={{ width: `${state.progressPct}%` }}
        />
      </div>
    </div>
  );
}
