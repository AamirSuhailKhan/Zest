'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, AlertTriangle, ArrowLeft, CheckCircle2, PlayCircle } from 'lucide-react';
import { ZestLogo } from '@/components/brand/zest-logo';
import { createFadeUpVariants, TRANSITION, useReducedMotion } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Split-screen authentication shell pairing a calm, accessible Warm Ivory
 * form column with an original Midnight Emerald atmospheric brand environment.
 * Preserves existing Supabase auth flows cleanly without bypasses.
 */
export function AuthScreen({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const variants = createFadeUpVariants(reducedMotion, 8);

  return (
    <div className="grid min-h-screen bg-background lg:grid-cols-[1.05fr_0.95fr]">
      {/* Left column: accessible form & navigation */}
      <div className="flex flex-col justify-between px-4 py-8 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-sm focus-visible:ring-2 focus-visible:ring-ring/45 focus-visible:outline-none"
          >
            <ZestLogo size="md" />
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-border bg-surface px-3 text-xs font-medium text-text-secondary transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </div>

        <motion.div
          variants={variants}
          initial="hidden"
          animate="visible"
          className="mx-auto my-8 w-full max-w-md"
        >
          {children}
        </motion.div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-text-tertiary">
          <span>Encrypted credentials &amp; row-level isolation</span>
          <Link href="/demo" className="font-medium text-primary hover:underline">
            Explore sandbox demo →
          </Link>
        </div>
      </div>

      {/* Right column: Midnight Emerald visual brand world */}
      <aside
        aria-hidden="true"
        className="relative hidden flex-col justify-between overflow-hidden bg-[#071F19] p-12 text-[#F6F5EF] lg:flex"
      >
        <div
          className="pointer-events-none absolute -top-32 right-[-15%] h-[500px] w-[500px] rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(69,169,130,0.35) 0%, rgba(16,86,65,0.22) 50%, transparent 72%)',
          }}
        />

        <div className="relative z-10">
          <ZestLogo size="md" tone="inverse" />
        </div>

        <div className="relative z-10 my-auto max-w-md space-y-6">
          <svg viewBox="0 0 360 120" className="h-auto w-full opacity-90" fill="none">
            <ellipse cx="180" cy="60" rx="165" ry="44" stroke="#45A982" strokeOpacity="0.28" strokeDasharray="4 6" />
            <path d="M40 60 Q110 20 180 60 T320 60" stroke="#BDF9B5" strokeWidth="2" />
            <circle cx="40" cy="60" r="8" fill="#45A982" />
            <circle cx="180" cy="60" r="14" fill="#105641" stroke="#BDF9B5" strokeWidth="2" />
            <circle cx="320" cy="60" r="8" fill="#BDF9B5" />
          </svg>

          <h2 className="text-4xl leading-[1.08] font-medium tracking-[-0.03em] text-white">
            Better conversations{' '}
            <span className="font-serif italic font-normal text-[#BDF9B5]">
              change how businesses grow.
            </span>
          </h2>
          <p className="text-sm leading-relaxed text-[#D8E1D8]">
            Manage incoming WhatsApp enquiries together, assign sales owners cleanly, and never
            lose track of follow-ups.
          </p>

          <ul className="space-y-2.5 text-xs text-[#D8E1D8]">
            {[
              'Shared team inbox connected directly to official Cloud API',
              'Structured customer history beside every chat thread',
              'Visual pipelines & rule-based follow-up scheduling',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="size-4 shrink-0 text-[#BDF9B5]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#A8BDB2]">
          <span>Zest Customer Platform</span>
          <Link
            href="/demo"
            className="inline-flex items-center gap-1.5 font-medium text-[#BDF9B5] hover:underline"
          >
            <PlayCircle className="size-3.5" />
            <span>Preview sandbox</span>
          </Link>
        </div>
      </aside>
    </div>
  );
}

/**
 * Inline form/auth feedback banner with a 4px fade/slide entrance
 * (opacity-only under prefers-reduced-motion) and light/dark contrast.
 */
export function InlineAlert({
  message,
  tone = 'error',
  className,
}: {
  message: string | null | undefined;
  tone?: 'error' | 'warning';
  className?: string;
}) {
  const reducedMotion = useReducedMotion();
  const isWarning = tone === 'warning';
  const Icon = isWarning ? AlertTriangle : AlertCircle;

  return (
    <AnimatePresence initial={false}>
      {message ? (
        <motion.div
          key={message}
          role={isWarning ? 'status' : 'alert'}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={TRANSITION.fast}
          className={cn(
            'flex items-start gap-2 rounded-lg border px-3.5 py-2.5 text-sm',
            isWarning
              ? 'border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300'
              : 'border-red-500/30 bg-red-500/10 text-status-critical',
            className,
          )}
        >
          <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{message}</span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
