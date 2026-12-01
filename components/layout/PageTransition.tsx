'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';

/**
 * Smooth, GPU-composited Next.js App Router page transition.
 * Animates opacity + subtle vertical settling and plays a hairline transition
 * sweep bar along the top edge on route changes while respecting
 * prefers-reduced-motion.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div key={pathname}>{children}</div>;
  }

  return (
    <div className="relative w-full">
      {/* Subtle route-change progress sweep along the top edge */}
      <motion.div
        key={`bar-${pathname}`}
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{
          scaleX: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.25, delay: 0.35 },
        }}
        style={{ transformOrigin: '0% 50%' }}
        className="pointer-events-none fixed top-0 left-0 right-0 z-[60] h-[2px] bg-gradient-to-r from-violet-500 via-fuchsia-400 to-emerald-400"
      />

      {/* Smooth route entry choreography */}
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.36,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}
