"use client";

import Link from "next/link";
import { ArrowUpRight, CheckCircle2, CreditCard, Info } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { SettingsPanelHead } from "@/components/settings/settings-panel-head";
import {
  BILLING_TRANSPARENCY,
  formatInr,
  PRICING_PLANS,
} from "@/lib/commercial/plans";
import { cn } from "@/lib/utils";

/**
 * Sandbox Billing & Entitlements overview inside Workspace Settings.
 * Displays provisional Zest INR plans without enabling live card/UPI charges.
 */
export function BillingPanel() {
  return (
    <section className="max-w-3xl space-y-6">
      <SettingsPanelHead
        title="Plan & billing (sandbox preview)"
        description="Review Zest workspace tiers, resource limits, and direct Meta messaging charge separation. Live payment collection is not active in development."
      />

      <div className="flex items-start gap-3 rounded-xl border border-warning/30 bg-warning/10 p-4 text-xs leading-relaxed text-foreground">
        <Info className="mt-0.5 size-4 shrink-0 text-status-warning" aria-hidden="true" />
        <div>
          <p className="font-semibold">Validation &amp; Sandbox Mode</p>
          <p className="mt-1 text-text-secondary">{BILLING_TRANSPARENCY.billingStatus}</p>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {PRICING_PLANS.map((plan) => (
          <div
            key={plan.id}
            className="flex flex-col justify-between rounded-xl border border-border bg-surface p-4"
          >
            <div>
              <div className="flex items-center justify-between">
                <p className="font-display text-base font-semibold text-foreground">
                  {plan.name}
                </p>
                <Badge variant={plan.highlighted ? "default" : "outline"} className="tabular-nums">
                  {formatInr(plan.monthlyPriceInr)}/mo
                </Badge>
              </div>
              <p className="mt-1 text-xs text-text-secondary">{plan.tagline}</p>
              <ul className="mt-3 space-y-1.5 text-xs text-text-secondary">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-status-good" aria-hidden="true" />
                  <span>
                    {plan.seats} seats · {plan.maxContacts.toLocaleString("en-IN")} contacts ·{" "}
                    {plan.activeAutomations} automations
                  </span>
                </li>
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-border bg-surface p-4 text-xs leading-relaxed text-text-secondary">
        <p className="flex items-center gap-2 font-semibold text-foreground">
          <CreditCard className="size-4 text-primary" aria-hidden="true" />
          <span>WhatsApp Messaging &amp; Optional AI Costs</span>
        </p>
        <p className="mt-2">{BILLING_TRANSPARENCY.metaCharges}</p>
        <p className="mt-2">{BILLING_TRANSPARENCY.aiCharges}</p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Link href="/pricing" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}>
          <span>Open pricing calculator</span>
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Link>
        <Link href="/help" className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}>
          Help &amp; setup docs
        </Link>
      </div>
    </section>
  );
}
