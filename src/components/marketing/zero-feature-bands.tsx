"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Bot, Megaphone, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

const CAMPAIGNS = [
  {
    name: "Weekend Site-Visit Invite",
    audience: "Whitefield 3BHK enquiries",
    copy: "Hi Rohan, Saturday 11:00 AM sample flat slots are open. Reply YES to confirm your visit.",
    sent: 318,
    delivered: 304,
    read: 261,
  },
  {
    name: "Batch Orientation Alert",
    audience: "Foundation Batch parents",
    copy: "Hi Meera, Evening Foundation Batch starts Monday at 5:30 PM. View fee schedule inside.",
    sent: 490,
    delivered: 472,
    read: 388,
  },
] as const;

export function ZeroFeatureBands() {
  const [campIdx, setCampIdx] = useState(0);
  const [aiPaused, setAiPaused] = useState(false);

  const camp = CAMPAIGNS[campIdx] ?? CAMPAIGNS[0];

  return (
    <div className="divide-y divide-[#E2E6ED] border-b border-[#E2E6ED]">
      {/* Campaigns Section — Soft Yellow Surface */}
      <section className="bg-[#FEF9C3]/70 py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EAB308] bg-[#FACC15] px-3 py-1 font-mono text-xs font-bold text-[#0E1116]">
              <Megaphone className="size-3.5" aria-hidden="true" />
              Campaigns
            </span>
            <h2 className="mt-4 text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold tracking-[-0.04em] text-[#0E1116]">
              Send approved updates without middleman markups.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              Message opted-in buyer lists with Meta-approved WhatsApp templates. Preview variables
              accurately and pay official WhatsApp fees directly on your own account.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {CAMPAIGNS.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setCampIdx(idx)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-bold transition-colors",
                    campIdx === idx
                      ? "bg-[#0E1116] text-white"
                      : "border border-[#EAB308]/40 bg-white text-[#0E1116]",
                  )}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-[22px] border border-[#EAB308]/40 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E6ED] pb-3 text-xs">
              <span className="font-bold text-[#0E1116]">{camp.audience}</span>
              <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0369A1]">
                Sample Preview · Not Sent
              </span>
            </div>
            <p className="mt-4 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-4 text-xs leading-relaxed text-[#0E1116]">
              {camp.copy}
            </p>
            <div className="mt-4 grid grid-cols-3 gap-3 text-center">
              {[
                { label: "Sent", value: camp.sent },
                { label: "Delivered", value: camp.delivered },
                { label: "Read", value: camp.read },
              ].map((m) => (
                <div key={m.label} className="rounded-xl border border-[#E2E6ED] bg-white p-3">
                  <p className="text-[11px] text-[#64748B]">{m.label}</p>
                  <p className="mt-1 font-mono text-lg font-bold text-[#0E1116] tabular-nums">
                    {m.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Optional AI Section — Clean White Asymmetric Composition */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
          <div className="order-2 rounded-[22px] border border-[#E2E6ED] bg-[#F5F6F8] p-6 lg:order-1">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#0369A1]">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Composer Draft Preview
              </span>
              <button
                type="button"
                onClick={() => setAiPaused((prev) => !prev)}
                className="rounded-full bg-[#FACC15] px-3 py-1 font-mono text-[11px] font-bold text-[#0E1116] ring-1 ring-[#EAB308]"
              >
                {aiPaused ? "Show AI suggestion" : "Switch to manual"}
              </button>
            </div>

            <div className="rounded-2xl border border-[#BAE6FD] bg-white p-5">
              <p className="text-xs font-semibold text-[#0369A1]">
                {aiPaused ? "Agent Typing Manually" : "Optional Suggested Reply"}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#0E1116]">
                {aiPaused
                  ? "Manual mode active — your team writes directly with zero automatic AI replies."
                  : "Hi Rohan! Saturday 11:00 AM is available for our Whitefield 3BHK east-facing sample flat. I have shared the brochure right below."}
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3 py-1 font-mono text-xs font-bold text-[#0369A1]">
              <Bot className="size-3.5" aria-hidden="true" />
              Optional AI Assistance
            </span>
            <h2 className="mt-4 text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold tracking-[-0.04em] text-[#0E1116]">
              Faster answers, with your team always in charge.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B5563]">
              Inbox, pipelines, campaigns, and automations run completely without AI. When you want
              help drafting replies from your own documents, connect your own provider key cleanly.
            </p>
            <Link
              href="/pricing"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#0E1116] hover:text-[#0369A1]"
            >
              <span>Review transparent plans &amp; billing</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
