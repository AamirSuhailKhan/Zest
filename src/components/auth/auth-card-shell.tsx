'use client';

import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, AlertTriangle, MessageSquare } from 'lucide-react';
import { BRAND_NAME } from '@/lib/brand';
import { createFadeUpVariants, TRANSITION, useReducedMotion } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Centered shell for authentication and invite screens with gentle
 * 8px entrance rise (opacity-only under prefers-reduced-motion).
 */
export function AuthScreen({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const variants = createFadeUpVariants(reducedMotion, 8);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-10">
      <div className="mb-6 flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground">
        <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-soft-1">
          <MessageSquare className="size-3.5" aria-hidden="true" />
        </span>
        <span>{BRAND_NAME}</span>
      </div>
      <motion.div
        variants={variants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-md"
      >
        {children}
      </motion.div>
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
              ? 'border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300'
              : 'border-red-500/30 bg-red-500/10 text-status-critical',
            className,
          )}
        >
          <Icon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span className="min-w-0 flex-1">{message}</span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
