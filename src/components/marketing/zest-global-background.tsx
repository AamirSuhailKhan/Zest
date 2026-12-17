"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Single reusable global Zest background layer placed behind public marketing
 * and auth pages on the #F5F6F8 canvas.
 *
 * Architecture:
 * - Zero React state updates on pointer move (rAF batches CSS custom-property
 *   writes directly onto the layer element).
 * - Uses lightweight CSS radial-gradient dot matrices + radial mask — no extra
 *   DOM dots, no WebGL, and no per-card texture proliferation.
 * - On touch devices or reduced-motion preference, stays calmly static without
 *   attaching pointer listeners or blocking scroll.
 */
export function ZestGlobalBackground({
  subtle = false,
  className,
}: {
  subtle?: boolean;
  className?: string;
}) {
  const layerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = layerRef.current;
    if (!el || typeof window === "undefined") return;

    const canHover =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (reducedMotion || !canHover) {
      el.style.setProperty("--zest-bg-active", "0");
      return;
    }

    let rafId = 0;
    let nextX = 0;
    let nextY = 0;
    let nextActive = 0;
    let dirty = false;

    const flush = () => {
      rafId = 0;
      if (!dirty || !layerRef.current) return;
      dirty = false;
      layerRef.current.style.setProperty("--zest-gx", `${nextX}px`);
      layerRef.current.style.setProperty("--zest-gy", `${nextY}px`);
      layerRef.current.style.setProperty("--zest-bg-active", String(nextActive));
    };

    const schedule = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(flush);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }
      nextX = Math.round(e.clientX);
      nextY = Math.round(e.clientY);
      nextActive = 1;
      dirty = true;
      schedule();
    };

    const onPointerLeave = () => {
      nextActive = 0;
      dirty = true;
      schedule();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <div
      ref={layerRef}
      data-testid="zest-global-background"
      aria-hidden="true"
      className={cn(
        "zl-global-bg pointer-events-none fixed inset-0 z-0 overflow-hidden",
        subtle && "zl-global-bg--subtle",
        className,
      )}
    >
      {/* Ambient architectural micro-dot canvas on #F5F6F8 */}
      <div className="zl-global-bg-base" />
      {/* Consistent yellow #FACC15 dot-matrix revealed smoothly near pointer */}
      <div className="zl-global-bg-yellow" />
    </div>
  );
}
