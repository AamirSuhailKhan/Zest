"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Bot, GitBranch, Inbox, Kanban, Megaphone, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface UpdateCard {
  id: string;
  tag: string;
  title: string;
  desc: string;
  href: string;
  icon: typeof Inbox;
  visualType: "inbox" | "pipeline" | "flows" | "automations" | "ai" | "cloud";
}

const CAPABILITY_CARDS: readonly UpdateCard[] = [
  {
    id: "inbox",
    tag: "Core Module",
    title: "Multi-agent Shared Inbox",
    desc: "Assign enquiries, share private team notes, monitor the 24h customer reply timer, and reply cleanly.",
    href: "/#feature-tabs",
    icon: Inbox,
    visualType: "inbox",
  },
  {
    id: "pipeline",
    tag: "Sales CRM",
    title: "Kanban Deal Pipelines",
    desc: "Drag opportunities from first WhatsApp enquiry to conversion with live rupee totals and owners.",
    href: "/demo",
    icon: Kanban,
    visualType: "pipeline",
  },
  {
    id: "flows",
    tag: "Beta Builder",
    title: "Interactive WhatsApp Flows",
    desc: "Design menu branching, quick-reply choices, and automated lead qualification visually.",
    href: "/#feature-tabs",
    icon: GitBranch,
    visualType: "flows",
  },
  {
    id: "automations",
    tag: "Workflows",
    title: "Rule-Based Follow-Ups",
    desc: "Tag leads automatically and trigger compliant template follow-ups when customers go quiet.",
    href: "/#feature-tabs",
    icon: Megaphone,
    visualType: "automations",
  },
  {
    id: "ai",
    tag: "Optional BYO Key",
    title: "Suggested AI Replies",
    desc: "Attach your own OpenAI or Anthropic key for FAQ draft replies—with one-click human takeover.",
    href: "/#feature-tabs",
    icon: Bot,
    visualType: "ai",
  },
  {
    id: "cloud",
    tag: "Direct Connection",
    title: "Official Meta Cloud API",
    desc: "Zero per-message Zest markup—connect your WABA credentials directly with encrypted token storage.",
    href: "/help",
    icon: ShieldCheck,
    visualType: "cloud",
  },
] as const;

export function UpdatesCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (nextIdx: number) => {
    const bounded = Math.max(0, Math.min(CAPABILITY_CARDS.length - 1, nextIdx));
    setActiveIndex(bounded);
    const el = scrollerRef.current;
    if (!el) return;
    const child = el.children[bounded] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };

  return (
    <section className="border-b border-[#D8E1D8] bg-[#F6F5EF] py-16 text-[#14221B] dark:border-border dark:bg-background dark:text-foreground sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wider text-[#105641] uppercase dark:text-[#BDF9B5]">
              Built into the platform
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
              Explore every{" "}
              <span className="font-serif italic text-[#105641] dark:text-[#BDF9B5]">
                connected capability
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous platform capability"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D8E1D8] bg-white text-[#14221B] transition-colors hover:bg-[#ECECE3] disabled:opacity-40 dark:border-border dark:bg-surface dark:text-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex + 1)}
              disabled={activeIndex >= CAPABILITY_CARDS.length - 1}
              aria-label="Next platform capability"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D8E1D8] bg-white text-[#14221B] transition-colors hover:bg-[#ECECE3] disabled:opacity-40 dark:border-border dark:bg-surface dark:text-foreground"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          tabIndex={0}
          aria-label="Platform capabilities carousel"
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              scrollToCard(activeIndex + 1);
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              scrollToCard(activeIndex - 1);
            }
          }}
          className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 focus-visible:ring-2 focus-visible:ring-[#105641] focus-visible:outline-none"
        >
          {CAPABILITY_CARDS.map((card, i) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.id}
                href={card.href}
                onFocus={() => setActiveIndex(i)}
                className={cn(
                  "group flex w-[84vw] max-w-[330px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#D8E1D8] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#105641]/40 hover:shadow-soft-2 dark:border-border dark:bg-surface sm:w-[320px]",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[11px]">
                      {card.tag}
                    </Badge>
                    <Icon className="size-4 text-[#105641] dark:text-[#BDF9B5]" aria-hidden="true" />
                  </div>

                  {/* Original miniature capability graphic */}
                  <div className="mt-4 flex h-24 items-center justify-center rounded-xl border border-[#D8E1D8]/80 bg-[#F6F5EF] px-4 dark:border-border dark:bg-background">
                    {card.visualType === "inbox" ? (
                      <div className="w-full space-y-1.5">
                        <div className="h-2.5 w-3/4 rounded-full bg-[#105641]/25 dark:bg-[#BDF9B5]/30" />
                        <div className="ml-auto h-2.5 w-2/3 rounded-full bg-[#105641] dark:bg-[#BDF9B5]" />
                      </div>
                    ) : card.visualType === "pipeline" ? (
                      <div className="grid w-full grid-cols-3 gap-2">
                        <div className="h-12 rounded-md border border-[#D8E1D8] bg-white p-1.5 dark:border-border dark:bg-surface">
                          <div className="h-2 w-full rounded bg-[#105641]/25" />
                        </div>
                        <div className="h-12 rounded-md border border-[#105641]/40 bg-[#E5F2EB] p-1.5 dark:bg-[#10392E]">
                          <div className="h-2 w-3/4 rounded bg-[#105641] dark:bg-[#BDF9B5]" />
                        </div>
                        <div className="h-12 rounded-md border border-[#D8E1D8] bg-white p-1.5 dark:border-border dark:bg-surface" />
                      </div>
                    ) : card.visualType === "flows" ? (
                      <div className="flex items-center gap-2">
                        <span className="size-4 rounded-full border-2 border-[#105641] dark:border-[#BDF9B5]" />
                        <span className="h-0.5 w-8 bg-[#45A982]" />
                        <span className="h-6 w-12 rounded-md border border-[#105641] bg-[#E5F2EB] dark:bg-[#10392E]" />
                        <span className="h-0.5 w-8 bg-[#45A982]" />
                        <span className="size-4 rounded bg-[#105641] dark:bg-[#BDF9B5]" />
                      </div>
                    ) : (
                      <div className="flex w-full items-center justify-between px-2">
                        <div className="h-3 w-20 rounded-full bg-[#105641]/20 dark:bg-[#45A982]/30" />
                        <div className="h-6 w-12 rounded-full bg-[#105641] dark:bg-[#BDF9B5]" />
                      </div>
                    )}
                  </div>

                  <h3 className="mt-4 text-base font-semibold text-[#14221B] dark:text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#64736A] dark:text-text-secondary">
                    {card.desc}
                  </p>
                </div>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#105641] group-hover:underline dark:text-[#BDF9B5]">
                  <span>Inspect workflow</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
