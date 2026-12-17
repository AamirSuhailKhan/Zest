"use client";

import { memo } from "react";
import { cn } from "@/lib/utils";

export type PatternVariant =
  | "inbox"
  | "crm"
  | "pipeline"
  | "automation"
  | "industry-real-estate"
  | "industry-coaching"
  | "industry-agencies"
  | "industry-ecommerce"
  | "industry-local-businesses";

interface HoverPatternLayerProps {
  variant: PatternVariant;
  active?: boolean;
  className?: string;
}

/**
 * Architectural background pattern layer for Zest marketing cards.
 * Kept strictly subtle inside card bounds, activated cleanly on hover,
 * keyboard focus-within, or selected state without scaling or jitter.
 */
export const HoverPatternLayer = memo(function HoverPatternLayer({
  variant,
  active = false,
  className,
}: HoverPatternLayerProps) {
  return (
    <div
      aria-hidden="true"
      data-pattern={variant}
      data-active={active ? "true" : "false"}
      className={cn(
        "zl-pattern-layer pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-300",
        active
          ? "opacity-100"
          : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100",
        className,
      )}
    >
      {variant === "inbox" ? (
        <svg className="h-full w-full opacity-[0.45]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-inbox" width="64" height="56" patternUnits="userSpaceOnUse">
              <rect
                x="10"
                y="10"
                width="34"
                height="18"
                rx="6"
                fill="#E0F2FE"
                stroke="#0369A1"
                strokeOpacity="0.22"
              />
              <path
                d="M17 19h14M28 40h18"
                stroke="#0369A1"
                strokeOpacity="0.25"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="50" cy="18" r="3" fill="#FACC15" fillOpacity="0.55" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-inbox)" />
        </svg>
      ) : null}

      {variant === "crm" ? (
        <svg className="h-full w-full opacity-[0.48]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-crm" width="72" height="72" patternUnits="userSpaceOnUse">
              <path
                d="M72 0H0V72"
                fill="none"
                stroke="#0369A1"
                strokeOpacity="0.13"
                strokeWidth="1"
              />
              <circle
                cx="36"
                cy="36"
                r="14"
                fill="none"
                stroke="#EAB308"
                strokeOpacity="0.25"
                strokeWidth="1"
              />
              <circle cx="36" cy="36" r="2.5" fill="#0369A1" fillOpacity="0.32" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-crm)" />
        </svg>
      ) : null}

      {variant === "pipeline" ? (
        <svg className="h-full w-full opacity-[0.5]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-pipe" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="6" cy="6" r="1.4" fill="#0369A1" fillOpacity="0.24" />
              <circle cx="18" cy="18" r="1.4" fill="#EAB308" fillOpacity="0.36" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-pipe)" />
        </svg>
      ) : null}

      {variant === "automation" ? (
        <svg className="h-full w-full opacity-[0.48]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-auto" width="80" height="56" patternUnits="userSpaceOnUse">
              <path
                d="M8 28 C28 28, 36 12, 56 12 M8 28 C28 28, 36 44, 56 44"
                fill="none"
                stroke="#0369A1"
                strokeOpacity="0.2"
                strokeWidth="1.25"
              />
              <circle cx="8" cy="28" r="2.5" fill="#FACC15" fillOpacity="0.65" />
              <circle cx="56" cy="12" r="2.5" fill="#0369A1" fillOpacity="0.35" />
              <circle cx="56" cy="44" r="2" fill="#EAB308" fillOpacity="0.45" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-auto)" />
        </svg>
      ) : null}

      {variant === "industry-real-estate" ? (
        <svg className="h-full w-full opacity-[0.38]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-re" width="48" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M0 48L48 0M-12 12L12 -12M36 60L60 36"
                stroke="#0369A1"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-re)" />
        </svg>
      ) : null}

      {variant === "industry-coaching" ? (
        <svg className="h-full w-full opacity-[0.42]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-coach" width="40" height="32" patternUnits="userSpaceOnUse">
              <path
                d="M0 16H40M20 0V32"
                stroke="#0369A1"
                strokeOpacity="0.12"
                strokeWidth="1"
              />
              <rect x="24" y="4" width="12" height="8" rx="2" fill="#FEF9C3" fillOpacity="0.85" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-coach)" />
        </svg>
      ) : null}

      {variant === "industry-agencies" ? (
        <svg className="h-full w-full opacity-[0.44]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-agency" width="32" height="32" patternUnits="userSpaceOnUse">
              <circle cx="8" cy="8" r="1.4" fill="#0369A1" fillOpacity="0.22" />
              <path d="M8 8H24" stroke="#FACC15" strokeOpacity="0.45" strokeWidth="1.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-agency)" />
        </svg>
      ) : null}

      {variant === "industry-ecommerce" ? (
        <svg className="h-full w-full opacity-[0.42]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-ecom" width="48" height="28" patternUnits="userSpaceOnUse">
              <path
                d="M4 14h18m8 0h12"
                stroke="#0369A1"
                strokeOpacity="0.2"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <circle cx="24" cy="14" r="2" fill="#FACC15" fillOpacity="0.55" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-ecom)" />
        </svg>
      ) : null}

      {variant === "industry-local-businesses" ? (
        <svg className="h-full w-full opacity-[0.4]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-local" width="56" height="28" patternUnits="userSpaceOnUse">
              <rect
                x="4"
                y="6"
                width="20"
                height="12"
                rx="4"
                fill="#E0F2FE"
                fillOpacity="0.6"
              />
              <rect
                x="30"
                y="10"
                width="20"
                height="12"
                rx="4"
                fill="#FEF9C3"
                fillOpacity="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-local)" />
        </svg>
      ) : null}
    </div>
  );
});
