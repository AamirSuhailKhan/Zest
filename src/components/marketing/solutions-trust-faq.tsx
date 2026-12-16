"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Lock,
  Megaphone,
  ShoppingBag,
  Store,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { INTEGRATIONS_CATALOG, SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";
import { cn } from "@/lib/utils";

const SOLUTION_ICONS: Record<string, typeof Building2> = {
  "real-estate": Building2,
  coaching: GraduationCap,
  agencies: Megaphone,
  ecommerce: ShoppingBag,
  "local-businesses": Store,
};

const FAQ_ITEMS = [
  {
    id: "what-is-zest",
    q: "What does Zest actually help my business do?",
    a: "Zest connects to your WhatsApp Business number so multiple teammates can answer customer enquiries together, save structured contact notes, track sales deals across stages, schedule follow-ups, and send approved updates without sharing a physical handset.",
  },
  {
    id: "meta-api",
    q: "How does Zest connect to WhatsApp, and is it official?",
    a: "Zest connects directly to Meta's official WhatsApp Cloud API using your business credentials. Your team communicates through an authorized integration rather than risky unofficial browser automation tools.",
  },
  {
    id: "existing-number",
    q: "Can I use my existing WhatsApp Business phone number?",
    a: "Yes, in most cases you can migrate an eligible phone number onto WhatsApp Cloud API (provided it is removed from the standard WhatsApp mobile app first, or onboarded through Meta's supported number guidelines). Our Help Center walks through the exact steps.",
  },
  {
    id: "messaging-charges",
    q: "How do WhatsApp messaging charges work in 2025/2026?",
    a: "Effective July 1, 2025, Meta bills WhatsApp Business Platform messages per delivered template (Marketing, Utility, and Authentication categories) based on recipient country rates, while replies to active customer enquiries inside the 24-hour window follow Meta's service-window rules. With Zest, you pay Meta directly with zero Zest markup.",
  },
  {
    id: "pricing-and-trial",
    q: "What plans are planned and can I test Zest before connecting a live number?",
    a: "Provisional plans start at ₹299/month (Starter), ₹699/month (Growth), ₹1,299/month (Business), and ₹2,499/month (Agency). Live payment billing is currently in validation/sandbox mode, and you can explore our full Interactive Demo (/demo) immediately without entering card or WhatsApp API details.",
  },
  {
    id: "ai-optional",
    q: "Do I have to pay for AI or let an AI bot talk to every customer?",
    a: "No. All workflows, inbox, pipelines, and broadcasts work completely without AI. When you want AI draft assistance, you connect your own OpenAI, Anthropic, or compatible API key and keep one-click human takeover active at all times.",
  },
  {
    id: "data-and-export",
    q: "Who owns our contacts, chats, and customer records?",
    a: "Your business owns its contact and conversation data stored in PostgreSQL with row-level tenant boundaries. You can export contacts cleanly anytime and review full details in our Privacy and Help pages.",
  },
] as const;

export function SolutionsTrustAndFaq() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <>
      {/* Industry Solutions */}
      <section className="border-y border-border bg-surface-muted/45 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">
                Built for Indian businesses
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-foreground sm:text-4xl">
                Tailored workflows across the teams that run on WhatsApp.
              </h2>
            </div>
            <Link
              href="/solutions"
              className={cn(buttonVariants({ variant: "outline", size: "sm" }), "gap-1.5")}
            >
              <span>All solutions</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS_CATALOG.map((vertical) => {
              const Icon = SOLUTION_ICONS[vertical.slug] ?? Building2;
              return (
                <Link
                  key={vertical.slug}
                  href={`/solutions/${vertical.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
                >
                  <div>
                    <div className="inline-flex size-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                      <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                      {vertical.shortLabel}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-text-tertiary">
                      {vertical.audience}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                      {vertical.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs font-semibold text-primary">
                    <span>See {vertical.shortLabel.toLowerCase()} workflow</span>
                    <ArrowRight
                      className="size-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Truthful Integrations & Security Controls */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">
              Integrations &amp; Roadmap Honesty
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-foreground">
              Only real connections—clearly labeled.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Every integration below reflects its actual implementation state in this codebase.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {INTEGRATIONS_CATALOG.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-border bg-surface p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground">{item.name}</p>
                    <Badge
                      variant={
                        item.status === "available"
                          ? "success"
                          : item.status === "beta"
                            ? "warning"
                            : item.status === "optional"
                              ? "default"
                              : "outline"
                      }
                    >
                      {item.status}
                    </Badge>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Truthful Security Panel */}
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <div className="inline-flex size-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Lock className="size-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-2xl font-semibold text-foreground">
              Security grounded in code, not badges.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">
              Instead of displaying unverified third-party certification seals, here is what Zest
              enforces in practice:
            </p>

            <ul className="mt-5 space-y-3 text-xs leading-relaxed text-text-secondary">
              {[
                "Signed HMAC-SHA256 webhook verification on inbound Meta WhatsApp events.",
                "AES-256-GCM encryption for stored WhatsApp API access tokens.",
                "Database Row-Level Security (RLS) separating accounts and enforcing Owner, Admin, Agent, and Viewer roles.",
                "Private Supabase Storage buckets for chat media and customer uploads.",
                "Clean CSV export and clear account management inside workspace Settings.",
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-status-good" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Plain-English FAQ */}
      <section id="faq" className="border-t border-border bg-surface-muted/35 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-primary uppercase">FAQ</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-foreground">
              Straight answers before you get started.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-surface">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    id={`faq-q-${item.id}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${item.id}`}
                    onClick={() => setOpenFaqId((prev) => (prev === item.id ? "" : item.id))}
                    className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-foreground transition-colors hover:bg-surface-muted/40 focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none sm:px-6"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={cn(
                        "size-4 shrink-0 text-text-secondary transition-transform duration-200 motion-reduce:transition-none",
                        isOpen && "rotate-180",
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <div
                    id={`faq-a-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-q-${item.id}`}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-sm leading-relaxed text-text-secondary sm:px-6">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Memorable Editorial Closing CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-[#141413] px-6 py-12 text-[#FAF9F5] shadow-soft-2 sm:px-12 sm:py-16">
          <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_0.9fr]">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#FF6B3D] uppercase">
                Start in 2 minutes
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl sm:leading-[1.08]">
                Good conversations turn into great businesses.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#C7C2B8] sm:text-base">
                Walk through the live interactive sandbox immediately, check transparent plans
                starting at ₹299/mo, or create your Zest workspace today.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
              <Link
                href="/demo"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "min-h-[48px] w-full justify-center gap-2 bg-[#FF6B3D] px-6 text-sm font-semibold text-[#141413] hover:bg-[#FF5521] sm:w-auto",
                )}
              >
                <span>Explore interactive demo</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <div className="flex gap-2.5">
                <Link
                  href="/pricing"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "min-h-[46px] flex-1 justify-center border-white/20 bg-transparent px-4 text-sm text-white hover:bg-white/10",
                  )}
                >
                  View INR pricing
                </Link>
                <Link
                  href="/signup"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "min-h-[46px] flex-1 justify-center border-white/20 bg-transparent px-4 text-sm text-white hover:bg-white/10",
                  )}
                >
                  Create workspace
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
