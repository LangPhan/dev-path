'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Play, RotateCcw } from 'lucide-react';
import type { DiagramSpec } from '@/lib/types';
import { ModernButton, SurfacePanel } from '@/components/ui/avara-primitives';
import { cn } from '@/lib/utils';

export function InteractiveDiagram({ spec }: { spec: DiagramSpec }) {
  if (spec.kind === 'timeline-compare') {
    return <TimelineCompareDiagram spec={spec} />;
  }
  if (spec.kind === 'url-anatomy') {
    return <UrlAnatomyDiagram spec={spec} />;
  }
  return <PipelineStepperDiagram spec={spec} />;
}

function TimelineCompareDiagram({
  spec,
}: {
  spec: Extract<DiagramSpec, { kind: 'timeline-compare' }>;
}) {
  const [stageCount, setStageCount] = useState<number>(4);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const maxMs = Math.max(
    ...spec.rows.map((r) => r.segments.reduce((sum, s) => sum + s.ms, 0))
  );

  useEffect(() => {
    if (!isPlaying || stageCount >= 4) return;
    const timer = window.setTimeout(() => {
      setStageCount((prev) => {
        const next = prev + 1;
        if (next >= 4) setIsPlaying(false);
        return next;
      });
    }, 650);
    return () => window.clearTimeout(timer);
  }, [isPlaying, stageCount]);

  const handlePlay = () => {
    setStageCount(1);
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStageCount(4);
  };

  const legend = spec.rows[0]?.segments ?? [];

  return (
    <SurfacePanel className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-[#211C38] px-5 py-4">
        <div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {spec.title}
          </h4>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {spec.caption}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ModernButton size="sm" onClick={handlePlay}>
            <Play className="h-3.5 w-3.5" />
            <span>{isPlaying ? 'Đang chạy...' : 'Bắt đầu'}</span>
          </ModernButton>
          <ModernButton
            size="sm"
            variant="secondary"
            onClick={handleReset}
            aria-label="Hiện đủ 4 chặng"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </ModernButton>
        </div>
      </div>

      <div className="p-5 space-y-6">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 dark:text-slate-300">
          {legend.map((seg, i) => (
            <div key={seg.label} className="flex items-center gap-2">
              <span
                className={cn(
                  'h-2.5 w-2.5 rounded-sm shrink-0',
                  seg.colorClass,
                  i >= stageCount && 'opacity-30'
                )}
              />
              <span className={cn(i >= stageCount && 'opacity-45')}>
                {seg.label}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-5">
          {spec.rows.map((row) => {
            const visibleSegments = row.segments.slice(0, stageCount);
            const currentMs = visibleSegments.reduce((s, seg) => s + seg.ms, 0);
            const interactiveReached = stageCount >= 4;

            return (
              <div key={row.name} className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {row.name}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-400">
                    {interactiveReached
                      ? `Tương tác được ở ${row.totalLabel}`
                      : `Đang tải (${currentMs}ms)...`}
                  </span>
                </div>

                <div className="relative h-10 w-full rounded-lg bg-slate-100 dark:bg-[#141026] p-1 flex items-center gap-1 overflow-hidden">
                  {row.segments.map((seg, idx) => {
                    const widthPct = (seg.ms / maxMs) * 100;
                    const active = idx < stageCount;
                    return (
                      <motion.div
                        key={seg.label}
                        initial={false}
                        animate={{
                          opacity: active ? 1 : 0.08,
                          scaleX: active ? 1 : 0.92,
                        }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                          width: `${Math.max(widthPct, 5)}%`,
                          transformOrigin: 'left center',
                        }}
                        className={cn(
                          'h-full rounded-md flex items-center justify-center px-1.5 text-[11px] font-mono font-medium text-white tabular-nums overflow-hidden whitespace-nowrap',
                          seg.colorClass
                        )}
                        title={`${seg.label}: ${seg.ms}ms`}
                      >
                        {seg.ms >= 180 ? `${seg.ms}ms` : ''}
                      </motion.div>
                    );
                  })}
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                  {row.beforeCodeLabel}
                </p>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between border-t border-slate-200/80 dark:border-[#1E1933] pt-3 font-mono text-[11px] text-slate-400 tabular-nums">
          <span>0s</span>
          <span>1s</span>
          <span>2s</span>
          <span>3s</span>
          <span>4s</span>
        </div>
      </div>
    </SurfacePanel>
  );
}

function UrlAnatomyDiagram({
  spec,
}: {
  spec: Extract<DiagramSpec, { kind: 'url-anatomy' }>;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = spec.parts[activeIndex];

  return (
    <SurfacePanel className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-[#211C38] px-5 py-4">
        <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
          {spec.title}
        </h4>
        <div className="flex items-center gap-2">
          <ModernButton
            size="sm"
            variant="secondary"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Previous</span>
          </ModernButton>
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 px-1">
            {activeIndex + 1}/{spec.parts.length}
          </span>
          <ModernButton
            size="sm"
            variant="primary"
            disabled={activeIndex === spec.parts.length - 1}
            onClick={() =>
              setActiveIndex((i) => Math.min(spec.parts.length - 1, i + 1))
            }
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </ModernButton>
        </div>
      </div>

      <div className="p-5 space-y-5">
        <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] bg-slate-50 dark:bg-[#090714] px-4 py-4 font-mono text-sm sm:text-base overflow-x-auto">
          <div className="flex flex-wrap items-center gap-0.5">
            {spec.parts.map((part, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Xem phần ${part.label}`}
                  className={cn(
                    'rounded px-1.5 py-1 transition-all duration-150 cursor-pointer border',
                    isSelected
                      ? part.accentClass
                      : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  )}
                >
                  {part.text}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-2"
        >
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {current.label}
            </span>
            <span aria-hidden="true">·</span>
            <code className="font-mono text-violet-600 dark:text-violet-400">
              {current.text}
            </code>
            <span aria-hidden="true">·</span>
            <span>{current.positionHint}</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {current.detail}
          </p>
        </motion.div>
      </div>
    </SurfacePanel>
  );
}

function PipelineStepperDiagram({
  spec,
}: {
  spec: Extract<DiagramSpec, { kind: 'pipeline-stepper' }>;
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const current = spec.steps[stepIndex];

  return (
    <SurfacePanel className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 dark:border-[#211C38] px-5 py-4">
        <div>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {spec.title}
          </h4>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {spec.caption}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ModernButton
            size="sm"
            variant="secondary"
            disabled={stepIndex === 0}
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Trước</span>
          </ModernButton>
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400 px-1">
            {stepIndex + 1}/{spec.steps.length}
          </span>
          <ModernButton
            size="sm"
            variant="primary"
            disabled={stepIndex === spec.steps.length - 1}
            onClick={() =>
              setStepIndex((i) => Math.min(spec.steps.length - 1, i + 1))
            }
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </ModernButton>
        </div>
      </div>

      <div className="p-5 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {spec.steps.map((step, idx) => {
            const isActive = idx === stepIndex;
            const isPassed = idx < stepIndex;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setStepIndex(idx)}
                className={cn(
                  'text-left rounded-lg border px-3.5 py-3 transition-all duration-150 cursor-pointer',
                  isActive
                    ? 'border-violet-500 bg-violet-500/10 text-slate-900 dark:text-white'
                    : isPassed
                      ? 'border-emerald-500/35 bg-emerald-500/5 text-slate-700 dark:text-slate-200'
                      : 'border-slate-200 dark:border-[#231E3A] bg-slate-50/70 dark:bg-[#0A0816] text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-[#322B54]'
                )}
              >
                <div className="text-xs font-semibold leading-snug">
                  {step.label}
                </div>
                {step.token && (
                  <div className="mt-1.5 font-mono text-[11px] text-violet-600 dark:text-violet-400 truncate">
                    {step.token}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg border border-slate-200 dark:border-[#241E3D] bg-slate-50/80 dark:bg-[#0A0816] p-4 space-y-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {current.label}
            </span>
            {current.metric && (
              <span className="font-mono text-xs tabular-nums text-violet-600 dark:text-violet-400">
                {current.metric}
              </span>
            )}
          </div>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            {current.detail}
          </p>
        </motion.div>
      </div>
    </SurfacePanel>
  );
}
