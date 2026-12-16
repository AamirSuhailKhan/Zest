"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";

import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";
import { cn } from "@/lib/utils";

const JOURNEY_STEPS = [
  {
    id: "discover",
    stage: "Discover",
    title: "Capture every click, QR scan, and direct message.",
    body: "When prospects start a WhatsApp conversation from ads, websites, or store posters, their enquiry arrives directly in Zest with clear entry context.",
  },
  {
    id: "converse",
    stage: "Converse",
    title: "Respond smoothly from one multi-person inbox.",
    body: "Share visibility across sales and support staff without relying on a single company phone or forwarding screenshots.",
  },
  {
    id: "qualify",
    stage: "Qualify",
    title: "Organize buyer needs and tags beside the thread.",
    body: "Store city, budget, batch timing, or product SKU inside structured fields without leaving the conversation.",
  },
  {
    id: "followup",
    stage: "Follow up",
    title: "Keep momentum alive within WhatsApp window rules.",
    body: "See exact hours remaining inside active 24h windows and transition seamlessly to approved templates when reminders are scheduled later.",
  },
  {
    id: "convert",
    stage: "Convert",
    title: "Advance qualified opportunities down your pipeline.",
    body: "Track proposals, negotiations, and closed bookings cleanly across Kanban deal columns synced to the customer.",
  },
  {
    id: "retain",
    stage: "Retain",
    title: "Nurture repeat business with consent-led updates.",
    body: "Re-engage opted-in buyers cleanly using segmented tags, utility alerts, and responsive post-sale inbox care.",
  },
] as const;

const RETAIL_EXTRA = {
  slug: "local-businesses",
  shortLabel: "Retail Showrooms",
  headline: "Connect walk-in QR leads and store follow-ups cleanly.",
  summary:
    "Give showroom managers and sales associates one shared catalog and order enquiry history across store visits.",
  sampleFocus: "Storefront QR → Quote → Repeat Buyer",
} as const;

const INDUSTRY_SLIDES = [
  ...SOLUTIONS_CATALOG.map((s) => ({
    key: s.slug,
    href: `/solutions/${s.slug}`,
    title: s.shortLabel,
    headline: s.headline,
    workflow: s.summary,
    problem: s.painPoints[0],
  })),
  {
    key: "retail",
    href: `/solutions/${RETAIL_EXTRA.slug}`,
    title: RETAIL_EXTRA.shortLabel,
    headline: RETAIL_EXTRA.headline,
    workflow: RETAIL_EXTRA.summary,
    problem: "Showroom staff lose repeat buyer enquiries inside personal phone lists after customers leave the store.",
  },
];

const OUTCOMES = [
  {
    number: "01",
    title: "Organized conversations",
    body: "Keep every incoming WhatsApp chat searchable, tagged, and grouped under one clear account workspace.",
  },
  {
    number: "02",
    title: "Faster team coordination",
    body: "Assign clear owners, write private background notes invisible to buyers, and prevent duplicate replies.",
  },
  {
    number: "03",
    title: "Clear sales visibility",
    body: "See active enquiries alongside pipeline stages and deal values rather than scrolling through chat folders.",
  },
  {
    number: "04",
    title: "Consistent follow-ups",
    body: "Track active 24-hour customer service windows and trigger approved reminders so warm buyers aren't forgotten.",
  },
] as const;

export function JourneyAndIndustries() {
  const [activeJourney, setActiveJourney] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [industryIdx, setIndustryIdx] = useState(0);

  const stepCarousel = (nextIdx: number) => {
    const bounded = Math.max(0, Math.min(INDUSTRY_SLIDES.length - 1, nextIdx));
    setIndustryIdx(bounded);
    const el = carouselRef.current;
    if (!el) return;
    const child = el.children[bounded] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  return (
    <>
      {/* Section 14: Customer Journey Storytelling (6 Unique Visual Compositions) */}
      <section className="border-y border-border bg-[#F6F5EF] py-20 text-[#14221B] dark:border-border dark:bg-background dark:text-foreground sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#105641] uppercase dark:text-[#BDF9B5]">
              Customer Journey Storytelling
            </p>
            <h2 className="mt-2 text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
              Discover to Retain,{" "}
              <span className="font-serif italic text-[#105641] dark:text-[#BDF9B5]">
                in one continuous flow
              </span>
            </h2>
          </div>

          <div className="mt-12 grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="space-y-2.5">
              {JOURNEY_STEPS.map((st, idx) => {
                const selected = idx === activeJourney;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveJourney(idx)}
                    className={cn(
                      "w-full rounded-2xl border p-4 text-left transition-all focus-visible:ring-2 focus-visible:ring-[#105641] focus-visible:outline-none",
                      selected
                        ? "border-[#105641]/40 bg-white shadow-soft-1 dark:border-[#BDF9B5]/40 dark:bg-surface"
                        : "border-transparent bg-transparent hover:border-[#D8E1D8] hover:bg-white/60 dark:hover:bg-surface/40",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#105641] dark:text-[#BDF9B5]">
                        0{idx + 1} · {st.stage}
                      </span>
                      <ArrowRight className="size-4 text-text-tertiary" aria-hidden="true" />
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-foreground">{st.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#64736A] dark:text-text-secondary">
                      {st.body}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Sticky Stage-Specific Custom Visual */}
            <div className="lg:sticky lg:top-24">
              <div className="rounded-3xl border border-[#D8E1D8] bg-[#071F19] p-6 text-[#F6F5EF] shadow-soft-2 dark:border-border sm:p-8">
                <p className="font-mono text-xs font-semibold tracking-wider text-[#BDF9B5] uppercase">
                  Stage 0{activeJourney + 1} — {JOURNEY_STEPS[activeJourney].stage}
                </p>

                <div className="mt-5 min-h-[280px] rounded-2xl border border-[#1D483B] bg-[#0B2921] p-6">
                  {activeJourney === 0 ? (
                    <div className="space-y-4">
                      <p className="text-sm font-semibold">Incoming Channel Sources</p>
                      <div className="grid grid-cols-3 gap-2 text-xs">
                        {["Click-to-WA Ad", "Website Chat", "Showroom QR"].map((src) => (
                          <div key={src} className="rounded-xl border border-[#45A982]/35 bg-[#071F19] p-3 text-center">
                            <span className="text-[#BDF9B5]">{src}</span>
                          </div>
                        ))}
                      </div>
                      <div className="rounded-xl border border-[#BDF9B5]/30 bg-[#105641]/40 p-3 text-xs">
                        Instant Webhook Capture → Creates unread lead in Zest
                      </div>
                    </div>
                  ) : activeJourney === 1 ? (
                    <div className="space-y-3 text-xs">
                      <p className="text-sm font-semibold">Multi-Agent Live Thread</p>
                      <div className="rounded-xl bg-[#11362C] p-3 text-[#D8E1D8]">
                        Buyer: Looking for bulk pricing on 40 office desks.
                      </div>
                      <div className="ml-8 rounded-xl bg-[#BDF9B5] p-3 font-medium text-[#071F19]">
                        Vikram (Assigned): Hi! Sharing custom bulk quote &amp; GST invoice breakdown.
                      </div>
                    </div>
                  ) : activeJourney === 2 ? (
                    <div className="grid gap-3 text-xs sm:grid-cols-2">
                      <div className="rounded-xl border border-white/10 bg-[#071F19] p-3.5">
                        <p className="text-[#A8BDB2]">Requirement Field</p>
                        <p className="mt-1 font-semibold text-white">40 Ergonomic Desks</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-[#071F19] p-3.5">
                        <p className="text-[#A8BDB2]">Delivery City</p>
                        <p className="mt-1 font-semibold text-white">Bengaluru</p>
                      </div>
                      <div className="rounded-xl border border-[#BDF9B5]/30 bg-[#105641]/50 p-3.5 sm:col-span-2">
                        Tags applied: Corporate · Verified GST · High Intent
                      </div>
                    </div>
                  ) : activeJourney === 3 ? (
                    <div className="space-y-4 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">24-Hour Reply Window</span>
                        <span className="font-mono text-[#BDF9B5]">18h 22m remaining</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-[#071F19]">
                        <div className="h-full w-3/4 rounded-full bg-[#BDF9B5]" />
                      </div>
                      <div className="rounded-xl border border-white/10 bg-[#071F19] p-3 text-[#D8E1D8]">
                        After 24h expires, Zest switches composer cleanly to Meta-approved reminder templates.
                      </div>
                    </div>
                  ) : activeJourney === 4 ? (
                    <div className="grid grid-cols-3 gap-2.5 text-xs">
                      <div className="rounded-xl border border-white/10 bg-[#071F19] p-3">
                        <p className="text-[#A8BDB2]">Proposal</p>
                        <p className="mt-1 font-mono text-white">₹2,40,000</p>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-[#071F19] p-3">
                        <p className="text-[#A8BDB2]">Negotiation</p>
                        <p className="mt-1 font-mono text-white">₹1,80,000</p>
                      </div>
                      <div className="rounded-xl border border-[#BDF9B5] bg-[#105641] p-3">
                        <p className="text-[#BDF9B5]">Converted</p>
                        <p className="mt-1 font-mono font-bold text-white">₹4,20,000</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 text-xs">
                      <p className="text-sm font-semibold">Opted-In Customer Retention</p>
                      <div className="rounded-xl border border-white/10 bg-[#071F19] p-3.5">
                        Segment: Past Confirmed Buyers · Approved Utility Renewal Template
                      </div>
                      <div className="flex items-center gap-2 text-[#BDF9B5]">
                        <CheckCircle2 className="size-4" aria-hidden="true" />
                        <span>Replies reopen right inside your Shared Inbox with full history</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 15: Industry Solution Carousel (Dark Emerald, Jade & Warm Neutral Surfaces) */}
      <section className="bg-[#071F19] py-20 text-[#F6F5EF] sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#BDF9B5] uppercase">
                Industry Workflows
              </p>
              <h2 className="mt-2 text-4xl font-medium tracking-[-0.03em] text-white sm:text-5xl">
                Crafted for businesses{" "}
                <span className="font-serif italic text-[#BDF9B5]">built on WhatsApp</span>
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepCarousel(industryIdx - 1)}
                disabled={industryIdx === 0}
                aria-label="Previous industry"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/10 disabled:opacity-35"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepCarousel(industryIdx + 1)}
                disabled={industryIdx >= INDUSTRY_SLIDES.length - 1}
                aria-label="Next industry"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white hover:bg-white/10 disabled:opacity-35"
              >
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
          >
            {INDUSTRY_SLIDES.map((slide, idx) => {
              const isWarm = idx % 3 === 2;
              const isDeepEmerald = idx % 3 === 1;

              return (
                <Link
                  key={slide.key}
                  href={slide.href}
                  onFocus={() => setIndustryIdx(idx)}
                  className={cn(
                    "group flex w-[85vw] max-w-[380px] shrink-0 snap-start flex-col justify-between rounded-3xl border p-6 transition-transform duration-200 hover:-translate-y-1 sm:w-[370px]",
                    isWarm
                      ? "border-[#D8E1D8] bg-[#F6F5EF] text-[#14221B]"
                      : isDeepEmerald
                        ? "border-[#45A982]/40 bg-[#105641] text-white"
                        : "border-[#1D483B] bg-[#0C2A22] text-[#F6F5EF]",
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold uppercase",
                          isWarm ? "text-[#105641]" : "text-[#BDF9B5]",
                        )}
                      >
                        {slide.title}
                      </span>
                    </div>

                    {/* Bespoke minimal geometric industry motif */}
                    <div
                      className={cn(
                        "mt-4 flex h-24 items-center justify-center rounded-2xl border p-4",
                        isWarm
                          ? "border-[#D8E1D8] bg-white"
                          : "border-white/10 bg-[#071F19]/60",
                      )}
                    >
                      <svg viewBox="0 0 180 60" className="h-full w-full" aria-hidden="true">
                        <rect
                          x="12"
                          y="14"
                          width="42"
                          height="32"
                          rx="6"
                          fill={isWarm ? "#E5F2EB" : "#105641"}
                          stroke={isWarm ? "#105641" : "#BDF9B5"}
                          strokeWidth="1.5"
                        />
                        <line
                          x1="54"
                          y1="30"
                          x2="122"
                          y2="30"
                          stroke={isWarm ? "#105641" : "#BDF9B5"}
                          strokeDasharray="4 4"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="142"
                          cy="30"
                          r="14"
                          fill={isWarm ? "#105641" : "#BDF9B5"}
                        />
                      </svg>
                    </div>

                    <h3 className="mt-5 text-xl font-semibold leading-snug">{slide.headline}</h3>
                    <p
                      className={cn(
                        "mt-2 text-xs leading-relaxed",
                        isWarm ? "text-[#64736A]" : "text-[#D8E1D8]",
                      )}
                    >
                      <strong className={isWarm ? "text-[#14221B]" : "text-white"}>Challenge:</strong>{" "}
                      {slide.problem}
                    </p>
                    <p
                      className={cn(
                        "mt-2 text-xs leading-relaxed",
                        isWarm ? "text-[#64736A]" : "text-[#D8E1D8]",
                      )}
                    >
                      <strong className={isWarm ? "text-[#14221B]" : "text-white"}>With Zest:</strong>{" "}
                      {slide.workflow}
                    </p>
                  </div>

                  <span
                    className={cn(
                      "mt-6 inline-flex items-center gap-1.5 text-xs font-semibold",
                      isWarm ? "text-[#105641]" : "text-[#BDF9B5]",
                    )}
                  >
                    <span>Explore {slide.title.toLowerCase()}</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 16: Business Outcomes Editorial Grid (Zero Fabricated Percentages) */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#105641] uppercase dark:text-[#BDF9B5]">
              Clear Business Outcomes
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] text-foreground sm:text-4xl">
              Practical clarity—without exaggerated guarantees.
            </h2>
          </div>

          <div className="mt-10 grid divide-y divide-border border-y border-border md:grid-cols-2 md:divide-x lg:grid-cols-4 lg:divide-y-0">
            {OUTCOMES.map((item) => (
              <div key={item.number} className="p-6">
                <span className="font-mono text-xs font-semibold text-[#105641] dark:text-[#BDF9B5]">
                  {item.number}
                </span>
                <h3 className="mt-3 text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-text-secondary sm:text-sm">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
