import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

import { MarketingShell } from "@/components/marketing/marketing-shell";

export const metadata: Metadata = {
  title: "About Zest",
  description:
    "How Zest builds a calm, clear WhatsApp workspace powered directly by the official WhatsApp Business Cloud API.",
  alternates: { canonical: "/about" },
  robots: { index: true, follow: true },
};

export default function AboutPage() {
  return (
    <MarketingShell>
      <div className="mx-auto max-w-4xl space-y-12 px-4 py-14 sm:px-6 sm:py-24">
        <div>
          <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-[#E0F2FE] px-3 py-1 font-mono text-xs font-semibold text-[#0369A1]">
            About Zest
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-[-0.04em] text-[#0E1116] sm:text-6xl">
            Every WhatsApp chat,{" "}
            <span className="rounded-lg bg-[#FEF9C3] px-2 py-0.5 ring-1 ring-[#FDE047]">
              turned into organized growth.
            </span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#4B5563] sm:text-lg">
            Businesses across India close deals, book site visits, confirm coaching admissions, and
            serve repeat buyers on WhatsApp every single day—yet most teams still juggle chats on
            personal phones without shared visibility or pipeline discipline.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E2E6ED] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0E1116]">Built for Direct Control</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">
              Zest connects a simple team workspace directly to Meta&apos;s official WhatsApp Cloud API
              so businesses keep full control over customer contacts, chat history, and direct Meta
              message rates without extra markups.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E2E6ED] bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#0E1116]">Built for Long-Term Control</h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[#4B5563]">
              {[
                "Dedicated PostgreSQL database isolation and encrypted WhatsApp tokens.",
                "Optional AI reply drafts connected to your own AI account.",
                "Full customer CSV export anytime with zero platform lock-in.",
              ].map((pt) => (
                <li key={pt} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#0369A1]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-[20px] border border-[#BAE6FD] bg-[#EFF6FF] p-8 text-[#0E1116] sm:p-10">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
                <ShieldCheck className="size-4" />
                <span>Self-Guided Exploration</span>
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em]">
                Explore the Zest workspace yourself.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/demo"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FACC15] px-6 text-sm font-bold text-[#0E1116] ring-1 ring-[#EAB308] transition-colors hover:bg-[#EAB308]"
              >
                <span>Open interactive demo</span>
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </MarketingShell>
  );
}
