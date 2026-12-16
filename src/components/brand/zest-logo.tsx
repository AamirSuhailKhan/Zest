import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

export interface ZestLogoProps {
  /** Lockup layout: standalone mark, wordmark only, compact badge, or horizontal lockup. */
  variant?: "mark" | "wordmark" | "horizontal" | "compact";
  /** Surface tone: default signal-yellow + obsidian, inverse for dark panels, or mono ink. */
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
 * Original Zest emblem ("Conversation Relay"):
 * Two linked faceted message planes connected by a directional Z-relay vector,
 * rendered on high-contrast Signal Yellow (#FACC15) with Deep Ink (#0E1116)
 * and a Sky/Slate Blue signal node (#0369A1 / #38BDF8).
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
      : "bg-[#FACC15] text-[#0E1116] border border-[#EAB308] shadow-[0_1px_2px_rgba(14,17,22,0.08)]";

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
        className="size-[66%]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="3.5"
          y="4.5"
          width="9"
          height="6.5"
          rx="1.75"
          fill="currentColor"
          fillOpacity={tone === "mono" ? 0.25 : 0.14}
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <rect
          x="11.5"
          y="13"
          width="9"
          height="6.5"
          rx="1.75"
          fill="currentColor"
          fillOpacity={tone === "mono" ? 0.25 : 0.14}
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="M12.5 7.75H16.5L7.5 16.25H11.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="17.25" cy="7.75" r="2.15" fill={tone === "mono" ? "#38BDF8" : "#0369A1"} />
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
          "inline-flex items-baseline gap-1 font-display font-bold tracking-[-0.04em] select-none",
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
          "font-display font-bold tracking-[-0.04em]",
          WORDMARK_SIZE[size],
          textTone,
        )}
      >
        {BRAND.name}
      </span>
    </span>
  );
}
