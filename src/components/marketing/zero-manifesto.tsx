"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface ManifestoToken {
  text: string;
  accent?: "yellow" | "blue";
}

const MANIFESTO_TOKENS: readonly ManifestoToken[] = [
  { text: "Personal" },
  { text: "phones" },
  { text: "were" },
  { text: "never" },
  { text: "built" },
  { text: "to" },
  { text: "run" },
  { text: "revenue." },
  { text: "Buried" },
  { text: "enquiries," },
  { text: "forgotten" },
  { text: "callbacks," },
  { text: "and" },
  { text: "reseller markups", accent: "yellow" },
  { text: "quietly" },
  { text: "drain" },
  { text: "growing" },
  { text: "teams." },
  { text: "Zest" },
  { text: "turns" },
  { text: "your" },
  { text: "official WhatsApp", accent: "blue" },
  { text: "into" },
  { text: "shared" },
  { text: "memory," },
  { text: "visual pipelines,", accent: "blue" },
  { text: "and" },
  { text: "0% markup control.", accent: "yellow" },
];

function ScrubWord({
  token,
  index,
  total,
  progress,
  reducedMotion,
}: {
  token: ManifestoToken;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const start = (index / total) * 0.85;
  const end = Math.min(1, start + 0.16);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);

  if (reducedMotion) {
    return (
      <span
        className={cn(
          "mr-[0.26em] inline-block",
          token.accent === "yellow" &&
            "rounded-lg bg-[#FEF9C3] px-2 py-0.5 text-[#0E1116] ring-1 ring-[#FDE047]",
          token.accent === "blue" &&
            "rounded-lg bg-[#E0F2FE] px-2 py-0.5 text-[#0369A1] ring-1 ring-[#BAE6FD]",
        )}
      >
        {token.text}
      </span>
    );
  }

  return (
    <motion.span
      style={{ opacity }}
      className={cn(
        "mr-[0.26em] inline-block transition-colors duration-200",
        token.accent === "yellow" &&
          "rounded-lg bg-[#FEF9C3] px-2 py-0.5 text-[#0E1116] ring-1 ring-[#FDE047]",
        token.accent === "blue" &&
          "rounded-lg bg-[#E0F2FE] px-2 py-0.5 text-[#0369A1] ring-1 ring-[#BAE6FD]",
      )}
    >
      {token.text}
    </motion.span>
  );
}

export function ZeroManifesto() {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.82", "end 0.52"],
  });

  return (
    <section
      ref={containerRef}
      className="border-b border-[#E2E6ED] bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E6ED] pb-4">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
              Why Zest Exists · Old Way vs Direct Control
            </span>
            <span className="font-mono text-xs text-[#8A94A6] tabular-nums">
              SCROLL TO ILLUMINATE
            </span>
          </div>

          <h2 className="text-3xl leading-[1.22] font-bold tracking-[-0.035em] text-[#0E1116] sm:text-4xl lg:text-[2.75rem]">
            {MANIFESTO_TOKENS.map((token, idx) => (
              <ScrubWord
                key={`${token.text}-${idx}`}
                token={token}
                index={idx}
                total={MANIFESTO_TOKENS.length}
                progress={scrollYProgress}
                reducedMotion={reducedMotion}
              />
            ))}
          </h2>

          <div className="mt-10 grid gap-4 border-t border-[#E2E6ED] pt-6 sm:grid-cols-3">
            {[
              {
                label: "Old Way",
                text: "Leads stranded on individual phones with duplicate or missed callbacks.",
              },
              {
                label: "Zest Way",
                text: "Shared browser inbox with clear owners, internal notes, and live SLA.",
              },
              {
                label: "Direct Economics",
                text: "Pay official Meta template rates directly — zero reseller markup.",
              },
            ].map((item, idx) => (
              <div key={item.label} className="space-y-1">
                <p
                  className={cn(
                    "font-mono text-[11px] font-semibold uppercase",
                    idx === 0
                      ? "text-[#8A94A6]"
                      : idx === 1
                        ? "text-[#0369A1]"
                        : "text-[#0E1116]",
                  )}
                >
                  {item.label}
                </p>
                <p className="text-xs leading-relaxed text-[#4B5563]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
