"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, Check, Info, Plus } from "lucide-react";

import { ZestLogo } from "@/components/brand/zest-logo";
import { HeroHalftoneCanvas } from "@/components/brand/zest-graphics";
import { NumberTicker } from "@/components/ui/number-ticker";
import { useLandingSession } from "@/hooks/use-landing-session";
import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";
import {
  BILLING_TRANSPARENCY,
  PRICING_PLANS,
  formatInr,
  getPlanPriceInr,
} from "@/lib/commercial/plans";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";
import { EASING, SPRING, VIEWPORT_REVEAL, useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { INDUSTRY_SHOWCASES, VERIFIED_FAQS } from "./landing-data";

export function LandingIndustries() {
  const reducedMotion = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = INDUSTRY_SHOWCASES[selectedIdx];

  return (
    <section
      id="solutions"
      className="border-y border-[#E2E6ED] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
              Industry Solutions
            </p>
            <motion.h2
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REVEAL}
              transition={{ duration: 0.48, ease: EASING.emphasizedOut }}
              className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1116] sm:text-4xl"
            >
              Built around the way you do business.
            </motion.h2>
          </div>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:underline"
          >
            <span>Explore all solutions</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Editorial Directory + Journey Stage */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
          <div
            role="tablist"
            aria-label="Industries"
            className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {INDUSTRY_SHOWCASES.map((item, idx) => {
              const active = selectedIdx === idx;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedIdx(idx)}
                  className={cn(
                    "relative shrink-0 rounded-xl border px-4 py-3 text-left transition-colors",
                    active
                      ? "border-[#EAB308] bg-[#FEF9C3]/65 text-[#0E1116]"
                      : "border-[#E2E6ED] bg-[#F5F6F8] text-[#4B5563] hover:bg-white hover:text-[#0E1116]",
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId={reducedMotion ? undefined : "industry-bar"}
                      transition={SPRING.snappy}
                      className="hidden lg:block lg:absolute lg:top-2 lg:bottom-2 lg:left-0 lg:w-1 lg:rounded-r bg-[#FACC15]"
                    />
                  ) : null}
                  <span className="block text-sm font-semibold">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#BAE6FD] bg-[#E0F2FE]/45 p-6 sm:p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.slug}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASING.emphasizedOut }}
                className="space-y-6"
              >
                <div>
                  <span className="text-xs font-semibold text-[#0369A1]">{current.label}</span>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#0E1116]">
                    {current.headline}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {current.description}
                  </p>
                </div>

                <div className="rounded-xl border border-[#BAE6FD] bg-white p-4">
                  <span className="text-[11px] font-semibold text-[#0369A1]">
                    Sample customer enquiry
                  </span>
                  <p className="mt-1 text-sm font-medium text-[#0E1116]">
                    &ldquo;{current.sampleQuestion}&rdquo;
                  </p>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {current.steps.map((step, i) => (
                    <div
                      key={step.title}
                      className="rounded-xl border border-[#E2E6ED] bg-white p-3.5"
                    >
                      <span className="font-mono text-[11px] font-semibold text-[#0369A1]">
                        Step 0{i + 1}
                      </span>
                      <p className="mt-1 text-xs font-semibold text-[#0E1116]">{step.title}</p>
                      <p className="mt-1 text-[11px] leading-snug text-[#4B5563]">{step.note}</p>
                    </div>
                  ))}
                </div>

                <Link
                  href={`/solutions/${current.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:underline"
                >
                  <span>View {current.label.toLowerCase()} workflow</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingPricingOverview() {
  const reducedMotion = useReducedMotion();
  const [interval, setInterval] = useState<"monthly" | "annual">("monthly");

  return (
    <section
      id="pricing"
      className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
            Provisional Early-Access Pricing
          </p>
          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REVEAL}
            transition={{ duration: 0.48, ease: EASING.emphasizedOut }}
            className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1116] sm:text-4xl"
          >
            Transparent plans. Zero Meta markups.
          </motion.h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
            {BILLING_TRANSPARENCY.billingStatus} {BILLING_TRANSPARENCY.metaCharges}
          </p>
        </div>

        <div
          role="group"
          aria-label="Billing cadence"
          className="inline-flex w-fit rounded-lg border border-[#E2E6ED] bg-white p-1"
        >
          {(
            [
              { id: "monthly", label: "Monthly" },
              { id: "annual", label: "Annual (-17%)" },
            ] as const
          ).map((opt) => {
            const active = interval === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setInterval(opt.id)}
                className={cn(
                  "relative rounded-md px-3.5 py-2 text-xs font-semibold transition-colors",
                  active ? "text-[#0E1116]" : "text-[#4B5563] hover:text-[#0E1116]",
                )}
              >
                {active ? (
                  <motion.span
                    layoutId={reducedMotion ? undefined : "landing-pricing-switch"}
                    transition={SPRING.snappy}
                    className="absolute inset-0 rounded-md bg-[#FACC15]"
                  />
                ) : null}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Architectural 4-Column Comparison Hairline Grid (Zero excessive nested boxes) */}
      <div className="mt-10 grid divide-y divide-[#E2E6ED] overflow-hidden rounded-2xl border border-[#E2E6ED] bg-white md:grid-cols-2 md:divide-x lg:grid-cols-4 lg:divide-y-0">
        {PRICING_PLANS.map((plan) => {
          const price = getPlanPriceInr(plan, interval);
          return (
            <div
              key={plan.id}
              className={cn(
                "flex flex-col justify-between p-6",
                plan.highlighted ? "bg-[#FEF9C3]/35" : "bg-white",
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[#0E1116]">{plan.name}</h3>
                  {plan.highlighted ? (
                    <span className="rounded bg-[#FACC15] px-2 py-0.5 text-[10px] font-bold text-[#0E1116]">
                      Popular
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 min-h-[38px] text-xs leading-relaxed text-[#4B5563]">
                  {plan.tagline}
                </p>

                <div className="mt-5 border-b border-[#E2E6ED] pb-4">
                  <p className="font-display text-3xl font-semibold text-[#0E1116] tabular-nums">
                    <NumberTicker value={price} duration={0.4} format={formatInr} />
                    <span className="ml-1 text-xs font-normal text-[#4B5563]">/mo</span>
                  </p>
                  <p className="mt-1 text-[11px] text-[#64748B]">
                    {plan.seats} seats · {plan.maxContacts.toLocaleString("en-IN")} contacts ·{" "}
                    {plan.activeAutomations} automations
                  </p>
                </div>

                <ul className="mt-4 space-y-2 text-xs text-[#4B5563]">
                  {plan.features.slice(0, 4).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 size-3.5 shrink-0 text-[#0369A1]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4">
                <Link
                  href="/signup"
                  className={cn(
                    "inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors",
                    plan.highlighted
                      ? "border border-[#EAB308] bg-[#FACC15] text-[#0E1116] hover:bg-[#EAB308]"
                      : "border border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116] hover:bg-[#E0F2FE]/55",
                  )}
                >
                  <span>Start early access</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E2E6ED] bg-white px-5 py-3.5 text-xs text-[#4B5563]">
        <p className="flex items-center gap-2">
          <Info className="size-4 shrink-0 text-[#0369A1]" aria-hidden="true" />
          <span>{BILLING_TRANSPARENCY.aiCharges}</span>
        </p>
        <Link href="/pricing" className="font-semibold text-[#0369A1] hover:underline">
          Open full plan estimator &amp; billing details →
        </Link>
      </div>
    </section>
  );
}

export function LandingFaqSection() {
  const reducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>("meta-pricing");

  return (
    <section
      id="faq"
      className="border-t border-[#E2E6ED] bg-white py-16 sm:py-24"
    >
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
        <div className="space-y-4">
          <p className="text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
            Verified Details
          </p>
          <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1116]">
            Questions teams ask before connecting WhatsApp.
          </h2>
          <p className="text-sm leading-relaxed text-[#4B5563]">
            Clear policies around WhatsApp Business Cloud API, per-message billing, consent
            windows, optional AI, and workspace data control.
          </p>
          <Link
            href="/help"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:underline"
          >
            <span>Read setup documentation</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y divide-[#E2E6ED] border-y border-[#E2E6ED]">
          {VERIFIED_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-semibold text-[#0E1116] transition-colors hover:text-[#0369A1]"
                >
                  <span>{item.question}</span>
                  <motion.span
                    animate={reducedMotion ? undefined : { rotate: isOpen ? 45 : 0 }}
                    transition={SPRING.snappy}
                    className="inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116]"
                  >
                    <Plus className="size-3.5" aria-hidden="true" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={reducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={reducedMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: EASING.emphasizedOut }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 pr-8 text-sm leading-relaxed text-[#4B5563]">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LandingClosingAndFooter() {
  const reducedMotion = useReducedMotion();
  const { isAuthenticated } = useLandingSession();
  const cta = resolveLandingAuthCta(isAuthenticated);

  const ctaRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ["start end", "end start"],
  });
  const graphicShiftX = useTransform(scrollYProgress, [0, 1], [-14, 14]);

  return (
    <>
      {/* Sophisticated Closing Statement (No cartoon hello/next stickers) */}
      <section className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div
          ref={ctaRef}
          className="relative overflow-hidden rounded-2xl border border-[#EAB308] bg-[#FACC15] p-8 sm:p-14"
        >
          <HeroHalftoneCanvas variant="closing" className="opacity-35" />

          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr]">
            <div>
              <motion.h2
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_REVEAL}
                transition={{ duration: 0.48, ease: EASING.emphasizedOut }}
                className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1116] sm:text-5xl"
              >
                Your next customer starts with a conversation.
              </motion.h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#0E1116]/85">
                Start exploring with the interactive demo, or set up your shared WhatsApp CRM
                workspace when you are ready to go live.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={cta.primaryHref}
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0E1116] px-5 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  <span>{isAuthenticated ? "Open dashboard" : "Get started"}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/demo"
                  className="inline-flex h-11 items-center rounded-lg border border-[#0E1116]/25 bg-white/90 px-5 text-sm font-semibold text-[#0E1116] hover:bg-white"
                >
                  Try interactive demo
                </Link>
              </div>
            </div>

            {/* Clean Architectural Signal Cadence Panel */}
            <motion.div
              style={reducedMotion ? undefined : { x: graphicShiftX }}
              className="hidden rounded-xl border border-[#0E1116]/15 bg-white/90 p-5 backdrop-blur-sm lg:block"
              aria-hidden="true"
            >
              <div className="space-y-3 text-xs">
                {[
                  { label: "Customer enquiry arrives", tag: "Inbox" },
                  { label: "Assigned owner responds", tag: "CRM" },
                  { label: "Follow-up & stage synced", tag: "Pipeline" },
                ].map((step) => (
                  <div
                    key={step.label}
                    className="flex items-center justify-between rounded-lg border border-[#E2E6ED] bg-white px-3.5 py-2.5"
                  >
                    <span className="font-semibold text-[#0E1116]">{step.label}</span>
                    <span className="rounded bg-[#E0F2FE] px-2 py-0.5 text-[11px] font-semibold text-[#0369A1]">
                      {step.tag}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Editorial Brand Footer with MIT Notice & Early Access Disclosure */}
      <footer className="border-t border-[#E2E6ED] bg-[#F5F6F8] text-[#0E1116]">
        <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1.8fr]">
            <div className="max-w-sm space-y-4">
              <p className="font-display text-4xl font-bold tracking-[-0.04em] text-[#0E1116]">
                Zest<span className="text-[#EAB308]">.</span>
              </p>
              <p className="text-sm leading-relaxed text-[#4B5563]">
                WhatsApp shared inbox, customer records, visual sales pipelines, and consent-aware
                follow-ups connected through the official WhatsApp Business Cloud API.
              </p>
              <ZestLogo variant="horizontal" size="sm" />
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              <div className="space-y-3 text-sm">
                <p className="text-xs font-semibold tracking-wider text-[#0E1116] uppercase">
                  Product
                </p>
                <ul className="space-y-2 text-[#4B5563]">
                  <li>
                    <a href="#connect" className="hover:text-[#0369A1]">
                      Shared Inbox
                    </a>
                  </li>
                  <li>
                    <a href="#organize" className="hover:text-[#0369A1]">
                      Customer CRM
                    </a>
                  </li>
                  <li>
                    <a href="#convert" className="hover:text-[#0369A1]">
                      Sales Pipelines
                    </a>
                  </li>
                  <li>
                    <a href="#automate" className="hover:text-[#0369A1]">
                      Automations &amp; Flows
                    </a>
                  </li>
                  <li>
                    <Link href="/demo" className="font-semibold text-[#0369A1] hover:underline">
                      Interactive Demo
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-3 text-sm">
                <p className="text-xs font-semibold tracking-wider text-[#0E1116] uppercase">
                  Solutions
                </p>
                <ul className="space-y-2 text-[#4B5563]">
                  {SOLUTIONS_CATALOG.map((v) => (
                    <li key={v.slug}>
                      <Link href={`/solutions/${v.slug}`} className="hover:text-[#0369A1]">
                        {v.shortLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 text-sm">
                <p className="text-xs font-semibold tracking-wider text-[#0E1116] uppercase">
                  Resources
                </p>
                <ul className="space-y-2 text-[#4B5563]">
                  <li>
                    <Link href="/pricing" className="hover:text-[#0369A1]">
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link href="/help" className="hover:text-[#0369A1]">
                      Help &amp; Setup
                    </Link>
                  </li>
                  <li>
                    <Link href="/compare" className="hover:text-[#0369A1]">
                      Compare Tools
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-[#0369A1]">
                      About Zest
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-3 text-sm">
                <p className="text-xs font-semibold tracking-wider text-[#0E1116] uppercase">
                  Company
                </p>
                <ul className="space-y-2 text-[#4B5563]">
                  <li>
                    <Link href="/login" className="hover:text-[#0369A1]">
                      Login
                    </Link>
                  </li>
                  <li>
                    <Link href="/signup" className="hover:text-[#0369A1]">
                      Get started
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:text-[#0369A1]">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy" className="hover:text-[#0369A1]">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="hover:text-[#0369A1]">
                      Terms
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#E2E6ED] pt-6 text-xs text-[#4B5563] sm:flex-row sm:items-center">
            <span>
              © {new Date().getUTCFullYear()} Zest · Provisional commercial identity · MIT-licensed
              WACRM core (Arnas Donauskas).
            </span>
            <span>Early-access validation pricing · Live payment capture disabled</span>
          </div>
        </div>
      </footer>
    </>
  );
}
