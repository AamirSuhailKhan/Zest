"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  Check,
  Info,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { NumberTicker } from "@/components/ui/number-ticker";
import {
  BILLING_TRANSPARENCY,
  CONCIERGE_SETUP_ADDON,
  PLAN_DEFAULTS,
  formatInr,
  getPlanPriceInr,
  PRICING_PLANS,
  recommendPlan,
} from "@/lib/commercial/plans";
import { EASING, SPRING, getStaggerDelay, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function PricingClient() {
  const reducedMotion = useReducedMotion();
  const [interval, setInterval] = useState<"monthly" | "annual">("monthly");
  const [seats, setSeats] = useState(4);
  const [contacts, setContacts] = useState(2500);

  const recommended = recommendPlan({ seats, contacts });
  const recommendedPrice = getPlanPriceInr(recommended, interval);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <Badge className="mb-4 border-[#FDE047] bg-[#FEF9C3] font-mono text-[#0E1116]">
          Simple INR Plans
        </Badge>
        <h1 className="font-display text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
          Simple workspace pricing. Zero Meta message markups.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
          Pay Zest one transparent workspace subscription starting at{" "}
          {formatInr(PRICING_PLANS[0].monthlyPriceInr)}/month. Connect your own
          WhatsApp Cloud API credentials and pay Meta directly at official rates.
        </p>

        {/* Monthly / Annual switch */}
        <div
          role="group"
          aria-label="Billing interval"
          className="mt-8 inline-flex rounded-xl border border-border bg-surface p-1 shadow-soft-1"
        >
          {(
            [
              { id: "monthly", label: "Monthly" },
              { id: "annual", label: `Annual (Save ${PLAN_DEFAULTS.annualDiscountPct}%)` },
            ] as const
          ).map((option) => {
            const active = interval === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setInterval(option.id)}
                className={cn(
                  "relative min-h-[40px] rounded-lg px-4 text-xs font-semibold transition-colors",
                  active ? "text-primary-foreground" : "text-text-secondary hover:text-foreground",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "pricing-interval-pill"}
                    transition={SPRING.snappy}
                    className="absolute inset-0 rounded-lg bg-primary"
                  />
                ) : null}
                <span className="relative z-10">{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Sandbox Notice */}
      <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#FDE047] bg-[#FEF9C3] px-4 py-3 text-xs leading-relaxed text-[#0E1116]">
        <Info className="mt-0.5 size-4 shrink-0 text-[#0E1116]" aria-hidden="true" />
        <p>
          {BILLING_TRANSPARENCY.billingStatus}{" "}
          Explore our <Link href="/demo" className="font-semibold text-[#0369A1] underline">Product Tour</Link> or create a local workspace free during setup.
        </p>
      </div>

      {/* Pricing cards grid */}
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {PRICING_PLANS.map((plan, planIdx) => {
          const price = getPlanPriceInr(plan, interval);
          const isRec = plan.id === recommended.id;

          return (
            <motion.div
              key={plan.id}
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={reducedMotion ? undefined : { y: -3 }}
              transition={{
                duration: 0.3,
                delay: getStaggerDelay(planIdx, reducedMotion),
                ease: EASING.emphasizedOut,
              }}
              className={cn(
                "flex flex-col justify-between rounded-2xl border bg-surface p-6 transition-colors",
                plan.highlighted
                  ? "border-[#FACC15] shadow-soft-2 ring-1 ring-[#FDE047]"
                  : isRec
                    ? "border-[#38BDF8]"
                    : "border-border",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    {plan.name}
                  </h2>
                  {plan.highlighted ? (
                    <Badge className="border-[#EAB308] bg-[#FACC15] font-mono text-[#0E1116]">
                      Popular
                    </Badge>
                  ) : null}
                </div>
                <p className="mt-2 min-h-[40px] text-xs leading-relaxed text-text-secondary">
                  {plan.tagline}
                </p>

                <div className="mt-5 border-b border-border pb-5">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-3xl font-semibold text-foreground tabular-nums">
                      <NumberTicker value={price} duration={0.4} format={formatInr} />
                    </span>
                    <span className="text-xs text-text-secondary">/ month</span>
                  </div>
                  <p className="mt-1 text-[11px] text-text-tertiary">
                    {interval === "annual"
                      ? `Billed annually (${formatInr(price * 12)}/yr + GST)`
                      : "Excludes applicable GST & Meta fees"}
                  </p>
                </div>

                {/* Key caps */}
                <dl className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-surface-muted/60 p-3 text-[11px] tabular-nums">
                  <div>
                    <dt className="text-text-tertiary">Team seats</dt>
                    <dd className="font-semibold text-foreground">{plan.seats} users</dd>
                  </div>
                  <div>
                    <dt className="text-text-tertiary">Contacts</dt>
                    <dd className="font-semibold text-foreground">
                      {plan.maxContacts.toLocaleString("en-IN")}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-text-tertiary">WABAs</dt>
                    <dd className="font-semibold text-foreground">{plan.whatsappNumbers} number{plan.whatsappNumbers > 1 ? "s" : ""}</dd>
                  </div>
                  <div>
                    <dt className="text-text-tertiary">Active flows</dt>
                    <dd className="font-semibold text-foreground">
                      {plan.activeFlows === -1 ? "Unlimited" : plan.activeFlows}
                    </dd>
                  </div>
                </dl>

                <ul className="mt-5 space-y-2.5 text-xs text-text-secondary">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-status-good" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {plan.caveats?.length ? (
                  <div className="mt-4 space-y-1.5 rounded-lg border border-border bg-background p-2.5 text-[11px] text-text-tertiary">
                    {plan.caveats.map((c) => (
                      <p key={c} className="flex items-start gap-1.5">
                        <AlertCircle className="mt-0.5 size-3 shrink-0 text-status-warning" aria-hidden="true" />
                        <span>{c}</span>
                      </p>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="mt-6 pt-4">
                <Link
                  href="/signup"
                  className={cn(
                    plan.highlighted
                      ? "inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full bg-[#FACC15] text-xs font-bold text-[#0E1116] ring-1 ring-[#EAB308] transition-colors hover:bg-[#EAB308]"
                      : cn(
                          buttonVariants({ variant: "outline" }),
                          "min-h-[44px] w-full justify-center gap-1.5 rounded-full text-xs font-semibold",
                        ),
                  )}
                >
                  <span>Start {plan.name} setup</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Interactive Team & Contact Estimator */}
      <section className="mt-14 rounded-2xl border border-border bg-surface p-6 shadow-soft-1 sm:p-8">
        <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.9fr]">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-primary uppercase">
              <Calculator className="size-4" aria-hidden="true" />
              <span>Workspace Plan Estimator</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-semibold text-foreground">
              Estimate your Zest tier by team size &amp; contact list
            </h2>

            <div className="mt-6 space-y-5">
              <div>
                <div className="flex justify-between text-xs font-medium">
                  <label htmlFor="calc-seats" className="text-foreground">
                    Team members needing inbox / CRM access
                  </label>
                  <span className="font-mono font-semibold text-primary tabular-nums">
                    {seats} seats
                  </span>
                </div>
                <input
                  id="calc-seats"
                  type="range"
                  min={1}
                  max={25}
                  value={seats}
                  onChange={(e) => setSeats(Number(e.target.value))}
                  className="mt-2 w-full accent-[var(--primary)]"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium">
                  <label htmlFor="calc-contacts" className="text-foreground">
                    Stored business contacts
                  </label>
                  <span className="font-mono font-semibold text-primary tabular-nums">
                    {contacts.toLocaleString("en-IN")} contacts
                  </span>
                </div>
                <input
                  id="calc-contacts"
                  type="range"
                  min={500}
                  max={50000}
                  step={500}
                  value={contacts}
                  onChange={(e) => setContacts(Number(e.target.value))}
                  className="mt-2 w-full accent-[var(--primary)]"
                />
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-primary/25 bg-primary-soft/40 p-6">
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              Recommended Tier
            </p>
            <div className="mt-2 flex items-baseline justify-between gap-2">
              <h3 className="font-display text-2xl font-semibold text-foreground">
                {recommended.name}
              </h3>
              <p className="font-mono text-2xl font-semibold text-foreground tabular-nums">
                <NumberTicker value={recommendedPrice} duration={0.35} format={formatInr} />
                <span className="text-xs font-normal text-text-secondary">/mo</span>
              </p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-text-secondary">
              Fits up to {recommended.seats} team members,{" "}
              {recommended.maxContacts.toLocaleString("en-IN")} contacts, and{" "}
              {recommended.activeFlows === -1 ? "unlimited" : recommended.activeFlows} active flows.{" "}
              Optional 1:1 setup add-on is {formatInr(CONCIERGE_SETUP_ADDON.amountInr)} (waived on Annual Growth+).
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href="/demo"
                className={cn(buttonVariants({ size: "sm" }), "min-h-[40px] gap-1.5")}
              >
                <span>Explore workspace</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/help"
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "min-h-[40px]")}
              >
                Read WhatsApp billing FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Separation & Cancellation Honesty */}
      <section className="mt-10 grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Meta WhatsApp Messaging Charges",
            body: BILLING_TRANSPARENCY.metaCharges,
          },
          {
            title: "Optional AI Provider Keys",
            body: BILLING_TRANSPARENCY.aiCharges,
          },
          {
            title: "Taxes, Data Export & Cancellation",
            body: BILLING_TRANSPARENCY.taxesAndCancellation,
          },
        ].map((card) => (
          <div key={card.title} className="rounded-xl border border-border bg-surface p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
              <span>{card.title}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-text-secondary">{card.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
