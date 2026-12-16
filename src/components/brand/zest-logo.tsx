import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

export interface ZestLogoProps {
  /** Lockup layout: standalone mark, wordmark only, compact badge, or horizontal lockup. */
  variant?: "mark" | "wordmark" | "horizontal" | "compact";
  /** Surface tone: default emerald, inverse mint-on-midnight, or monochrome ink. */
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
 * Original Zest emblem ("Conversation Momentum"):
 * Three precision-angled geometric ribbons conveying connected customer dialogues,
 * pipeline handoff, and forward commercial momentum — without copying Cyera's circle
 * or WhatsApp's phone/chat bubble.
 */
export function ZestMark({
  className,
  tone = "default",
}: {
  className?: string;
  tone?: "default" | "mono" | "inverse";
}) {
  const containerStyle =
    tone === "inverse"
      ? "bg-[#BDF9B5] text-[#071F19]"
      : tone === "mono"
        ? "bg-foreground text-background"
        : "bg-[#105641] text-[#BDF9B5] shadow-soft-1";

  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-[7px]",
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
          strokeWidth="2.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="17.5" cy="7" r="2" fill="currentColor" />
        <circle cx="6.5" cy="17" r="2" fill="currentColor" />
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
  const textTone =
    tone === "inverse" ? "text-[#F6F5EF]" : "text-foreground";

  if (variant === "mark") {
    return <ZestMark tone={tone} className={cn(MARK_SIZE[size], className)} />;
  }

  if (variant === "wordmark") {
    return (
      <span
        className={cn(
          "font-sans font-semibold tracking-[-0.035em]",
          WORDMARK_SIZE[size],
          textTone,
          className,
        )}
      >
        {BRAND.name}
      </span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center select-none",
        variant === "compact" ? "gap-2" : "gap-2.5",
        className,
      )}
    >
      <ZestMark tone={tone} className={MARK_SIZE[size]} />
      <span
        className={cn(
          "font-sans font-semibold tracking-[-0.035em] leading-none",
          WORDMARK_SIZE[size],
          textTone,
        )}
      >
        {BRAND.name}
      </span>
    </span>
  );
}
