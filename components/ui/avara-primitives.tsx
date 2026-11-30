'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { cva, type VariantProps } from 'class-variance-authority';
import { motion, useScroll, useSpring } from 'motion/react';
import { Check, Copy, Moon, Rocket, Sparkles, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

const modernButtonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#070510] disabled:pointer-events-none disabled:opacity-45 whitespace-nowrap shrink-0 cursor-pointer active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary:
          'bg-violet-600 text-white hover:bg-violet-500 active:bg-violet-700 dark:bg-violet-600 dark:hover:bg-violet-500 shadow-xs shadow-violet-600/20',
        secondary:
          'bg-slate-100 text-slate-900 border border-slate-200 hover:bg-slate-200/80 dark:bg-[#141026] dark:text-slate-100 dark:border-[#251F3E] dark:hover:bg-[#1B1633]',
        ghost:
          'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-white/5',
        success:
          'bg-emerald-600 text-white hover:bg-emerald-500 dark:bg-emerald-600 dark:hover:bg-emerald-500',
      },
      size: {
        sm: 'h-9 px-3.5 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-11 px-5 text-sm',
        icon: 'h-9 w-9 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export interface ModernButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof modernButtonVariants> {}

export function ModernButton({
  className,
  variant,
  size,
  type = 'button',
  ...props
}: ModernButtonProps) {
  return (
    <button
      type={type}
      className={cn(modernButtonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export function CopyButton({
  text,
  label = 'Sao chép',
}: {
  text: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Đã sao chép mã nguồn' : label}
      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 dark:border-[#272142] bg-white dark:bg-[#130F24] px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-violet-500/50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-emerald-500" />
          <span>Đã chép</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

export function ThemeSwitcher({
  theme,
  onToggle,
}: {
  theme: 'dark' | 'light';
  onToggle: (next: 'dark' | 'light') => void;
}) {
  const isDark = theme === 'dark';

  return (
    <div
      role="group"
      aria-label="Chuyển đổi giao diện Sáng Tối"
      className="inline-flex items-center rounded-full border border-slate-200 dark:border-[#262040] bg-white/90 dark:bg-[#110E20]/90 p-1 backdrop-blur-md"
    >
      <button
        type="button"
        onClick={() => onToggle('light')}
        aria-label="Chế độ Sáng"
        aria-pressed={!isDark}
        className={cn(
          'relative flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer',
          !isDark
            ? 'text-white'
            : 'text-slate-400 hover:text-slate-200'
        )}
      >
        {!isDark && (
          <motion.span
            layoutId="theme-pill-indicator"
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="absolute inset-0 rounded-full bg-violet-600"
          />
        )}
        <Sun className="relative z-10 h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={() => onToggle('dark')}
        aria-label="Chế độ Tối"
        aria-pressed={isDark}
        className={cn(
          'relative flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer',
          isDark
            ? 'text-white'
            : 'text-slate-500 hover:text-slate-900'
        )}
      >
        {isDark && (
          <motion.span
            layoutId="theme-pill-indicator"
            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
            className="absolute inset-0 rounded-full bg-violet-600"
          />
        )}
        <Moon className="relative z-10 h-4 w-4" />
      </button>
    </div>
  );
}

export function AnimatedProgressBar({
  percent,
  colorClass = 'bg-violet-500',
  heightClass = 'h-2',
}: {
  percent: number;
  colorClass?: string;
  heightClass?: string;
}) {
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <div
      className={cn(
        'w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-[#1B1730]',
        heightClass
      )}
    >
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: clamped / 100 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'left center' }}
        className={cn('h-full w-full rounded-full', colorClass)}
      />
    </div>
  );
}

export function SurfacePanel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200 dark:border-[#211C38] bg-white dark:bg-[#0E0B1C]',
        className
      )}
    >
      {children}
    </div>
  );
}

/**
 * Mouse-tracking Spotlight surface inspired by Avara UI premium cards.
 * Uses CSS variables directly on the DOM node to avoid React re-renders on pointer move.
 */
export function SpotlightSurface({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${e.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={cn(
        'group/spot relative rounded-2xl border border-slate-200/90 dark:border-[#251E42] bg-white dark:bg-[#0E0A1D] overflow-hidden transition-colors',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 group-hover/spot:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(420px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(139, 92, 246, 0.14), transparent 70%)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Smooth top viewport reading progress beam powered by motion/react.
 */
export function ReadingProgressBeam() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-gradient-to-r from-violet-500 via-fuchsia-400 to-emerald-400 pointer-events-none"
    />
  );
}

/**
 * Animated circular SVG progress gauge for Senior Readiness.
 */
export function CircularReadinessRing({
  percent,
  size = 86,
  strokeWidth = 6,
}: {
  percent: number;
  size?: number;
  strokeWidth?: number;
}) {
  const clamped = Math.max(0, Math.min(100, percent));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-slate-200 dark:text-[#231D3E]"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#readiness-ring-grad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        />
        <defs>
          <linearGradient id="readiness-ring-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-mono text-lg font-extrabold tabular-nums text-slate-950 dark:text-white leading-none">
          {clamped}%
        </span>
      </div>
    </div>
  );
}

/**
 * Prominent animated Header CTA button for the A-to-Z Capstone Project Studio.
 * Supports Next.js <Link href> for SEO & route prefetching.
 */
export function HeaderCapstoneAction({
  active,
  readinessPercent,
  href,
  onClick,
}: {
  active: boolean;
  readinessPercent: number;
  href?: string;
  onClick?: () => void;
}) {
  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
      <Rocket className="relative z-10 h-4 w-4 shrink-0" />
      <span className="relative z-10">
        {active ? 'Đang ở Thực chiến A→Z' : 'Dự án Thực chiến A→Z'}
      </span>
      <span className="relative z-10 hidden sm:inline-flex items-center gap-1 rounded-md bg-black/25 px-1.5 py-0.5 font-mono text-[11px] tabular-nums text-violet-100">
        <Sparkles className="h-3 w-3 text-amber-300" />
        {readinessPercent}%
      </span>
    </>
  );

  const className = cn(
    'group relative inline-flex items-center gap-2.5 h-10 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer overflow-hidden whitespace-nowrap',
    active
      ? 'bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600 text-white shadow-lg shadow-violet-600/30 ring-1 ring-violet-300/50'
      : 'bg-gradient-to-r from-violet-600/95 via-fuchsia-600/90 to-indigo-600/95 text-white shadow-md shadow-violet-600/25 hover:shadow-lg hover:shadow-violet-600/35'
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      className={className}
    >
      {content}
    </motion.button>
  );
}

