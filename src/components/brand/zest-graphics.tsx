"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";

import { useReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * 60fps HTML5 Canvas Halftone & Dot-Matrix Wing System:
 * Renders a light-grey structural dot grid flanked by graduated Signal Yellow
 * (#FACC15) halftone wave ribbons and a soft Ice/Sky Blue (#38BDF8) halo
 * behind the central sculpture, responding smoothly to pointer movement.
 */
export function HeroHalftoneCanvas({
  className,
  variant = "hero",
}: {
  className?: string;
  variant?: "hero" | "closing" | "auth";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let inView = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
    let pointerEnergy = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      pointerEnergy += ((pointer.active ? 1 : 0) - pointerEnergy) * 0.08;

      const isMobile = width < 768;
      const gap = isMobile ? 28 : 22;
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      const ox = (width - (cols - 1) * gap) * 0.5;
      const oy = (height - (rows - 1) * gap) * 0.5;

      const centerX = width * 0.5;
      const centerY = variant === "hero" ? height * 0.63 : height * 0.5;
      const waveAmp = reducedMotion ? 0 : isMobile ? 16 : 26;

      for (let r = 0; r < rows; r++) {
        const y = oy + r * gap;
        const ny = y / Math.max(1, height);

        for (let c = 0; c < cols; c++) {
          const x = ox + c * gap;

          // Left & right sweeping yellow halftone wave ribbons (Zero-inspired sculptural wings)
          const leftWingCenter =
            width * 0.13 +
            Math.sin(ny * 4.4 + t * 0.65) * (isMobile ? 24 : 46) +
            Math.cos(ny * 2.1 - t * 0.4) * 14;
          const rightWingCenter =
            width * 0.87 -
            Math.sin(ny * 4.2 + t * 0.6 + 1.1) * (isMobile ? 24 : 46) +
            Math.cos(ny * 2.3 + t * 0.35) * 14;

          const distLeft = Math.abs(x - leftWingCenter);
          const distRight = Math.abs(x - rightWingCenter);
          const ribbonBand = isMobile ? 48 : 95;
          const wingStart = isMobile ? 0.52 : 0.28;
          const wingFactor =
            ny > wingStart && variant === "hero"
              ? Math.max(
                  Math.max(0, 1 - distLeft / ribbonBand),
                  Math.max(0, 1 - distRight / ribbonBand),
                )
              : variant !== "hero"
                ? Math.max(0, 1 - Math.abs(x - width * 0.82) / 110) * 0.7
                : 0;

          // Central Ice/Sky Blue + Yellow corona around conversation sculpture
          const distCore = Math.hypot(x - centerX, y - centerY);
          const coreStart = isMobile ? ny > 0.44 : true;
          const coreHalo =
            variant === "hero" && coreStart
              ? Math.max(0, 1 - distCore / (isMobile ? 120 : 210))
              : variant !== "hero"
                ? Math.max(0, 1 - distCore / 180) * 0.55
                : 0;

          // Pointer interactive ripple
          const distPointer =
            pointer.active || pointerEnergy > 0.03
              ? Math.hypot(x - pointer.x, y - pointer.y)
              : 9999;
          const pointerFactor = Math.max(0, 1 - distPointer / 185) * pointerEnergy;

          // Subtle ambient breathing on wing dots
          const pulse = reducedMotion ? 1 : 0.9 + 0.1 * Math.sin(t * 1.4 + ny * 3);

          const yellowStrength = Math.min(
            1,
            Math.max(wingFactor * 0.95 * pulse, coreHalo > 0.52 ? coreHalo : 0, pointerFactor * 0.9),
          );
          const blueStrength = Math.min(
            1,
            Math.max(coreHalo * (coreHalo <= 0.52 ? 1.1 : 0.35), pointerFactor * 0.7),
          );

          if (yellowStrength > 0.16) {
            const rad = 1.6 + yellowStrength * (isMobile ? 4.2 : 6.2) + (waveAmp * 0.02 * yellowStrength);
            ctx.fillStyle = `rgba(250, 204, 21, ${(0.35 + yellowStrength * 0.62).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, rad, 0, Math.PI * 2);
            ctx.fill();
          } else if (blueStrength > 0.12) {
            const rad = 1.2 + blueStrength * 3.4;
            ctx.fillStyle = `rgba(56, 189, 248, ${(0.22 + blueStrength * 0.52).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, rad, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = "rgba(148, 163, 184, 0.22)";
            ctx.beginPath();
            ctx.arc(x, y, 1, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    const loop = (ms: number) => {
      if (!inView || reducedMotion) return;
      draw(ms * 0.001);
      rafId = window.requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointer.tx = e.clientX - rect.left;
        pointer.ty = e.clientY - rect.top;
        if (!pointer.active) {
          pointer.x = pointer.tx;
          pointer.y = pointer.ty;
          pointer.active = true;
        }
      } else {
        pointer.active = false;
      }
    };

    const ro = new ResizeObserver(() => {
      resize();
      if (reducedMotion) draw(0);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && !reducedMotion && rafId === 0) {
          rafId = window.requestAnimationFrame(loop);
        } else if (!inView && rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    resize();
    if (reducedMotion) {
      draw(0);
    } else {
      window.addEventListener("pointermove", onMove, { passive: true });
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}
    />
  );
}

/**
 * Original 3D-shaded Zest Conversation Relay Core sculpture:
 * Metallic silver/ice horizon orb with geometric conversation facets,
 * yellow halftone halo ring, and live pixelated signal nodes.
 */
export function HeroConversationSculpture({ className }: { className?: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
      transition={
        reducedMotion
          ? undefined
          : { duration: 6.4, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }
      }
      className={cn("relative mx-auto flex size-44 items-center justify-center sm:size-56", className)}
    >
      {/* Yellow radial ambient glow */}
      <div
        className="absolute inset-2 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(circle, rgba(250,204,21,0.52) 0%, rgba(224,242,254,0.45) 55%, transparent 78%)",
        }}
      />

      {/* Orbital Pixelated Ring */}
      <svg viewBox="0 0 240 240" className="relative z-10 size-full overflow-visible">
        <defs>
          <radialGradient id="zest-orb-metal" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="42%" stopColor="#E2E8F0" />
            <stop offset="76%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#64748B" />
          </radialGradient>
          <linearGradient id="zest-orb-yellow-bounce" x1="0%" y1="30%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(250,204,21,0)" />
            <stop offset="100%" stopColor="rgba(250,204,21,0.55)" />
          </linearGradient>
        </defs>

        {/* Outer halftone pixel crown */}
        {[0, 18, 36, 54, 72, 90, 108, 126, 144, 162, 180, 198, 216, 234, 252, 270, 288, 306, 324, 342].map(
          (deg, idx) => {
            const rad = (deg * Math.PI) / 180;
            const r = idx % 2 === 0 ? 104 : 94;
            const x = 120 + Math.cos(rad) * r;
            const y = 120 + Math.sin(rad) * r;
            return (
              <circle
                key={deg}
                cx={x.toFixed(1)}
                cy={y.toFixed(1)}
                r={idx % 3 === 0 ? 4.4 : 2.8}
                fill={idx % 4 === 0 ? "#38BDF8" : "#FACC15"}
                fillOpacity={idx % 2 === 0 ? 0.92 : 0.65}
              />
            );
          },
        )}

        {/* Metallic brushed core sphere */}
        <circle cx="120" cy="120" r="70" fill="url(#zest-orb-metal)" />
        <circle cx="120" cy="120" r="70" fill="url(#zest-orb-yellow-bounce)" />

        {/* Faceted Conversation Relay Symbol inlaid across core */}
        <rect
          x="84"
          y="92"
          width="34"
          height="24"
          rx="6"
          fill="#FFFFFF"
          fillOpacity="0.88"
          stroke="#0E1116"
          strokeWidth="2.2"
        />
        <rect
          x="122"
          y="124"
          width="34"
          height="24"
          rx="6"
          fill="#FEF9C3"
          stroke="#0E1116"
          strokeWidth="2.2"
        />
        <path
          d="M118 104H139L101 136H122"
          fill="none"
          stroke="#0E1116"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="141" cy="104" r="5" fill="#0369A1" stroke="#FFFFFF" strokeWidth="1.8" />
        <circle cx="99" cy="136" r="4.5" fill="#FACC15" stroke="#0E1116" strokeWidth="1.6" />
      </svg>
    </motion.div>
  );
}

/**
 * Deterministic pixel-disintegration halftone matrix for Automation & Footer transitions.
 */
export function PixelTransitionStrip({
  className,
  density = "medium",
}: {
  className?: string;
  density?: "light" | "medium";
}) {
  const rows = 5;
  const cols = density === "light" ? 28 : 42;

  return (
    <div
      aria-hidden="true"
      className={cn("w-full overflow-hidden py-1 select-none", className)}
    >
      <svg
        viewBox={`0 0 ${cols * 16} ${rows * 16}`}
        className="h-auto w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((__, c) => {
            const hash = ((r * 37 + c * 17) % 13) / 13;
            const visible = hash > r * 0.14;
            if (!visible) return null;
            const isYellow = (c + r) % 7 === 0 || (c % 11 === 0 && r < 3);
            const isBlue = (c * 3 + r) % 9 === 0;
            return (
              <rect
                key={`${r}-${c}`}
                x={c * 16 + 2}
                y={r * 16 + 2}
                width={isYellow ? 11 : 9}
                height={isYellow ? 11 : 9}
                rx={2}
                fill={isYellow ? "#FACC15" : isBlue ? "#38BDF8" : "#CBD5E1"}
                fillOpacity={isYellow ? 0.85 : isBlue ? 0.65 : 0.45}
              />
            );
          }),
        )}
      </svg>
    </div>
  );
}
