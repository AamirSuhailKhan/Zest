import Link from "next/link";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";

import { SOLUTIONS_CATALOG } from "@/lib/commercial/catalogs";
import { BILLING_TRANSPARENCY } from "@/lib/commercial/plans";

export function ZeroStoriesGrid() {
  const featured = SOLUTIONS_CATALOG[0]; // Real Estate
  const remaining = SOLUTIONS_CATALOG.slice(1); // Coaching, Agencies, E-Commerce, Local Businesses

  return (
    <section className="border-b border-[#E2E6ED] bg-[#F5F6F8] py-20 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
              Industry Solutions
            </p>
            <h2 className="mt-2.5 text-[clamp(2rem,4vw,3.25rem)] font-bold tracking-[-0.04em] text-[#0E1116]">
              Practical workflows tailored to Indian teams.
            </h2>
          </div>

          <Link
            href="/solutions"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E6ED] bg-white px-4 py-2 text-xs font-semibold text-[#0E1116] transition-colors hover:border-[#38BDF8] hover:bg-[#E0F2FE] hover:text-[#0369A1]"
          >
            <span>View all 5 solutions</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-12">
          {/* Featured Real Estate Playbook */}
          <Link
            href={`/solutions/${featured.slug}`}
            className="group flex flex-col justify-between rounded-[22px] border border-[#E2E6ED] bg-white p-6 transition-colors hover:border-[#38BDF8] lg:col-span-7 sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-[#FEF9C3] px-3 py-1 font-mono text-[11px] font-bold text-[#0E1116] ring-1 ring-[#FDE047]">
                  {featured.shortLabel}
                </span>
                <span className="text-xs font-medium text-[#64748B]">{featured.audience}</span>
              </div>

              <h3 className="mt-5 text-2xl font-bold tracking-[-0.03em] text-[#0E1116] sm:text-3xl">
                {featured.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5563]">{featured.summary}</p>

              <div className="mt-6 rounded-2xl border border-[#E2E6ED] bg-[#F5F6F8] p-5 transition-transform duration-200 group-hover:scale-[1.01]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E6ED] pb-3 text-xs">
                  <span className="font-bold text-[#0E1116]">
                    Example enquiry: {featured.sampleEnquiry.customerName}
                  </span>
                  <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#0369A1]">
                    {featured.sampleEnquiry.tag}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#4B5563]">
                  &ldquo;{featured.sampleEnquiry.message}&rdquo;
                </p>
                <p className="mt-3 rounded-xl bg-[#FEF9C3] px-3 py-2 text-[11px] font-semibold text-[#0E1116]">
                  Follow-up: {featured.sampleEnquiry.followUpNote}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#E2E6ED] pt-4 text-xs font-bold text-[#0E1116]">
              <span>Explore {featured.shortLabel.toLowerCase()} workflow</span>
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-[#FACC15] text-[#0E1116] ring-1 ring-[#EAB308]">
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Direct Billing Transparency Highlight */}
          <div className="flex flex-col justify-between rounded-[22px] border border-[#BAE6FD] bg-[#E0F2FE] p-6 text-[#0E1116] lg:col-span-5 sm:p-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38BDF8] bg-white px-3 py-1 font-mono text-[11px] font-bold text-[#0369A1]">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                Transparent Economics
              </span>
              <p className="mt-6 text-2xl leading-[1.2] font-bold tracking-[-0.03em] text-[#0E1116] sm:text-3xl">
                Connect your own WhatsApp Business number and pay Meta directly—without middleman
                markups.
              </p>
              <p className="mt-4 text-xs leading-relaxed text-[#0369A1]">
                {BILLING_TRANSPARENCY.metaCharges}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5 border-t border-[#BAE6FD] pt-5">
              <Link
                href="/pricing"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#FACC15] px-5 text-xs font-bold text-[#0E1116] ring-1 ring-[#EAB308] hover:bg-[#EAB308]"
              >
                <span>See provisional plans</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/compare"
                className="inline-flex min-h-[42px] items-center rounded-full border border-[#0369A1]/25 bg-white px-4 text-xs font-semibold text-[#0369A1] hover:bg-[#F5F6F8]"
              >
                Compare options
              </Link>
            </div>
          </div>

          {/* Coaching, Agencies, E-Commerce, Local Businesses */}
          {remaining.map((v, i) => (
            <Link
              key={v.slug}
              href={`/solutions/${v.slug}`}
              className="group flex flex-col justify-between rounded-[18px] border border-[#E2E6ED] bg-white p-5 transition-colors hover:border-[#38BDF8] lg:col-span-3"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="font-bold text-[#0369A1]">0{i + 2} · {v.shortLabel}</span>
                  <span className="text-[#64748B] tabular-nums">{v.sampleEnquiry.dealValueInr}</span>
                </div>
                <h3 className="mt-3 text-base font-bold tracking-[-0.02em] text-[#0E1116]">
                  {v.headline}
                </h3>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#4B5563]">
                  {v.summary}
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-[#E2E6ED] pt-3 text-xs font-bold text-[#0E1116]">
                <span>View workflow</span>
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
