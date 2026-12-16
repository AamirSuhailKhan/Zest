import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const ECOSYSTEM_ITEMS = [
  { label: "Meta WhatsApp Cloud API", detail: "Direct · 0% markup" },
  { label: "Supabase Postgres + RLS", detail: "Tenant isolated" },
  { label: "OpenAI / Anthropic BYO Key", detail: "Optional drafts" },
  { label: "Model Context Protocol", detail: "wacrm-mcp server" },
  { label: "AES-256-GCM Token Vault", detail: "Encrypted at rest" },
  { label: "REST API v1 + Webhooks", detail: "HMAC-SHA256 signed" },
  { label: "MIT Open Core Foundation", detail: "Full code ownership" },
  { label: "Country-Aware CSV Engine", detail: "Smart E.164 dedupe" },
] as const;

export function ZeroTrustMarquee() {
  const repeated = [...ECOSYSTEM_ITEMS, ...ECOSYSTEM_ITEMS];

  return (
    <section
      aria-label="Verified architecture and ecosystem standards"
      className="border-b border-[#E2E6ED] bg-white py-8"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] font-semibold tracking-wider text-[#8A94A6] uppercase">
            Built on transparent open-core &amp; official WhatsApp Cloud API infrastructure
          </p>
          <Link
            href="/compare"
            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[#0369A1] hover:underline"
          >
            <span>Compare against markup resellers</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Infinite CSS Marquee with left/right mask-image fade */}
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
              className="flex shrink-0 items-center gap-3 rounded-full border border-[#E2E6ED] bg-[#F5F6F8] px-4 py-2 text-[#4B5563] transition-colors duration-200 hover:border-[#38BDF8] hover:bg-[#EFF6FF] hover:text-[#0E1116]"
            >
              <span className="size-1.5 rounded-full bg-[#8A94A6]" aria-hidden="true" />
              <span className="text-xs font-semibold text-[#0E1116]">{item.label}</span>
              <span className="font-mono text-[11px] text-[#8A94A6]">{item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
