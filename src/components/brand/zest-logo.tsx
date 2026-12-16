import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";

export interface ZestLogoProps {
  /** Lockup layout: standalone mark, wordmark only, compact badge, or horizontal lockup. */
  variant?: "mark" | "wordmark" | "horizontal" | "compact";
  /** Surface tone: default brand accent, monochrome ink, or inverse white-on-dark. */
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
  sm: "text-sm",
  md: "text-base",
  lg: "text-xl",
} as const;

/**
 * Original Zest emblem ("Spark Nexus"): two crisp geometric conversational
 * ribbons intersecting into a forward momentum Z-vector — distinct from any
 * chat bubble or messaging app icon.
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
      ? "bg-white text-[#141413]"
      : tone === "mono"
        ? "bg-foreground text-background"
        : "bg-primary text-primary-foreground shadow-soft-1";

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
        className="size-[62%]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5.5 6.75H16.25C17.2 6.75 17.65 7.9 16.95 8.55L7.05 15.45C6.35 16.1 6.8 17.25 7.75 17.25H18.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18.25" cy="6.75" r="1.75" fill="currentColor" />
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
    tone === "inverse" ? "text-white" : "text-foreground";

  if (variant === "mark") {
    return <ZestMark tone={tone} className={cn(MARK_SIZE[size], className)} />;
  }

  if (variant === "wordmark") {
    return (
      <span
        className={cn(
          "font-display font-semibold tracking-[-0.03em]",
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
        variant === "compact" ? "gap-1.5" : "gap-2.5",
        className,
      )}
    >
      <ZestMark tone={tone} className={MARK_SIZE[size]} />
      <span
        className={cn(
          "font-display font-semibold tracking-[-0.03em] leading-none",
          WORDMARK_SIZE[size],
          textTone,
        )}
      >
        {BRAND.name}
      </span>
    </span>
  );
}
