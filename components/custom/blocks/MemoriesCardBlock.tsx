'use client';

import React, { useLayoutEffect, useReducer, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowRight,
  Bookmark,
  Eye,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { bezierEase, gsapTicker } from './gsap-motion';
import {
  createSpringFollower,
  MOTION_EASE,
  springEase,
  type SpringFollower,
} from './motion-curves';

export interface MemoryItem {
  id: string;
  title: string;
  description?: string;
  /** Optional active-recall answer revealed on tap */
  revealText?: string;
  tag?: string;
  metaPrimary?: string;
  metaSecondary?: string;
  accent?: 'violet' | 'emerald' | 'cyan' | 'amber' | 'rose';
}

export interface MemoriesCardProps
  extends React.HTMLAttributes<HTMLDivElement> {
  items: MemoryItem[];
  onCardChange?: (index: number) => void;
  /** If true, front card reveals revealText when clicked/tapped */
  enableReveal?: boolean;
}

type Pose = {
  x: number;
  y: number;
  scale: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  opacity: number;
};
type PoseKey = keyof Pose;

const MOUNT_POSE: Pose = {
  x: 0,
  y: 44,
  scale: 0.84,
  rotateX: 0,
  rotateY: 0,
  rotateZ: 0,
  opacity: 0,
};
const SLOT_SPRING = { stiffness: 260, damping: 25 };
const TILT_SPRING = { stiffness: 300, damping: 25 };
const BOUNCE_SPRING = { stiffness: 200, damping: 40 };
const CACHED_SLOT_SPRING = springEase(SLOT_SPRING);
const CACHED_BOUNCE_SPRING = springEase(BOUNCE_SPRING);
const DRAG_ELASTIC = 0.6;
const EXIT_EASE = bezierEase(MOTION_EASE.easeOut);

const DRAG_STYLE: React.CSSProperties = {
  userSelect: 'none',
  WebkitUserSelect: 'none',
  WebkitTouchCallout: 'none',
  touchAction: 'pan-y',
};

interface SpringRun {
  tween: gsap.core.Tween;
  from: number;
  to: number;
  duration: number;
  ease: (progress: number) => number;
}

interface CardMotion {
  el: HTMLDivElement | null;
  pose: Pose;
  targets: Partial<Pose>;
  runs: Partial<Record<PoseKey, SpringRun>>;
  exit: gsap.core.Tween | null;
  tilted: boolean;
}

function frameTransform(p: Pose) {
  let t = '';
  if (p.x) t += `translateX(${p.x}px) `;
  if (p.y) t += `translateY(${p.y}px) `;
  if (p.scale !== 1) t += `scale(${p.scale}) `;
  if (p.rotateX) t += `rotateX(${p.rotateX}deg) `;
  if (p.rotateY) t += `rotateY(${p.rotateY}deg) `;
  if (p.rotateZ) t += `rotateZ(${p.rotateZ}deg) `;
  return t ? t.trim() : 'none';
}

function renderPose(card: CardMotion) {
  if (!card.el) return;
  card.el.style.transform = frameTransform(card.pose);
  card.el.style.opacity = String(card.pose.opacity);
}

function velocityOf(run: SpringRun | undefined) {
  if (!run) return 0;
  const p = run.tween.progress();
  if (p >= 1) return 0;
  const a = Math.max(0, p - 0.001);
  const b = Math.min(1, p + 0.001);
  return (
    (((run.ease(b) - run.ease(a)) / (b - a)) * (run.to - run.from)) /
    run.duration
  );
}

function stop(card: CardMotion, key: PoseKey) {
  card.runs[key]?.tween.kill();
  delete card.runs[key];
}

function springTo(
  card: CardMotion,
  key: PoseKey,
  to: number,
  spring: { stiffness: number; damping: number }
) {
  const velocity = velocityOf(card.runs[key]);
  stop(card, key);
  const from = card.pose[key];
  const dist = to - from;
  if (Math.abs(dist) < 0.0001) {
    card.pose[key] = to;
    renderPose(card);
    return;
  }
  const normalizedVel = Math.max(-18, Math.min(18, velocity / dist));
  const { duration, ease } =
    Math.abs(normalizedVel) < 0.01 && spring === SLOT_SPRING
      ? CACHED_SLOT_SPRING
      : Math.abs(normalizedVel) < 0.01 && spring === BOUNCE_SPRING
        ? CACHED_BOUNCE_SPRING
        : springEase({
            ...spring,
            velocity: normalizedVel,
          });
  const tween = gsap.to(card.pose, {
    [key]: to,
    duration,
    ease,
    onUpdate: () => renderPose(card),
  });
  card.runs[key] = { tween, from, to, duration, ease };
}

function slotFor(index: number): Partial<Pose> {
  const isFront = index === 0;
  const fanRotate = index === 1 ? 5.5 : index === 2 ? -5.5 : index * 3.5;
  const fanX = index === 1 ? 26 : index === 2 ? -26 : 0;
  const fanY = index * 11;
  return {
    scale: 1 - index * 0.05,
    rotateZ: isFront ? 0 : fanRotate,
    x: isFront ? 0 : fanX,
    y: isFront ? 0 : fanY,
    opacity: 1 - index * 0.18,
  };
}

const tiltFrom = (offset: number) =>
  Math.max(-11, Math.min(11, (offset / 160) * 11));

const ACCENT_STYLES: Record<
  NonNullable<MemoryItem['accent']>,
  { backdrop: string; glow: string; tag: string; icon: string }
> = {
  violet: {
    backdrop:
      'from-[#1E143B] via-[#130C27] to-[#0B0718]',
    glow: 'radial-gradient(circle at 82% 18%, rgba(139, 92, 246, 0.34), transparent 55%)',
    tag: 'bg-violet-500/25 text-violet-200 border-violet-400/30',
    icon: 'text-violet-300',
  },
  emerald: {
    backdrop:
      'from-[#0D2A24] via-[#0B1D1B] to-[#080E14]',
    glow: 'radial-gradient(circle at 82% 18%, rgba(16, 185, 129, 0.30), transparent 55%)',
    tag: 'bg-emerald-500/25 text-emerald-200 border-emerald-400/30',
    icon: 'text-emerald-300',
  },
  cyan: {
    backdrop:
      'from-[#0E2436] via-[#0C1929] to-[#080D18]',
    glow: 'radial-gradient(circle at 82% 18%, rgba(6, 182, 212, 0.30), transparent 55%)',
    tag: 'bg-cyan-500/25 text-cyan-200 border-cyan-400/30',
    icon: 'text-cyan-300',
  },
  amber: {
    backdrop:
      'from-[#2D1F0D] via-[#1C140C] to-[#0D0A10]',
    glow: 'radial-gradient(circle at 82% 18%, rgba(245, 158, 11, 0.28), transparent 55%)',
    tag: 'bg-amber-500/25 text-amber-200 border-amber-400/30',
    icon: 'text-amber-300',
  },
  rose: {
    backdrop:
      'from-[#2E1226] via-[#1C0D1D] to-[#0C0814]',
    glow: 'radial-gradient(circle at 82% 18%, rgba(244, 63, 94, 0.28), transparent 55%)',
    tag: 'bg-rose-500/25 text-rose-200 border-rose-400/30',
    icon: 'text-rose-300',
  },
};

const ACCENT_CYCLE: NonNullable<MemoryItem['accent']>[] = [
  'violet',
  'emerald',
  'cyan',
  'amber',
  'rose',
];

interface StackEntry {
  item: MemoryItem;
  index: number;
  zIndex: number;
  present: boolean;
}

export const MemoriesCard = React.forwardRef<HTMLDivElement, MemoriesCardProps>(
  ({ items, onCardChange, enableReveal = false, className, ...props }, ref) => {
    const [cards, setCards] = useState<MemoryItem[]>(items);
    const [exitDirection, setExitDirection] = useState(1);
    const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
    const [, forceRender] = useReducer((n: number) => n + 1, 0);

    const elements = useRef(new Map<string, HTMLDivElement>());
    const motions = useRef(new Map<string, CardMotion>());
    const rendered = useRef<StackEntry[]>([]);
    const exited = useRef(new Set<string>());
    const tilt = useRef<{ x: SpringFollower; y: SpringFollower } | null>(null);
    const endDrag = useRef<(() => void) | null>(null);

    useLayoutEffect(() => {
      const apply = () =>
        motions.current.forEach((card) => {
          if (!card.tilted || !tilt.current) return;
          card.pose.rotateX = tilt.current.x.get();
          card.pose.rotateY = tilt.current.y.get();
          renderPose(card);
        });
      tilt.current = {
        x: createSpringFollower(0, apply, {
          ...TILT_SPRING,
          ticker: gsapTicker,
        }),
        y: createSpringFollower(0, apply, {
          ...TILT_SPRING,
          ticker: gsapTicker,
        }),
      };
      const cardMotions = motions.current;
      return () => {
        tilt.current?.x.destroy();
        tilt.current?.y.destroy();
        tilt.current = null;
        endDrag.current?.();
        cardMotions.forEach((card) => {
          Object.values(card.runs).forEach((run) => run?.tween.kill());
          card.runs = {};
          card.targets = {};
          card.exit?.kill();
          card.exit = null;
        });
      };
    }, []);

    const setTilt = (offsetX: number, offsetY: number) => {
      tilt.current?.x.set(-tiltFrom(offsetY));
      tilt.current?.y.set(tiltFrom(offsetX));
    };

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      setTilt(e.clientX - centerX, e.clientY - centerY);
    };

    const handleMouseLeave = () => {
      setTilt(0, 0);
    };

    const cycleNextCard = (direction: 1 | -1 = 1) => {
      if (cards.length <= 1) return;
      setExitDirection(direction);
      setCards((prev) => {
        const newStack = [...prev];
        const removed = newStack.shift();
        if (removed) newStack.push(removed);
        if (onCardChange && newStack[0]) {
          const nextActiveIndex = items.findIndex(
            (orig) => orig.id === newStack[0].id
          );
          onCardChange(nextActiveIndex);
        }
        return newStack;
      });
      setTilt(0, 0);
    };

    const handleDragEnd = (offsetX: number) => {
      if (Math.abs(offsetX) > 75) {
        cycleNextCard(offsetX < 0 ? -1 : 1);
      }
    };

    const dragEnd = useRef(handleDragEnd);
    dragEnd.current = handleDragEnd;

    const handlePointerDown = (
      e: React.PointerEvent<HTMLDivElement>,
      id: string
    ) => {
      if (e.pointerType === 'mouse' ? e.button > 0 : e.isPrimary === false) {
        return;
      }
      // Allow clicking inner reveal button cleanly without initiating drag
      if ((e.target as HTMLElement).closest('button')) return;

      const card = motions.current.get(id);
      if (!card) return;
      endDrag.current?.();
      stop(card, 'x');
      stop(card, 'y');

      const startX = e.pageX;
      const startY = e.pageY;
      let lastX = startX;
      let originX = 0;
      let dragging = false;

      const move = (ev: PointerEvent) => {
        lastX = ev.pageX;
        const offsetX = ev.pageX - startX;
        if (!dragging) {
          if (Math.hypot(offsetX, ev.pageY - startY) < 4) return;
          dragging = true;
          originX = card.pose.x;
        }
        card.pose.x = (originX + offsetX) * DRAG_ELASTIC;
        renderPose(card);
      };

      const up = (ev: PointerEvent) => {
        remove();
        if (!dragging) return;
        const offsetX =
          (ev.type === 'pointercancel' ? lastX : ev.pageX) - startX;
        springTo(card, 'x', 0, BOUNCE_SPRING);
        requestAnimationFrame(() => dragEnd.current(offsetX));
      };

      const remove = () => {
        window.removeEventListener('pointermove', move);
        window.removeEventListener('pointerup', up);
        window.removeEventListener('pointercancel', up);
        endDrag.current = null;
      };

      window.addEventListener('pointermove', move);
      window.addEventListener('pointerup', up);
      window.addEventListener('pointercancel', up);
      endDrag.current = remove;
    };

    const handleReset = () => {
      setExitDirection(1);
      setCards(items);
      setRevealedIds({});
      if (onCardChange) onCardChange(0);
    };

    const present: StackEntry[] = [];
    cards.forEach((item, index) => {
      if (index > 3) return;
      present.push({
        item,
        index,
        zIndex: cards.length - index,
        present: true,
      });
    });

    const presentIds = new Set(present.map((entry) => entry.item.id));
    const entries = [...present];
    rendered.current.forEach((entry, i) => {
      if (presentIds.has(entry.item.id) || exited.current.has(entry.item.id)) {
        return;
      }
      entries.splice(i, 0, { ...entry, present: false });
    });

    useLayoutEffect(() => {
      const seen = new Set<string>();
      entries.forEach((entry) => {
        const id = entry.item.id;
        seen.add(id);
        let card = motions.current.get(id);
        if (!card) {
          card = {
            el: null,
            pose: { ...MOUNT_POSE },
            targets: {},
            runs: {},
            exit: null,
            tilted: false,
          };
          motions.current.set(id, card);
        }
        card.el = elements.current.get(id) ?? null;

        const tilted = entry.index === 0;
        if (tilted !== card.tilted) {
          card.tilted = tilted;
          card.pose.rotateX =
            tilted && tilt.current ? tilt.current.x.get() : 0;
          card.pose.rotateY =
            tilted && tilt.current ? tilt.current.y.get() : 0;
          renderPose(card);
        }

        if (entry.present) {
          exited.current.delete(id);
          if (card.exit) {
            card.exit.kill();
            card.exit = null;
            card.targets = {};
          }
          const slot = slotFor(entry.index);
          (Object.keys(slot) as PoseKey[]).forEach((key) => {
            const value = slot[key] as number;
            if (card.targets[key] === value) return;
            card.targets[key] = value;
            springTo(card, key, value, SLOT_SPRING);
          });
          // Ensure DOM reflects current GSAP pose cleanly on re-render
          renderPose(card);
        } else if (!card.exit) {
          const leaving = card;
          (['x', 'rotateZ', 'opacity'] as const).forEach((key) =>
            stop(leaving, key)
          );
          leaving.exit = gsap.to(leaving.pose, {
            x: exitDirection * 340,
            opacity: 0,
            rotateZ: exitDirection * 18,
            duration: 0.3,
            ease: EXIT_EASE,
            onUpdate: () => renderPose(leaving),
            onComplete: () => {
              exited.current.add(id);
              forceRender();
            },
          });
        }
      });

      motions.current.forEach((card, id) => {
        if (seen.has(id)) return;
        Object.values(card.runs).forEach((run) => run?.tween.kill());
        card.exit?.kill();
        motions.current.delete(id);
        exited.current.delete(id);
      });

      rendered.current = entries;
    });

    if (items.length === 0) return null;

    return (
      <div
        ref={ref}
        className={cn(
          'relative w-full flex flex-col items-center justify-center py-6 select-none [perspective:1200px]',
          className
        )}
        {...props}
      >
        {/* 3D Fanned Card Stack Container */}
        <div className="relative w-full max-w-[460px] h-[340px] sm:h-[360px] flex items-center justify-center">
          {entries.map(({ item, index, zIndex, present: isPresent }) => {
            const isFront = index === 0;
            const canDrag = isFront && isPresent;
            const originalIndex = items.findIndex(
              (orig) => orig.id === item.id
            );
            const accentKey =
              item.accent ??
              ACCENT_CYCLE[Math.max(0, originalIndex) % ACCENT_CYCLE.length];
            const palette = ACCENT_STYLES[accentKey];
            const isRevealed = Boolean(revealedIds[item.id]);

            return (
              <div
                key={item.id}
                ref={(el) => {
                  if (el) elements.current.set(item.id, el);
                  else elements.current.delete(item.id);
                }}
                style={isFront ? { zIndex, ...DRAG_STYLE } : { zIndex }}
                draggable={isFront ? false : undefined}
                onMouseMove={isFront ? handleMouseMove : undefined}
                onMouseLeave={isFront ? handleMouseLeave : undefined}
                onPointerDown={
                  canDrag ? (e) => handlePointerDown(e, item.id) : undefined
                }
                className={cn(
                  'absolute inset-0 rounded-3xl overflow-hidden transition-shadow duration-300 border border-white/12',
                  isFront
                    ? 'cursor-grab active:cursor-grabbing shadow-2xl shadow-violet-950/35 ring-1 ring-violet-400/35'
                    : 'pointer-events-none shadow-lg shadow-black/35'
                )}
              >
                {/* Layered Editorial Surface */}
                <div
                  className={cn(
                    'relative w-full h-full bg-gradient-to-br p-6 sm:p-7 flex flex-col justify-between text-white',
                    palette.backdrop
                  )}
                >
                  {/* Ambient Spotlight & Subtle Dot Grid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ backgroundImage: palette.glow }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-[0.07]"
                    style={{
                      backgroundImage:
                        'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)',
                      backgroundSize: '20px 20px',
                    }}
                  />

                  {/* Top Metadata Bar */}
                  <div className="relative z-10 flex items-center justify-between gap-3">
                    <span
                      className={cn(
                        'inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider px-3 py-1 rounded-full border backdrop-blur-md',
                        palette.tag
                      )}
                    >
                      <Sparkles className="w-3 h-3 shrink-0" />
                      <span className="truncate max-w-[200px]">
                        {item.tag || 'Kiến thức đáng nhớ'}
                      </span>
                    </span>

                    <span className="font-mono text-xs tabular-nums font-medium text-white/80 bg-black/30 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 shrink-0">
                      {originalIndex + 1} / {items.length}
                    </span>
                  </div>

                  {/* Center Knowledge Content */}
                  <div className="relative z-10 my-auto py-3 space-y-3">
                    {(item.metaPrimary || item.metaSecondary) && (
                      <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-300/90">
                        {item.metaPrimary && (
                          <span className="inline-flex items-center gap-1">
                            <Bookmark className={cn('w-3.5 h-3.5', palette.icon)} />
                            <span>{item.metaPrimary}</span>
                          </span>
                        )}
                        {item.metaSecondary && (
                          <span className="inline-flex items-center gap-1">
                            <Lightbulb className={cn('w-3.5 h-3.5', palette.icon)} />
                            <span>{item.metaSecondary}</span>
                          </span>
                        )}
                      </div>
                    )}

                    <h3 className="text-lg sm:text-xl font-bold tracking-tight leading-snug text-white text-balance">
                      {item.title}
                    </h3>

                    {enableReveal && item.revealText ? (
                      isRevealed ? (
                        <div className="rounded-xl border border-white/15 bg-black/35 backdrop-blur-md p-3.5 text-xs sm:text-sm text-slate-100 leading-relaxed">
                          {item.revealText}
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedIds((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }))
                          }
                          className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 hover:bg-white/16 px-3.5 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Chạm để xem lời giải cốt lõi</span>
                        </button>
                      )
                    ) : item.description ? (
                      <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                        {item.description}
                      </p>
                    ) : null}
                  </div>

                  {/* Bottom Hint */}
                  <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-300/80">
                    <span>Kéo thả trái/phải để lướt thẻ</span>
                    {enableReveal && item.revealText && isRevealed && (
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedIds((prev) => ({
                            ...prev,
                            [item.id]: false,
                          }))
                        }
                        className="text-violet-300 hover:text-white transition-colors cursor-pointer"
                      >
                        Ẩn lời giải
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Deck Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 w-full max-w-[460px] mt-7 px-1 z-40">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            ← Vuốt thẻ hoặc bấm nút để chuyển →
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              title="Đặt lại thứ tự bộ thẻ"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-[#141026] border border-slate-200 dark:border-[#262042] px-3 py-1.5 rounded-lg hover:border-violet-500/50 active:scale-95 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Đặt lại</span>
            </button>
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => cycleNextCard(1)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-violet-600 hover:bg-violet-500 px-3.5 py-1.5 rounded-lg active:scale-95 transition-all cursor-pointer"
              >
                <span>Thẻ tiếp theo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
);

MemoriesCard.displayName = 'MemoriesCard';
