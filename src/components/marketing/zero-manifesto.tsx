"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface WordToken {
  text: string;
  tone?: "yellow" | "blue";
}

const STATEMENT_WORDS: readonly WordToken[] = [
  { text: "Your" },
  { text: "business" },
  { text: "shouldn't" },
  { text: "run" },
  { text: "on" },
  { text: "scattered chats.", tone: "yellow" },
  { text: "New" },
  { text: "enquiries" },
  { text: "get" },
  { text: "buried." },
  { text: "Follow-ups" },
  { text: "get" },
  { text: "forgotten." },
  { text: "Customer" },
  { text: "information" },
  { text: "lives" },
  { text: "across" },
  { text: "different phones.", tone: "blue" },
  { text: "Zest" },
  { text: "brings" },
  { text: "your" },
  { text: "conversations,", tone: "blue" },
  { text: "customers" },
  { text: "and" },
  { text: "sales" },
  { text: "into" },
  { text: "one" },
  { text: "organized workspace.", tone: "yellow" },
];

function AnimatedStatementWord({
  token,
  index,
  total,
  progress,
  reducedMotion,
}: {
  token: WordToken;
  index: number;
  total: number;
  progress: MotionValue<number>;
  reducedMotion: boolean;
}) {
  const start = (index / total) * 0.82;
  const end = Math.min(1, start + 0.16);
  const opacity = useTransform(progress, [start, end], [0.24, 1]);

  const highlightClass =
    token.tone === "yellow"
      ? "rounded-lg bg-[#FEF9C3] px-2 py-0.5 text-[#0E1116]"
      : token.tone === "blue"
        ? "rounded-lg bg-[#E0F2FE] px-2 py-0.5 text-[#0369A1]"
        : "";

  if (reducedMotion) {
    return (
      <span className={cn("mr-[0.26em] inline-block", highlightClass)}>
        {token.text}
      </span>
    );
  }

  return (
    <motion.span style={{ opacity }} className={cn("mr-[0.26em] inline-block", highlightClass)}>
      {token.text}
    </motion.span>
  );
}

export function ZeroManifesto() {
  const reducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "end 0.55"],
  });

  return (
    <section
      ref={sectionRef}
      className="border-b border-[#E2E6ED] bg-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#0369A1] uppercase">
            Why teams move to Zest
          </p>

          <h2 className="mt-6 text-[clamp(1.85rem,4.2vw,3.4rem)] leading-[1.18] font-bold tracking-[-0.035em] text-[#0E1116]">
            {STATEMENT_WORDS.map((token, idx) => (
              <AnimatedStatementWord
                key={`${token.text}-${idx}`}
                token={token}
                index={idx}
                total={STATEMENT_WORDS.length}
                progress={scrollYProgress}
                reducedMotion={reducedMotion}
              />
            ))}
          </h2>
        </div>
      </div>
    </section>
  );
}
