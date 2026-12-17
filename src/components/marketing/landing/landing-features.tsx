"use client";

import Link from "next/link";
import { ArrowRight, Check, GitBranch, Inbox, Kanban, UserCheck } from "lucide-react";
import { motion } from "motion/react";

import { EASING, VIEWPORT_REVEAL, useReducedMotion } from "@/lib/motion";

export function LandingFeaturesGrid() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      aria-label="Core workspace features"
      className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
            Everything Connected
          </p>
          <motion.h2
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_REVEAL}
            transition={{ duration: 0.48, ease: EASING.emphasizedOut }}
            className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0E1116] sm:text-4xl"
          >
            Built so nothing falls between chats.
          </motion.h2>
        </div>
        <Link
          href="/demo"
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0369A1] hover:underline"
        >
          <span>Open interactive demo</span>
          <ArrowRight
            className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* Clean 2x2 Architectural Grid — calm white cards, zero per-card background textures */}
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {/* Card 1: Shared Inbox */}
        <motion.article
          tabIndex={0}
          data-testid="feature-card-inbox"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
          transition={{ duration: 0.48, ease: EASING.emphasizedOut }}
          className="group relative rounded-2xl border border-[#E2E6ED] bg-white p-6 transition-colors duration-200 hover:border-[#CBD5E1] focus-visible:border-[#0369A1] focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:outline-none sm:p-7"
        >
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0369A1]">
                  <Inbox className="size-4" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-[#E2E6ED] bg-[#F5F6F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#4B5563]">
                  Shared Inbox
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-[#0E1116]">
                All your messages. One place.
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                Assign customer chats clearly, write private team notes, and stop losing leads on
                personal phones.
              </p>
            </div>

            {/* Calm internal mini visual */}
            <div className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#0E1116]">Rohan Kulkarni</span>
                <span className="rounded bg-[#FEF9C3] px-2 py-0.5 text-[10px] font-semibold text-[#0E1116] ring-1 ring-[#FDE047] transition-transform duration-200 group-hover:translate-x-0.5">
                  Assigned · Ananya
                </span>
              </div>
              <p className="mt-1.5 text-[#4B5563] transition-transform duration-200 group-hover:translate-x-0.5">
                &ldquo;Can we schedule a Saturday walkthrough?&rdquo;
              </p>
            </div>

            <Link
              href="#connect"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0369A1]"
            >
              <span>Explore shared inbox</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </motion.article>

        {/* Card 2: Customer Management */}
        <motion.article
          tabIndex={0}
          data-testid="feature-card-crm"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
          transition={{ duration: 0.48, delay: 0.06, ease: EASING.emphasizedOut }}
          className="group relative rounded-2xl border border-[#E2E6ED] bg-white p-6 transition-colors duration-200 hover:border-[#CBD5E1] focus-visible:border-[#0369A1] focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:outline-none sm:p-7"
        >
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#0E1116]">
                  <UserCheck className="size-4" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-[#E2E6ED] bg-[#F5F6F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#4B5563]">
                  Customer Profiles
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-[#0E1116]">
                Know every customer.
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                Keep customer details, tags, custom fields, and past enquiries right next to the
                conversation.
              </p>
            </div>

            <div className="rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-3.5 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                {["Site Visit", "Bengaluru", "Permission verified"].map((tag, i) => (
                  <span
                    key={tag}
                    className={
                      i === 2
                        ? "inline-flex items-center gap-1 rounded bg-[#E0F2FE] px-2 py-0.5 text-[10px] font-semibold text-[#0369A1] transition-transform duration-200 group-hover:translate-x-0.5"
                        : "rounded bg-white px-2 py-0.5 text-[10px] font-medium text-[#0E1116] ring-1 ring-[#E2E6ED]"
                    }
                  >
                    {i === 2 ? <Check className="size-2.5" aria-hidden="true" /> : null}
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[#4B5563]">Full timeline updated automatically</p>
            </div>

            <Link
              href="#organize"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0369A1]"
            >
              <span>See customer records</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </motion.article>

        {/* Card 3: Sales Pipeline */}
        <motion.article
          tabIndex={0}
          data-testid="feature-card-pipeline"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
          transition={{ duration: 0.48, delay: 0.1, ease: EASING.emphasizedOut }}
          className="group relative rounded-2xl border border-[#E2E6ED] bg-white p-6 transition-colors duration-200 hover:border-[#CBD5E1] focus-visible:border-[#0369A1] focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:outline-none sm:p-7"
        >
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-[#FEF9C3] text-[#0E1116]">
                  <Kanban className="size-4" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-[#E2E6ED] bg-[#F5F6F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#4B5563]">
                  Sales Pipeline
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-[#0E1116]">
                Keep track of every opportunity.
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                Track every opportunity across clear stages and spot stalled follow-ups early.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] p-3 text-[11px]">
              <div className="rounded-lg border border-[#E2E6ED] bg-white p-2 text-[#64748B]">
                New enquiry
              </div>
              <div className="rounded-lg border border-[#BAE6FD] bg-[#E0F2FE]/60 p-2 font-semibold text-[#0369A1] transition-transform duration-200 group-hover:translate-x-0.5">
                Qualified · ₹1.2L
              </div>
              <div className="rounded-lg border border-[#FDE047] bg-[#FEF9C3]/75 p-2 font-semibold text-[#0E1116]">
                Closed deal
              </div>
            </div>

            <Link
              href="#convert"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0369A1]"
            >
              <span>Inspect deal stages</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </motion.article>

        {/* Card 4: Consent-Aware Automation */}
        <motion.article
          tabIndex={0}
          data-testid="feature-card-automation"
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
          transition={{ duration: 0.48, delay: 0.14, ease: EASING.emphasizedOut }}
          className="group relative rounded-2xl border border-[#E2E6ED] bg-white p-6 transition-colors duration-200 hover:border-[#CBD5E1] focus-visible:border-[#0369A1] focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:outline-none sm:p-7"
        >
          <div className="flex h-full flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex size-9 items-center justify-center rounded-xl bg-[#E0F2FE] text-[#0369A1]">
                  <GitBranch className="size-4" aria-hidden="true" />
                </span>
                <span className="rounded-full border border-[#E2E6ED] bg-[#F5F6F8] px-2.5 py-0.5 text-[11px] font-semibold text-[#4B5563]">
                  Follow-ups &amp; Flows
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-[#0E1116]">
                Less manual work. More time for customers.
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                Route enquiries automatically, check WhatsApp reply windows, and keep messages safe
                with clear permission rules.
              </p>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-xl border border-[#E2E6ED] bg-[#F5F6F8] px-3.5 py-3 text-xs">
              <span className="font-medium text-[#0E1116]">Reply window check</span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-0.5 font-semibold text-[#15803D] ring-1 ring-[#E2E6ED] transition-transform duration-200 group-hover:translate-x-0.5">
                <span className="size-1.5 rounded-full bg-[#15803D]" />
                <span>Ready</span>
              </span>
            </div>

            <Link
              href="#automate"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0369A1]"
            >
              <span>Try automation walkthrough</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
