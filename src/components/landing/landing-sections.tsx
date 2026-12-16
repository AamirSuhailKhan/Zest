"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Bot,
  Check,
  ChevronDown,
  GitBranch,
  Inbox,
  Kanban,
  KeyRound,
  Megaphone,
  MessageSquare,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { LandingHeader } from "@/components/landing/landing-header";
import { LandingProductPreview } from "@/components/landing/landing-product-preview";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { useLandingSession } from "@/hooks/use-landing-session";
import { BRAND } from "@/lib/brand";
import {
  LANDING_FAQ_KEYS,
  LANDING_STAT_KEYS,
  LANDING_WORKFLOW_STEPS,
  resolveLandingAuthCta,
} from "@/lib/landing/helpers";
import {
  createFadeUpVariants,
  getStaggerDelay,
  TRANSITION,
  useReducedMotion,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

interface LandingPageClientProps {
  currentYear: number;
}

const FEATURE_CARDS = [
  {
    key: "inbox",
    icon: Inbox,
    titleKey: "items.inboxTitle",
    descKey: "items.inboxDesc",
    wide: true,
  },
  {
    key: "pipeline",
    icon: Kanban,
    titleKey: "items.pipelineTitle",
    descKey: "items.pipelineDesc",
    wide: false,
  },
  {
    key: "broadcast",
    icon: Megaphone,
    titleKey: "items.broadcastTitle",
    descKey: "items.broadcastDesc",
    wide: false,
  },
  {
    key: "flows",
    icon: GitBranch,
    titleKey: "items.flowsTitle",
    descKey: "items.flowsDesc",
    wide: false,
  },
  {
    key: "ai",
    icon: Bot,
    titleKey: "items.aiTitle",
    descKey: "items.aiDesc",
    wide: false,
  },
  {
    key: "api",
    icon: KeyRound,
    titleKey: "items.apiTitle",
    descKey: "items.apiDesc",
    wide: true,
  },
] as const;

export function LandingPageClient({ currentYear }: LandingPageClientProps) {
  const t = useTranslations("Landing");
  const reducedMotion = useReducedMotion();
  const { isAuthenticated } = useLandingSession();
  const authCta = resolveLandingAuthCta(isAuthenticated);
  const [openFaqId, setOpenFaqId] = useState<string>(LANDING_FAQ_KEYS[0].id);

  const revealVariants = createFadeUpVariants(reducedMotion, 8);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        {t("skipToContent")}
      </a>

      <LandingHeader isAuthenticated={isAuthenticated} />

      <main id="main-content">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="default" className="mb-5 gap-1.5 px-3 py-1 text-xs">
              <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
              <span>{t("hero.eyebrow")}</span>
            </Badge>

            <h1 className="text-4xl font-semibold tracking-[-0.02em] text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              {t("hero.title")}
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {t("hero.subtitle", { brand: BRAND.name })}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {authCta.mode === "signedIn" ? (
                <>
                  <Link
                    href={authCta.primaryHref}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "min-h-[44px] gap-2 px-5 text-sm",
                    )}
                  >
                    <span>{t("hero.ctaDashboard")}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={authCta.secondaryHref}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "min-h-[44px] px-5 text-sm",
                    )}
                  >
                    {t("hero.ctaInbox")}
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    href={authCta.primaryHref}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "min-h-[44px] gap-2 px-5 text-sm",
                    )}
                  >
                    <span>{t("hero.ctaPrimary")}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={authCta.secondaryHref}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "min-h-[44px] px-5 text-sm",
                    )}
                  >
                    {t("hero.ctaSecondary")}
                  </Link>
                </>
              )}
            </div>

            <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-text-secondary">
              {(["trustApi", "trustWindow", "trustRoles"] as const).map((key) => (
                <li key={key} className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-primary" aria-hidden="true" />
                  <span>{t(`hero.${key}`)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 sm:mt-14">
            <LandingProductPreview />
          </div>
        </section>

        {/* Proof Metrics Strip */}
        <section className="border-y border-border bg-surface/70">
          <div className="mx-auto grid max-w-6xl divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {LANDING_STAT_KEYS.map((stat) => (
              <div key={stat.valueKey} className="px-6 py-7">
                <p className="text-2xl font-semibold tracking-tight text-foreground tabular-nums sm:text-[1.75rem]">
                  {t(`stats.${stat.valueKey}`)}
                </p>
                <p className="mt-1.5 text-[0.8125rem] leading-snug text-text-secondary">
                  {t(`stats.${stat.labelKey}`)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Features Bento Grid */}
        <section id="features" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              {t("features.eyebrow")}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-[2rem] sm:leading-tight">
              {t("features.title")}
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              {t("features.subtitle")}
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {FEATURE_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.article
                  key={card.key}
                  variants={revealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    ...(reducedMotion ? TRANSITION.fast : TRANSITION.base),
                    delay: getStaggerDelay(index, reducedMotion),
                  }}
                  className={cn(
                    "rounded-xl border border-border bg-surface p-6 transition-colors duration-150 hover:border-border/80",
                    card.wide ? "md:col-span-2" : "md:col-span-1",
                  )}
                >
                  <div className="inline-flex size-9 items-center justify-center rounded-lg border border-primary/20 bg-primary-soft text-primary">
                    <Icon className="size-4" strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {t(`features.${card.titleKey}`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {t(`features.${card.descKey}`)}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* Workflow Steps */}
        <section
          id="workflow"
          className="border-y border-border bg-surface-muted/40 py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                {t("workflow.eyebrow")}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-[2rem] sm:leading-tight">
                {t("workflow.title")}
              </h2>
            </div>

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {LANDING_WORKFLOW_STEPS.map((step, index) => (
                <motion.div
                  key={step.number}
                  variants={revealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    ...(reducedMotion ? TRANSITION.fast : TRANSITION.base),
                    delay: getStaggerDelay(index, reducedMotion),
                  }}
                  className="rounded-xl border border-border bg-surface p-6"
                >
                  <span className="inline-flex rounded-sm bg-primary-soft px-2 py-0.5 font-mono text-xs font-semibold text-primary tabular-nums">
                    {step.number}
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-foreground">
                    {t(`workflow.${step.titleKey}`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {t(`workflow.${step.descKey}`)}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              {t("faq.eyebrow")}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-[2rem]">
              {t("faq.title")}
            </h2>
          </div>

          <div className="mt-10 divide-y divide-border rounded-xl border border-border bg-surface">
            {LANDING_FAQ_KEYS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    id={`faq-trigger-${item.id}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenFaqId((prev) => (prev === item.id ? "" : item.id))}
                    className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-surface-muted/50 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none sm:px-6"
                  >
                    <span>
                      {item.usesBrand
                        ? t(`faq.items.${item.qKey}`, { brand: BRAND.name })
                        : t(`faq.items.${item.qKey}`)}
                    </span>
                    <ChevronDown
                      className={cn(
                        "size-4 shrink-0 text-text-secondary transition-transform duration-200 motion-reduce:transition-none",
                        isOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${item.id}`}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-text-secondary sm:px-6">
                        {t(`faq.items.${item.aKey}`)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-border bg-surface p-8 shadow-soft-1 sm:flex-row sm:items-center sm:p-10">
            <div className="max-w-xl">
              <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                {t("cta.title")}
              </h2>
              <p className="mt-2 text-sm text-text-secondary">{t("cta.subtitle")}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {authCta.mode === "signedIn" ? (
                <Link
                  href={authCta.primaryHref}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "min-h-[44px] gap-2 px-5 text-sm",
                  )}
                >
                  <span>{t("cta.primarySignedIn")}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              ) : (
                <>
                  <Link
                    href={authCta.secondaryHref}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "min-h-[44px] px-4 text-sm",
                    )}
                  >
                    {t("cta.secondarySignedOut")}
                  </Link>
                  <Link
                    href={authCta.primaryHref}
                    className={cn(
                      buttonVariants({ size: "lg" }),
                      "min-h-[44px] gap-2 px-5 text-sm",
                    )}
                  >
                    <span>{t("cta.primarySignedOut")}</span>
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface/50 py-10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <span className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <MessageSquare className="size-3.5" aria-hidden="true" />
              </span>
              <span>{BRAND.name}</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-text-secondary">
              {t("footer.tagline")}
            </p>
          </div>

          <div className="flex gap-12 text-xs">
            <div className="space-y-2.5">
              <p className="font-semibold text-foreground">{t("footer.productHeading")}</p>
              <ul className="space-y-2 text-text-secondary">
                <li>
                  <a
                    href="#features"
                    className="rounded-sm hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                  >
                    {t("nav.features")}
                  </a>
                </li>
                <li>
                  <a
                    href="#workflow"
                    className="rounded-sm hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                  >
                    {t("nav.workflow")}
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="rounded-sm hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                  >
                    {t("nav.faq")}
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="font-semibold text-foreground">{t("footer.accountHeading")}</p>
              <ul className="space-y-2 text-text-secondary">
                {authCta.mode === "signedIn" ? (
                  <li>
                    <Link
                      href="/dashboard"
                      className="rounded-sm hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                    >
                      {t("nav.openDashboard")}
                    </Link>
                  </li>
                ) : (
                  <>
                    <li>
                      <Link
                        href="/login"
                        className="rounded-sm hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                      >
                        {t("nav.signIn")}
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/signup"
                        className="rounded-sm hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                      >
                        {t("nav.getStarted")}
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-6xl border-t border-border/70 px-4 pt-6 text-xs text-text-tertiary sm:px-6 lg:px-8">
          <p>{t("footer.copyright", { year: String(currentYear), brand: BRAND.name })}</p>
        </div>
      </footer>
    </div>
  );
}
