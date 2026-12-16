import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";

import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";
import { BILLING_TRANSPARENCY } from "@/lib/commercial/plans";

export function ZeroStoriesGrid() {
  const featured = SOLUTIONS_CATALOG[0]; // Real Estate
  const compact = SOLUTIONS_CATALOG.slice(1, 4); // Coaching, Agencies, E-Commerce
  const localBiz = SOLUTIONS_CATALOG[4]; // Local Businesses

  return (
    <section className="border-b border-[#E2E6ED] bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
              Built for Indian SMB Workflows
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.04em] text-[#0E1116] sm:text-5xl">
              Real workflows for teams closing on WhatsApp every day.
            </h2>
          </div>

          <Link
            href="/solutions"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E6ED] bg-[#F5F6F8] px-4 py-2 text-xs font-semibold text-[#0E1116] transition-colors hover:border-[#38BDF8] hover:bg-[#EFF6FF] hover:text-[#0369A1]"
          >
            <span>All 5 vertical playbooks</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Editorial Playbook Grid */}
        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Featured Large Story / Playbook Card */}
          <Link
            href={`/solutions/${featured.slug}`}
            className="group relative flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#E2E6ED] bg-[#F5F6F8] p-6 transition-colors hover:border-[#38BDF8] lg:col-span-7 sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#FEF9C3] px-3 py-1 font-mono text-[11px] font-semibold text-[#0E1116] ring-1 ring-[#FDE047]">
                  Featured Playbook · {featured.shortLabel}
                </span>
                <span className="font-mono text-xs font-semibold text-[#4B5563]">
                  {featured.audience}
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-bold tracking-[-0.03em] text-[#0E1116] sm:text-3xl">
                {featured.headline}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#4B5563]">
                {featured.summary}
              </p>

              {/* Sample live enquiry snapshot card with gentle hover zoom */}
              <div className="mt-7 overflow-hidden rounded-2xl border border-[#E2E6ED] bg-white p-5 transition-transform duration-300 group-hover:scale-[1.01]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E6ED] pb-3 text-xs">
                  <span className="font-bold text-[#0E1116]">
                    {featured.sampleEnquiry.customerName}
                  </span>
                  <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0369A1]">
                    {featured.sampleEnquiry.tag}
                  </span>
                  <span className="font-mono font-bold text-[#0E1116] tabular-nums">
                    {featured.sampleEnquiry.dealValueInr}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#4B5563]">
                  &ldquo;{featured.sampleEnquiry.message}&rdquo;
                </p>
                <p className="mt-3 rounded-xl bg-[#FEF9C3] px-3 py-2 font-mono text-[11px] font-medium text-[#0E1116]">
                  Next: {featured.sampleEnquiry.followUpNote}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#E2E6ED] pt-4 text-xs font-semibold text-[#0E1116]">
              <span>Inspect Real Estate workflow</span>
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#0E1116] text-white transition-colors group-hover:bg-[#FACC15] group-hover:text-[#0E1116]">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Highlighted Ice Blue Pull-Statement Card */}
          <div className="flex flex-col justify-between rounded-[20px] border border-[#BAE6FD] bg-[#E0F2FE] p-6 text-[#0E1116] lg:col-span-5 sm:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8] bg-white px-3 py-1 font-mono text-[11px] font-semibold text-[#0369A1]">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Zero Reseller Markup
              </span>
              <blockquote className="mt-6 text-2xl leading-[1.2] font-bold tracking-[-0.03em] text-[#0E1116] sm:text-3xl">
                &ldquo;Connect your own WhatsApp Cloud API credentials and pay Meta directly—starting from ₹299/month per workspace.&rdquo;
              </blockquote>
              <p className="mt-4 text-xs leading-relaxed text-[#0369A1]">
                {BILLING_TRANSPARENCY.metaCharges}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5 border-t border-[#BAE6FD] pt-5">
              <Link
                href="/pricing"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#FACC15] px-4 text-xs font-bold text-[#0E1116] ring-1 ring-[#EAB308] transition-colors hover:bg-[#EAB308]"
              >
                <span>See INR plans</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/compare"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#0369A1]/25 bg-white px-4 text-xs font-semibold text-[#0369A1] transition-colors hover:bg-[#EFF6FF]"
              >
                <span>Compare Cloud API</span>
              </Link>
            </div>
          </div>

          {/* 3+1 Compact Vertical Cards */}
          {[...compact, localBiz].map((v, i) => (
            <Link
              key={v.slug}
              href={`/solutions/${v.slug}`}
              className="group flex flex-col justify-between rounded-[18px] border border-[#E2E6ED] bg-white p-5 transition-colors hover:border-[#38BDF8] hover:bg-[#F5F6F8] lg:col-span-3"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="font-semibold text-[#0369A1]">0{i + 2} · {v.shortLabel}</span>
                  <span className="text-[#8A94A6] tabular-nums">{v.sampleEnquiry.dealValueInr}</span>
                </div>
                <h3 className="mt-3 text-base font-bold tracking-[-0.02em] text-[#0E1116]">
                  {v.headline}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#4B5563]">
                  {v.summary}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#E2E6ED] pt-3 text-xs font-semibold text-[#0E1116]">
                <span>{v.sampleEnquiry.pipelineStage}</span>
                <ArrowRight
                  className="size-3.5 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
