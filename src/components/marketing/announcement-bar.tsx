"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, X } from "lucide-react";

const STORAGE_KEY = "zest_announcement_dismissed_v1";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return window.sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in private mode.
    }
  };

  return (
    <div className="relative z-50 border-b border-[#071F19]/15 bg-[#BDF9B5] text-[#071F19]">
      <div className="mx-auto flex min-h-[38px] max-w-6xl items-center justify-between gap-3 px-4 py-1.5 text-xs font-medium sm:px-6 lg:px-8">
        <div className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
          <span>Meet a better way to manage customer conversations.</span>
          <Link
            href="/demo"
            className="inline-flex items-center gap-1 font-semibold underline decoration-[#071F19]/40 underline-offset-4 transition-colors hover:decoration-[#071F19]"
          >
            <span>Explore interactive demo</span>
            <ArrowRight className="size-3" aria-hidden="true" />
          </Link>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss announcement"
          className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-[#071F19]/75 transition-colors hover:bg-[#071F19]/10 hover:text-[#071F19] focus-visible:ring-2 focus-visible:ring-[#071F19] focus-visible:outline-none"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
