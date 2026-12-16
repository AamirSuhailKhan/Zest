import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

export interface ZestLogoProps {
  /** Lockup layout: standalone mark, wordmark only, compact badge, or horizontal lockup. */
  variant?: "mark" | "wordmark" | "horizontal" | "compact";
  /** Surface tone: default signal-yellow + obsidian, inverse yellow-on-dark, or monochrome ink. */
  tone?: "default" | "mono" | "inverse";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const MARK_SIZE = {
  sm: "size-6",
  md: "size-7",
  lg: "size-9",
} as const;

const WORDMARK_SIZE = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-2xl",
} as const;

/**
 * Original Zest Swiss-grid emblem:
 * Crisp Obsidian ink path on Signal Yellow (always high-contrast #0E1116 on #FACC15)
 * with a crisp Sky Blue secondary endpoint node.
 */
export function ZestMark({
  className,
  tone = "default",
}: {
  className?: string;
  tone?: "default" | "mono" | "inverse";
}) {
  const containerStyle =
    tone === "mono"
      ? "bg-[#0E1116] text-[#FACC15] border border-[#0E1116]"
      : tone === "inverse"
        ? "bg-[#FACC15] text-[#0E1116] border border-[#EAB308]"
        : "bg-[#FACC15] text-[#0E1116] border border-[#EAB308]/80 shadow-[0_1px_2px_rgba(14,17,22,0.08)]";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[8px]",
        containerStyle,
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="size-[64%]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5 7H17.5L6.5 17H19"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="17.5" cy="7" r="2.1" fill={tone === "mono" ? "#38BDF8" : "#0369A1"} />
        <circle cx="6.5" cy="17" r="2.1" fill="currentColor" />
      </svg>
    </span>
  );
}

export function ZestLogo({
  variant = "horizontal",
  tone = "default",
  size = "md",
  className,
}: ZestLogoProps) {
  const textTone = tone === "inverse" ? "text-white" : "text-foreground";

  if (variant === "mark") {
    return <ZestMark tone={tone} className={cn(MARK_SIZE[size], className)} />;
  }

  if (variant === "wordmark") {
    return (
      <span
        className={cn(
          "inline-flex items-baseline gap-1 font-semibold tracking-[-0.04em] select-none",
          WORDMARK_SIZE[size],
          textTone,
          className,
        )}
      >
        <span>{BRAND.name}</span>
        <span className="size-1.5 rounded-full bg-[#FACC15]" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center select-none",
        variant === "compact" ? "gap-1.5" : "gap-2.5",
        className,
      )}
    >
      <ZestMark tone={tone} className={MARK_SIZE[size]} />
      <span
        className={cn(
          "font-semibold tracking-[-0.04em]",
          WORDMARK_SIZE[size],
          textTone,
        )}
      >
        {BRAND.name}
      </span>
    </span>
  );
}
