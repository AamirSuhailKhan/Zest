"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BookOpen, ChevronDown, PlayCircle, Scale } from "lucide-react";

import { useLandingSession } from "@/hooks/use-landing-session";
import { BILLING_TRANSPARENCY } from "@/lib/commercial/plans";
import { resolveLandingAuthCta } from "@/lib/landing/helpers";
import { cn } from "@/lib/utils";

const FAQ_ENTRIES = [
  {
    id: "what-is-zest",
    q: "What does Zest do for a growing business?",
    a: "Zest replaces scattered personal WhatsApp handsets with one shared team inbox, structured contact profiles, visual deal pipelines, approved template broadcasts, and gentle follow-up automations connected directly through the official Meta WhatsApp Cloud API.",
  },
  {
    id: "meta-pricing",
    q: "How do WhatsApp messaging charges work alongside Zest?",
    a: BILLING_TRANSPARENCY.metaCharges,
  },
  {
    id: "existing-num",
    q: "Can we connect an existing WhatsApp Business phone number?",
    a: "Yes, eligible numbers can migrate to Cloud API following Meta's onboarding guidelines (the number must first be unregistered from the standard mobile WhatsApp app). Step-by-step instructions live in our Help Center.",
  },
  {
    id: "pricing-sandbox",
    q: "How are Zest plans priced and is live billing active yet?",
    a: "Provisional plans start at ₹299/month (Starter), ₹699/month (Growth), ₹1,299/month (Business), and ₹2,499/month (Agency). Payments are currently in validation/sandbox mode—explore the full Interactive Demo (/demo) without card details.",
  },
  {
    id: "optional-ai",
    q: "Do we need paid AI subscriptions to run Zest?",
    a: "Not at all. Inbox collaboration, pipelines, broadcasts, and automations run completely without AI. When you choose to enable draft suggestions, you attach your own OpenAI or Anthropic key with instant human takeover.",
  },
] as const;

export function FaqAndClosingCta() {
  const [openId, setOpenId] = useState<string>(FAQ_ENTRIES[0].id);
  const { isAuthenticated } = useLandingSession();
  const authCta = resolveLandingAuthCta(isAuthenticated);

  return (
    <>
      {/* Section 18: Editorial FAQ & Resource Guides */}
      <section className="border-t border-border bg-[#F6F5EF] py-20 text-[#14221B] dark:border-border dark:bg-background dark:text-foreground sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#105641] uppercase dark:text-[#BDF9B5]">
                FAQ &amp; Resources
              </p>
              <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
                Questions answered{" "}
                <span className="font-serif italic text-[#105641] dark:text-[#BDF9B5]">
                  plainly.
                </span>
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#64736A] dark:text-text-secondary">
                No vague promises or hidden pricing surcharges—explore guides or jump straight into
                the isolated sandbox.
              </p>

              <div className="mt-8 space-y-3">
                {[
                  {
                    href: "/help",
                    icon: BookOpen,
                    title: "Cloud API & Setup Documentation",
                    sub: "Step-by-step Meta WABA configuration & troubleshooting",
                  },
                  {
                    href: "/demo",
                    icon: PlayCircle,
                    title: "Public Interactive Demo",
                    sub: "Explore inbox & Kanban pipelines safely with sample data",
                  },
                  {
                    href: "/compare",
                    icon: Scale,
                    title: "Direct API vs Markup Resellers",
                    sub: "Transparent comparison updated December 2026",
                  },
                ].map((r) => {
                  const Icon = r.icon;
                  return (
                    <Link
                      key={r.href}
                      href={r.href}
                      className="flex items-start gap-3 rounded-2xl border border-[#D8E1D8] bg-white p-4 transition-colors hover:border-[#105641]/40 dark:border-border dark:bg-surface"
                    >
                      <Icon className="mt-0.5 size-4 shrink-0 text-[#105641] dark:text-[#BDF9B5]" />
                      <div>
                        <p className="text-sm font-semibold text-foreground">{r.title}</p>
                        <p className="mt-0.5 text-xs text-text-secondary">{r.sub}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="divide-y divide-[#D8E1D8] self-start rounded-3xl border border-[#D8E1D8] bg-white dark:divide-border dark:border-border dark:bg-surface">
              {FAQ_ENTRIES.map((item) => {
                const open = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      id={`editorial-faq-${item.id}`}
                      type="button"
                      aria-expanded={open}
                      aria-controls={`editorial-faq-panel-${item.id}`}
                      onClick={() => setOpenId((prev) => (prev === item.id ? "" : item.id))}
                      className="flex min-h-[58px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-foreground transition-colors hover:bg-[#F6F5EF]/60 dark:hover:bg-surface-muted/40"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={cn(
                          "size-4 shrink-0 text-text-secondary transition-transform duration-200",
                          open && "rotate-180",
                        )}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      id={`editorial-faq-panel-${item.id}`}
                      role="region"
                      aria-labelledby={`editorial-faq-${item.id}`}
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-200 motion-reduce:transition-none",
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 pb-5 text-sm leading-relaxed text-[#64736A] dark:text-text-secondary">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 19: Full-Bleed Cinematic Midnight Emerald Final CTA */}
      <section className="relative overflow-hidden border-t border-white/10 bg-gradient-to-br from-[#071F19] via-[#0B2D23] to-[#105641] py-24 text-[#F6F5EF] sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
        >
          <svg viewBox="0 0 1200 400" className="h-full w-full" fill="none">
            <path d="M0 320 Q 300 180 600 280 T 1200 190" stroke="#BDF9B5" strokeWidth="1.5" />
            <path d="M0 360 Q 340 240 680 310 T 1200 240" stroke="#45A982" strokeWidth="1.2" />
          </svg>
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#BDF9B5] uppercase">
            Built for Zest Customer Teams
          </p>
          <h2 className="mt-4 text-4xl font-medium tracking-[-0.03em] text-white sm:text-6xl">
            Make every{" "}
            <span className="font-serif italic font-normal text-[#BDF9B5]">
              conversation count.
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#D8E1D8] sm:text-lg">
            Bring your customers, conversations, and sales together with Zest.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            {authCta.mode === "signedIn" ? (
              <Link
                href="/dashboard"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#BDF9B5] px-7 text-sm font-semibold text-[#071F19] transition-colors hover:bg-[#A4F39B]"
              >
                <span>Open dashboard</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ) : (
              <Link
                href="/signup"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#BDF9B5] px-7 text-sm font-semibold text-[#071F19] transition-colors hover:bg-[#A4F39B]"
              >
                <span>Get started</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            )}

            <Link
              href="/demo"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#BDF9B5]/35 bg-white/5 px-7 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <span>Explore interactive demo</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
