"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const GENUINE_INTEGRATIONS = [
  { label: "Official WhatsApp Cloud API", note: "Direct messaging connection" },
  { label: "Supabase", note: "Cloud database & authentication" },
  { label: "OpenAI-compatible APIs", note: "Optional draft assistance" },
  { label: "Anthropic", note: "Optional draft assistance" },
  { label: "REST API", note: "Workspace data sync" },
  { label: "Webhooks", note: "Automated event notifications" },
] as const;

export function ZeroTrustMarquee() {
  const repeated = [...GENUINE_INTEGRATIONS, ...GENUINE_INTEGRATIONS];

  return (
    <section
      aria-label="Supported platform connections"
      className="border-b border-[#E2E6ED] bg-white py-8"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-[#64748B] uppercase">
            Built with standard cloud technologies &amp; direct WhatsApp connectivity
          </p>
          <Link
            href="/compare"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0369A1] hover:underline"
          >
            <span>Compare Cloud API model</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div
        className="zest-marquee relative overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <div className="zest-marquee-track gap-3 px-4 py-1">
          {repeated.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="flex shrink-0 items-center gap-3 rounded-full border border-[#E2E6ED] bg-[#F5F6F8] px-4 py-2 transition-colors duration-200 hover:border-[#38BDF8] hover:bg-[#E0F2FE]/60"
            >
              <span className="size-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
              <span className="text-xs font-bold text-[#0E1116]">{item.label}</span>
              <span className="text-xs text-[#64748B]">{item.note}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
