"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";

import { useReducedMotion } from "@/lib/motion";

/**
 * Smooth scrolling wrapper for public Zest marketing routes.
 * Respects `prefers-reduced-motion`, skips hijack inside dialogs/drawers,
 * and resets scroll cleanly when navigating between public routes.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const lastPathnameRef = useRef<string>(pathname);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      autoRaf: true,
      smoothWheel: true,
      lerp: 0.085,
      prevent: (node) =>
        Boolean(
          node.closest(
            '[data-lenis-prevent], [role="dialog"], [data-slot="dialog-popup"], [data-slot="sheet-content"], [data-radix-popper-content-wrapper]',
          ),
        ),
    });

    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      if (lenisRef.current === lenis) {
        lenisRef.current = null;
      }
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (lastPathnameRef.current === pathname) return;
    lastPathnameRef.current = pathname;

    if (typeof window === "undefined") return;
    if (window.location.hash) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [pathname]);

  return <>{children}</>;
}
