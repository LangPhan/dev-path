'use client';

import React, { useEffect, useRef, useState } from 'react';
import { FlipHorizontal2, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { createSpringFollower } from './motion-curves';

const PROGRESS_SPRING = {
  stiffness: 85,
  damping: 20,
  mass: 1,
  restDelta: 0.001,
  restSpeed: 0.01,
};

export type SplitCard = {
  title: string;
  description: string;
  bgColor?: string;
  textColor?: string;
  kicker?: string;
  number?: string;
  metric?: string;
  metricLabel?: string;
  location?: string;
};

export interface ScrollSplitCardsProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'slow-transition';
  items: SplitCard[];
  headerTitle?: string;
  headerSubtitle?: string;
  containerHeight?: string;
  enableScrollIndicator?: boolean;
  scrollSpeed?: number | 'slow' | 'normal' | 'fast';
}

function clamp01(n: number) {
  return Math.min(1, Math.max(0, n));
}

function remap(progress: number, from: number, to: number) {
  if (to === from) return progress >= to ? 1 : 0;
  return clamp01((progress - from) / (to - from));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function panelShiftX(progress: number, index: number, isSmall = false) {
  const dir = index === 0 ? -1 : index === 2 ? 1 : 0;
  const out = remap(progress, 0, 0.45);
  const settle = remap(progress, 0.45, 0.88);
  const peak = isSmall ? 12 : 34;
  return dir * lerp(0, peak, out) * (1 - settle * 0.42) || 0;
}

function panelRotateY(progress: number) {
  return lerp(0, 180, remap(progress, 0.35, 0.85));
}

function panelScale(progress: number, isSmall = false) {
  const target = isSmall ? 0.92 : 0.96;
  return lerp(1, target, remap(progress, 0, 0.38));
}

function panelRadius(progress: number, index: number) {
  const inner = lerp(0, 16, remap(progress, 0, 0.25));
  if (index === 0) return `16px ${inner}px ${inner}px 16px`;
  if (index === 2) return `${inner}px 16px 16px ${inner}px`;
  return `${inner}px`;
}

function PanoramaSlice({
  index,
  kicker,
  number,
}: {
  index: number;
  kicker: string;
  number: string;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 h-full w-[300%]"
        style={{
          left: `${-index * 100}%`,
          background:
            'radial-gradient(circle at 18% 34%, rgba(139, 92, 246, 0.55) 0%, transparent 40%), radial-gradient(circle at 50% 62%, rgba(16, 185, 129, 0.42) 0%, transparent 42%), radial-gradient(circle at 84% 38%, rgba(56, 189, 248, 0.45) 0%, transparent 42%), linear-gradient(135deg, #130C29 0%, #0E172E 48%, #0C2128 100%)',
        }}
      >
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <div className="absolute left-[8%] right-[8%] top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-violet-400/60 via-emerald-300/70 to-sky-400/60" />
        <div className="absolute left-[16.66%] top-1/2 -translate-x-1/2 -translate-y-1/2 h-24 w-24 rounded-full border border-violet-400/40 bg-violet-500/15" />
        <div className="absolute left-[50%] top-1/2 -translate-x-1/2 -translate-y-1/2 h-28 w-28 rounded-full border border-emerald-400/40 bg-emerald-500/15" />
        <div className="absolute left-[83.33%] top-1/2 -translate-x-1/2 -translate-y-1/2 h-24 w-24 rounded-full border border-sky-400/40 bg-sky-500/15" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-between p-4 sm:p-5 text-white">
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono tracking-widest uppercase text-white/75">
          <span className="truncate">{kicker}</span>
          <span className="shrink-0 opacity-70">{number}</span>
        </div>
        <div className="space-y-1">
          <div className="h-0.5 w-8 bg-white/40 rounded-full" />
          <p className="text-[11px] font-mono text-white/80">
            Cuộn trang hoặc bấm để lật 3D
          </p>
        </div>
      </div>

      {index < 2 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-px bg-white/15 z-20"
        />
      )}
    </div>
  );
}

function Panel({ card, index }: { card: SplitCard; index: number }) {
  const num = card.number ?? String(index + 1).padStart(2, '0');
  const kicker = card.kicker ?? `TRỤ CỘT ${num}`;

  return (
    <div
      data-split-panel={index}
      className="relative h-full w-1/3 [transform-style:preserve-3d] will-change-transform"
    >
      <div
        data-split-face=""
        className="absolute inset-0 overflow-hidden [backface-visibility:hidden] border-y border-white/10"
        style={{
          borderRadius:
            index === 0 ? '16px 0 0 16px' : index === 2 ? '0 16px 16px 0' : '0',
        }}
      >
        <PanoramaSlice index={index} kicker={kicker} number={num} />
      </div>

      <div
        data-split-face=""
        className="absolute inset-0 flex flex-col justify-between overflow-hidden p-4 sm:p-6 [backface-visibility:hidden] [transform:rotateY(180deg)] border border-white/15 shadow-xl"
        style={{
          backgroundColor: card.bgColor ?? '#130D2B',
          color: card.textColor ?? '#F5F3FF',
          borderRadius:
            index === 0 ? '16px 0 0 16px' : index === 2 ? '0 16px 16px 0' : '0',
        }}
      >
        <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.12em] opacity-75">
          <span className="truncate">{kicker}</span>
          <span className="shrink-0 font-semibold">{num}</span>
        </div>

        <div className="my-auto py-2">
          {card.metric && (
            <div className="mb-2.5">
              {card.metricLabel && (
                <div className="text-[10px] font-mono uppercase tracking-wider opacity-65">
                  {card.metricLabel}
                </div>
              )}
              <div className="text-xl sm:text-2xl font-extrabold font-mono tabular-nums tracking-tight leading-tight">
                {card.metric}
              </div>
            </div>
          )}
          <h3 className="text-sm sm:text-base font-bold leading-snug tracking-tight">
            {card.title}
          </h3>
          <p className="mt-1.5 text-[11px] sm:text-xs leading-relaxed opacity-85">
            {card.description}
          </p>
          {card.location && (
            <div className="mt-3 pt-2 border-t border-current/15 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider opacity-75">
              <span className="truncate pr-1">{card.location}</span>
              <span aria-hidden="true">↗</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ScrollSplitCards({
  items,
  headerTitle = 'Kiến trúc 3 Trụ cột Production',
  headerSubtitle = 'Cuộn trang tự nhiên hoặc nhấp vào khung bên dưới để tách và lật 3 mảnh kiến trúc 3D',
  containerHeight,
  enableScrollIndicator = true,
  className = '',
  style,
  ...props
}: ScrollSplitCardsProps) {
  const cardList = items.slice(0, 3);
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const driveTo = useRef<((target: number, isManual?: boolean) => void) | null>(
    null
  );
  const manualOverrideRef = useRef<boolean>(false);
  const [isFlippedOpen, setIsFlippedOpen] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let isSmall = el.clientWidth > 0 && el.clientWidth < 640;
    let rafId = 0;

    const paint = (p: number) => {
      const stage = stageRef.current;
      const header = headerRef.current;
      if (stage) {
        const scale = panelScale(p, isSmall);
        stage.style.transform = scale !== 1 ? `scale(${scale})` : 'none';
        stage
          .querySelectorAll<HTMLElement>('[data-split-panel]')
          .forEach((panel) => {
            const index = Number(panel.dataset.splitPanel);
            const x = panelShiftX(p, index, isSmall);
            const rotateY = panelRotateY(p);
            const parts: string[] = [];
            if (x !== 0) parts.push(`translateX(${x}px)`);
            if (rotateY !== 0) parts.push(`rotateY(${rotateY}deg)`);
            panel.style.transform = parts.length ? parts.join(' ') : 'none';
            const radius = panelRadius(p, index);
            panel
              .querySelectorAll<HTMLElement>('[data-split-face]')
              .forEach((face) => {
                face.style.borderRadius = radius;
              });
          });
      }
      if (header) {
        const opacity = lerp(1, 0.88, remap(p, 0, 0.4));
        const y = lerp(0, -4, remap(p, 0, 0.35));
        header.style.opacity = String(opacity);
        header.style.transform = y !== 0 ? `translateY(${y}px)` : 'none';
      }
    };

    const spring = createSpringFollower(0, paint, PROGRESS_SPRING);
    const reducedMotion = () =>
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true;

    const moveTo = (next: number, isManual = false) => {
      const clamped = clamp01(next);
      if (isManual) {
        manualOverrideRef.current = true;
      }
      setIsFlippedOpen((prev) => {
        const nextOpen = clamped >= 0.65;
        return prev === nextOpen ? prev : nextOpen;
      });
      if (reducedMotion()) spring.jump(clamped);
      else spring.set(clamped);
    };
    driveTo.current = moveTo;

    const checkSize = (width: number) => {
      const small = width > 0 && width < 640;
      if (small !== isSmall) {
        isSmall = small;
        paint(spring.get());
      }
    };

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) checkSize(entry.contentRect.width);
    });
    observer.observe(el);

    // Passive scroll-linked animation — NEVER blocks or hijacks native page scroll!
    const syncWithPageScroll = () => {
      rafId = 0;
      if (manualOverrideRef.current) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // Progress goes 0 -> 1 smoothly as the card rises from lower viewport to upper-middle
      const startY = vh * 0.62;
      const endY = vh * 0.22;
      const progress = clamp01((startY - rect.top) / (startY - endY));
      moveTo(progress, false);
    };

    const onScroll = () => {
      if (manualOverrideRef.current) return;
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncWithPageScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    paint(0);

    return () => {
      observer.disconnect();
      spring.destroy();
      driveTo.current = null;
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleToggleFlip = () => {
    driveTo.current?.(isFlippedOpen ? 0 : 1, true);
  };

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative w-full rounded-2xl overflow-hidden',
        !containerHeight && 'h-[430px] sm:h-[470px]',
        'bg-slate-50 dark:bg-[#0B0818] text-slate-900 dark:text-white',
        'border border-slate-200 dark:border-[#241E3D]',
        'select-none transition-colors duration-300',
        className
      )}
      style={{
        ...(containerHeight ? { height: containerHeight } : {}),
        ...style,
      }}
      {...props}
    >
      {/* Top Action Control for instant click-flip */}
      <div className="absolute right-4 top-4 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={handleToggleFlip}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 dark:border-white/15 bg-white/90 dark:bg-[#15102A]/90 backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-slate-800 dark:text-white hover:border-violet-500/60 transition-colors cursor-pointer"
        >
          {isFlippedOpen ? (
            <>
              <RotateCcw className="w-3.5 h-3.5 text-violet-500" />
              <span>Ghép lại</span>
            </>
          ) : (
            <>
              <FlipHorizontal2 className="w-3.5 h-3.5 text-violet-500" />
              <span>Tách &amp; Lật 3D</span>
            </>
          )}
        </button>
      </div>

      {/* Top Editorial Header */}
      <div
        ref={headerRef}
        className="pointer-events-none absolute inset-x-0 top-5 z-20 flex flex-col items-center gap-1 px-4 text-center"
      >
        <p className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-white">
          {headerTitle}
        </p>
        <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 max-w-lg">
          {headerSubtitle}
        </p>
        {enableScrollIndicator && (
          <div
            className="flex h-5 w-2 shrink-0 flex-col items-center mt-1"
            aria-hidden="true"
          >
            <div className="size-1.5 shrink-0 rounded-[2px] border border-slate-400 dark:border-white/40" />
            <div className="w-px flex-1 bg-gradient-to-b from-slate-400 dark:from-white/40 to-transparent" />
          </div>
        )}
      </div>

      {/* 3D Split-Card Presentation Stage (clickable to toggle 3D flip) */}
      <div
        onClick={handleToggleFlip}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleToggleFlip();
          }
        }}
        aria-label="Nhấp để tách và lật 3 trụ cột kiến trúc 3D"
        className="relative h-full w-full flex flex-col items-center justify-end [perspective:1400px] px-4 sm:px-8 pb-7 pt-24 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
      >
        <div
          ref={stageRef}
          className="flex h-[285px] sm:h-[325px] w-full max-w-4xl [transform-style:preserve-3d]"
        >
          {cardList.map((card, index) => (
            <Panel key={card.title} card={card} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ScrollSplitCards;
