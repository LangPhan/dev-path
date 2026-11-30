'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  CheckCircle2,
  Code2,
  Compass,
  FileCode2,
  GitPullRequest,
  Layers,
  Rocket,
  ShieldAlert,
  ShieldCheck,
  Target,
  XCircle,
} from 'lucide-react';
import {
  CAPSTONE_MEMORIES,
  CAPSTONE_PROJECT_META,
  CAPSTONE_SPLIT_PILLARS,
  CAPSTONE_STAGES,
} from '@/lib/capstone-project';
import { getLessonHref } from '@/lib/navigation';
import { calculateCapstoneProgress } from '@/lib/progress';
import type { CapstoneStage } from '@/lib/types';
import { useStudyProgress } from '@/components/providers/StudyProgressProvider';
import { CustomCodeBlock } from '@/components/custom/blocks/CustomCodeBlock';
import { MemoriesCard } from '@/components/custom/blocks/MemoriesCardBlock';
import { ScrollSplitCards } from '@/components/custom/blocks/ScrollSplitCardsBlock';
import {
  CircularReadinessRing,
  ModernButton,
  SpotlightSurface,
  SurfacePanel,
} from '@/components/ui/avara-primitives';
import { cn } from '@/lib/utils';

export function CapstoneProjectStudio() {
  const {
    state,
    toggleCapstoneDod,
    selectCapstoneAdr,
    passCapstoneReview,
  } = useStudyProgress();

  const backToLessonHref = getLessonHref(
    state.activeTrackId ?? 'react-nextjs',
    state.activeLessonId ?? 'react-about-and-nextjs'
  );

  const [activeStageId, setActiveStageId] = useState<string>(
    CAPSTONE_STAGES[0].id
  );
  const [reviewSelections, setReviewSelections] = useState<
    Record<string, 'A' | 'B' | 'C' | 'D'>
  >({});
  const [reviewSubmitted, setReviewSubmitted] = useState<
    Record<string, boolean>
  >({});

  const activeStage: CapstoneStage = useMemo(
    () =>
      CAPSTONE_STAGES.find((s) => s.id === activeStageId) ?? CAPSTONE_STAGES[0],
    [activeStageId]
  );

  const progress = useMemo(
    () => calculateCapstoneProgress(CAPSTONE_STAGES, state),
    [state]
  );

  const checkedDodSet = useMemo(
    () => new Set(state.capstoneCompletedDodIds ?? []),
    [state.capstoneCompletedDodIds]
  );

  const passedReviewsSet = useMemo(
    () => new Set(state.capstoneReviewPassedStages ?? []),
    [state.capstoneReviewPassedStages]
  );

  const selectedAdr = state.capstoneAdrSelections?.[activeStage.id];
  const recommendedAdr = activeStage.adrOptions.find((o) => o.isRecommended);
  const isAdrSolved = Boolean(
    selectedAdr && recommendedAdr && selectedAdr === recommendedAdr.id
  );

  const currentReviewChoice = reviewSelections[activeStage.id];
  const isReviewSubmitted = Boolean(reviewSubmitted[activeStage.id]);
  const isReviewPassed =
    passedReviewsSet.has(activeStage.id) ||
    (isReviewSubmitted &&
      currentReviewChoice === activeStage.prReviewChallenge.correctKey);

  const activeStageIndex = CAPSTONE_STAGES.findIndex(
    (s) => s.id === activeStage.id
  );
  const prevStage =
    activeStageIndex > 0 ? CAPSTONE_STAGES[activeStageIndex - 1] : null;
  const nextStage =
    activeStageIndex < CAPSTONE_STAGES.length - 1
      ? CAPSTONE_STAGES[activeStageIndex + 1]
      : null;

  const handleSelectStage = (stageId: string) => {
    setActiveStageId(stageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitReview = () => {
    if (!currentReviewChoice) return;
    setReviewSubmitted((prev) => ({ ...prev, [activeStage.id]: true }));
    if (currentReviewChoice === activeStage.prReviewChallenge.correctKey) {
      passCapstoneReview(activeStage.id);
    }
  };

  return (
    <div className="mx-auto max-w-[1000px] px-5 sm:px-8 pb-24 pt-2 space-y-10">
      {/* Top Breadcrumb & Redesigned Premium Hero Card */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Link
              href={backToLessonHref}
              className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors cursor-pointer"
            >
              Bài học lý thuyết
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-slate-900 dark:text-slate-100">
              Dự án Thực chiến A→Z
            </span>
          </div>
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            Chặng hoàn thành:{' '}
            <strong className="text-violet-600 dark:text-violet-300">
              {progress.completedStageIds.length}/{progress.totalStages}
            </strong>
          </span>
        </div>

        {/* Premium Redesigned Capstone Hero Card — uncluttered, spacious, spotlight-reactive */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <SpotlightSurface className="relative bg-gradient-to-br from-white via-slate-50/70 to-violet-50/40 dark:from-[#120D24] dark:via-[#0D091B] dark:to-[#0A1120] border-slate-200/90 dark:border-[#282047] shadow-sm dark:shadow-[0_24px_70px_-36px_rgba(124,58,237,0.45)]">
            {/* Ambient Top Hairline Glow */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full bg-gradient-to-r from-violet-500 via-fuchsia-400/75 to-emerald-400/80"
            />
            {/* Subtle Ambient Radial Mesh */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-violet-500/10 dark:bg-violet-500/15 blur-3xl"
            />

            <div className="p-6 sm:p-8 lg:p-9 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] items-center gap-7 lg:gap-10">
                {/* Left: Clean Editorial Hierarchy */}
                <div className="space-y-3 min-w-0">
                  <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-violet-600 dark:text-violet-300">
                    <Rocket className="h-3.5 w-3.5 shrink-0" />
                    <span>Dự án thực chiến A→Z · Senior Track</span>
                  </div>

                  <h1 className="text-2xl sm:text-[32px] font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.16] text-balance">
                    {CAPSTONE_PROJECT_META.name}
                  </h1>

                  <p className="text-sm sm:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-[56ch]">
                    {CAPSTONE_PROJECT_META.subtitle}
                  </p>
                </div>

                {/* Right: Integrated Circular Senior Readiness Gauge (no double-nested boxes) */}
                <div className="flex flex-row lg:flex-col items-center gap-5 lg:gap-3.5 lg:pl-9 lg:border-l lg:border-slate-200/80 dark:lg:border-[#241D3E]">
                  <CircularReadinessRing
                    percent={progress.readinessPercent}
                    size={92}
                    strokeWidth={7}
                  />

                  <div className="space-y-2 text-left lg:text-center">
                    <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                      Senior Readiness
                    </div>
                    <div className="flex items-center gap-3.5 font-mono text-xs tabular-nums">
                      <div className="flex items-baseline gap-1">
                        <span className="text-slate-400 dark:text-slate-500">
                          ADR
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {progress.correctAdrCount}/{progress.totalStages}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="text-slate-300 dark:text-slate-700"
                      >
                        ·
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-slate-400 dark:text-slate-500">
                          PR
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {progress.passedReviewCount}/{progress.totalStages}
                        </span>
                      </div>
                      <span
                        aria-hidden="true"
                        className="text-slate-300 dark:text-slate-700"
                      >
                        ·
                      </span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-slate-400 dark:text-slate-500">
                          DoD
                        </span>
                        <span className="font-semibold text-slate-900 dark:text-slate-100">
                          {progress.completedDodCount}/{progress.totalDodCount}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Clean Single-Row Tech Stack Strip */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-4 border-t border-slate-200/75 dark:border-[#211A3A] text-xs font-mono text-slate-500 dark:text-slate-400">
                {CAPSTONE_PROJECT_META.stackBadges.map((stack, idx) => (
                  <React.Fragment key={stack}>
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="text-slate-300 dark:text-slate-700"
                      >
                        /
                      </span>
                    )}
                    <span className="whitespace-nowrap">{stack}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </SpotlightSurface>
        </motion.div>
      </div>

      {/* Avara UI ScrollSplitCards — 3D Panoramic Architecture Showcase */}
      <ScrollSplitCards
        items={CAPSTONE_SPLIT_PILLARS}
        headerTitle="Kiến trúc Production 3 Trụ cột — NexOrder"
        headerSubtitle="Cuộn trên khung bên dưới hoặc bấm Tách & Lật 3D để khám phá thiết kế Next.js 16 + Spring Boot 3 + AWS"
      />

      {/* 6-Stage Horizontal Pipeline Stepper */}
      <nav
        aria-label="Các chặng xây dựng dự án từ A đến Z"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5"
      >
        {CAPSTONE_STAGES.map((stage) => {
          const isCurrent = stage.id === activeStage.id;
          const isCompleted = progress.completedStageIds.includes(stage.id);
          const stageAdrDone =
            state.capstoneAdrSelections?.[stage.id] ===
            stage.adrOptions.find((o) => o.isRecommended)?.id;
          const stageDodCount = stage.dodChecklist.filter((d) =>
            checkedDodSet.has(d.id)
          ).length;

          return (
            <motion.button
              key={stage.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelectStage(stage.id)}
              className={cn(
                'relative flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors cursor-pointer',
                isCurrent
                  ? 'border-violet-500 bg-violet-500/12 text-slate-950 dark:text-white shadow-sm shadow-violet-500/15'
                  : isCompleted
                    ? 'border-emerald-500/40 bg-emerald-500/5 text-slate-800 dark:text-slate-200 hover:border-emerald-500/60'
                    : 'border-slate-200 dark:border-[#211C38] bg-white dark:bg-[#0D0A1A] text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-[#322A54]'
              )}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="font-mono text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                  Bước {stage.stageNumber}/6
                </span>
                {isCompleted ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                ) : stageAdrDone ? (
                  <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                    ADR ✓
                  </span>
                ) : null}
              </div>
              <div className="mt-1.5 text-xs font-semibold leading-snug line-clamp-2">
                {stage.shortTitle.replace(/^\d+\.\s*/, '')}
              </div>
              <div className="mt-2 font-mono text-[10px] tabular-nums text-slate-500 dark:text-slate-400">
                DoD {stageDodCount}/{stage.dodChecklist.length}
              </div>
            </motion.button>
          );
        })}
      </nav>

      {/* Active Stage Workspace with Smooth Motion Transition */}
      <motion.div
        key={activeStage.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-8"
      >
        {/* Stage Header & Business Scenario */}
        <SurfacePanel className="p-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="text-violet-600 dark:text-violet-400 font-semibold">
              {activeStage.durationEstimate}
            </span>
            <span aria-hidden="true">·</span>
            <span>Vai trò: {activeStage.roleBadge}</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white">
            {activeStage.title}
          </h2>

          <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed">
            {activeStage.scenarioContext}
          </p>

          {/* Business Requirements & Non-Functional Targets */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
            <div className="rounded-xl border border-slate-200 dark:border-[#241E3D] bg-slate-50/70 dark:bg-[#0A0816] p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                <Target className="h-4 w-4 text-violet-500" />
                <span>Yêu cầu Nghiệp vụ & Bài toán Biên (Edge Cases)</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeStage.businessRequirements.map((req) => (
                  <li key={req} className="flex items-start gap-2">
                    <span className="text-violet-500 font-bold mt-0.5">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-[#241E3D] bg-slate-50/70 dark:bg-[#0A0816] p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                <Layers className="h-4 w-4 text-emerald-500" />
                <span>Chỉ số Phi chức năng (SLA / NFR Senior chốt)</span>
              </div>
              <div className="space-y-2.5">
                {activeStage.nonFunctionalTargets.map((nfr) => (
                  <div
                    key={nfr.metric}
                    className="rounded-lg border border-slate-200/80 dark:border-[#211C38] bg-white dark:bg-[#100D20] px-3 py-2"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-medium text-slate-800 dark:text-slate-200">
                        {nfr.metric}
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-violet-600 dark:text-violet-300">
                        {nfr.target}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      Tại sao: {nfr.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SurfacePanel>

        {/* Interactive Architecture Decision Record (ADR) Simulator */}
        <SurfacePanel className="overflow-hidden">
          <div className="border-b border-slate-200 dark:border-[#211C38] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Compass className="h-4 w-4 text-violet-500 shrink-0" />
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Góc nhìn Senior (ADR Simulator): Tại sao làm như này mà KHÔNG làm như kia?
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {isAdrSolved
                ? 'Đã chọn chuẩn kiến trúc Senior ✓'
                : 'Hãy chọn 1 trong 3 phương án kiến trúc bên dưới'}
            </span>
          </div>

          <div className="p-6 space-y-5">
            <p className="text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
              {activeStage.adrQuestion}
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {activeStage.adrOptions.map((opt) => {
                const isSelected = selectedAdr === opt.id;
                const showFeedback = Boolean(selectedAdr);

                return (
                  <motion.button
                    key={opt.id}
                    type="button"
                    whileHover={{ y: -2 }}
                    onClick={() => selectCapstoneAdr(activeStage.id, opt.id)}
                    className={cn(
                      'flex flex-col justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer',
                      isSelected && opt.isRecommended
                        ? 'border-emerald-500 bg-emerald-500/8'
                        : isSelected && !opt.isRecommended
                          ? 'border-rose-500 bg-rose-500/8'
                          : 'border-slate-200 dark:border-[#241E3D] bg-slate-50/60 dark:bg-[#0A0816] hover:border-violet-500/50'
                    )}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400">
                          Phương án {opt.id}
                        </span>
                        <span
                          className={cn(
                            'font-mono text-[11px] font-medium',
                            !showFeedback
                              ? 'text-slate-500 dark:text-slate-400'
                              : opt.isRecommended
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : 'text-amber-600 dark:text-amber-400'
                          )}
                        >
                          {showFeedback ? opt.archetype : 'Nhấp để phân tích'}
                        </span>
                      </div>

                      <div className="text-sm font-bold text-slate-900 dark:text-slate-100 leading-snug">
                        {opt.title}
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {opt.summary}
                      </p>
                    </div>

                    {showFeedback && (
                      <div className="mt-4 pt-3 border-t border-slate-200/80 dark:border-[#211C38] space-y-2 text-xs">
                        <div
                          className={cn(
                            'font-semibold flex items-start gap-1.5',
                            opt.isRecommended
                              ? 'text-emerald-700 dark:text-emerald-300'
                              : 'text-rose-700 dark:text-rose-300'
                          )}
                        >
                          {opt.isRecommended ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                          )}
                          <span>{opt.whyChooseOrReject}</span>
                        </div>
                        <div className="space-y-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                          <div>• Độ trễ: {opt.productionImpact.latency}</div>
                          <div>
                            • Độ tin cậy: {opt.productionImpact.reliability}
                          </div>
                          <div>
                            • Bảo trì: {opt.productionImpact.maintainability}
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </SurfacePanel>

        {/* Step-by-Step Implementation & Avara UI CustomCodeBlock Junior vs Senior Contrast */}
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-white flex items-center gap-2">
              <Code2 className="h-5 w-5 text-violet-500" />
              <span>
                Triển khai Từng Bước (Step-by-Step) & So sánh Code Thực chiến
              </span>
            </h3>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {activeStage.steps.length} bước cốt lõi
            </span>
          </div>

          {activeStage.steps.map((step) => (
            <SurfacePanel key={step.id} className="overflow-hidden">
              <div className="border-b border-slate-200 dark:border-[#211C38] px-6 py-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400">
                    {step.stepNumber}
                  </span>
                  <span aria-hidden="true" className="text-slate-400">
                    ·
                  </span>
                  <h4 className="text-base font-bold text-slate-950 dark:text-white">
                    {step.title}
                  </h4>
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <FileCode2 className="h-3.5 w-3.5 text-violet-500" />
                  <span>{step.filePath}</span>
                </span>
              </div>

              <div className="p-6 space-y-5">
                {/* Why this way vs Why NOT that way */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/5 p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      <ShieldCheck className="h-4 w-4 shrink-0" />
                      <span>TẠI SAO SENIOR LÀM NHƯ NÀY?</span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                      {step.whyThisWay}
                    </p>
                  </div>

                  <div className="rounded-xl border border-rose-500/35 bg-rose-500/5 p-4 space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-bold text-rose-700 dark:text-rose-300">
                      <ShieldAlert className="h-4 w-4 shrink-0" />
                      <span>TẠI SAO KHÔNG LÀM NHƯ KIA? (BẪY JUNIOR)</span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                      {step.whyNotThatWay}
                    </p>
                  </div>
                </div>

                {/* Avara UI CustomCodeBlock: Junior Pitfall vs Senior Production */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <CustomCodeBlock
                    accent="danger"
                    fileName={`Bẫy Junior · ${step.filePath.split('/').pop() ?? step.filePath}`}
                    language={step.language}
                    code={step.juniorPitfallCode}
                    caption="Sai lầm phổ biến dễ gây lỗi nghiêm trọng trên Production"
                  />
                  <CustomCodeBlock
                    accent="success"
                    fileName={`Chuẩn Senior · ${step.filePath.split('/').pop() ?? step.filePath}`}
                    language={step.language}
                    code={step.seniorProductionCode}
                    caption="Code chuẩn Senior thực chiến — an toàn khi tải cao"
                  />
                </div>

                {/* Production Lesson Callout */}
                <SpotlightSurface className="rounded-xl border-violet-500/30 bg-violet-500/[0.06] px-4 py-3.5">
                  <div className="text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 flex items-start gap-2.5">
                    <AlertTriangle className="h-4 w-4 text-violet-500 shrink-0 mt-0.5" />
                    <div>
                      <strong className="font-semibold text-violet-700 dark:text-violet-300">
                        Kinh nghiệm xương máu tại Doanh nghiệp:{' '}
                      </strong>
                      <span>{step.productionLesson}</span>
                    </div>
                  </div>
                </SpotlightSurface>
              </div>
            </SurfacePanel>
          ))}
        </div>

        {/* Senior Pull Request Code Review Challenge */}
        <SurfacePanel className="overflow-hidden">
          <div className="border-b border-slate-200 dark:border-[#211C38] px-6 py-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <GitPullRequest className="h-4 w-4 text-violet-500" />
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Thử thách Duyệt Pull Request (Senior Code Review Gate)
              </h3>
            </div>
            <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {isReviewPassed
                ? 'Đã vượt qua PR Review ✓'
                : '1 tình huống thực tế'}
            </span>
          </div>

          <div className="p-6 space-y-4">
            <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
              {activeStage.prReviewChallenge.question}
            </p>

            <div className="space-y-2">
              {activeStage.prReviewChallenge.options.map((opt) => {
                const isChosen = currentReviewChoice === opt.key;
                const isCorrectKey =
                  opt.key === activeStage.prReviewChallenge.correctKey;

                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => {
                      setReviewSelections((prev) => ({
                        ...prev,
                        [activeStage.id]: opt.key,
                      }));
                      setReviewSubmitted((prev) => ({
                        ...prev,
                        [activeStage.id]: false,
                      }));
                    }}
                    className={cn(
                      'w-full flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-xs sm:text-sm transition-colors cursor-pointer',
                      isReviewSubmitted && isCorrectKey
                        ? 'border-emerald-500 bg-emerald-500/10 text-slate-900 dark:text-white'
                        : isReviewSubmitted && isChosen && !isCorrectKey
                          ? 'border-rose-500 bg-rose-500/10 text-slate-900 dark:text-white'
                          : isChosen
                            ? 'border-violet-500 bg-violet-500/12 text-slate-900 dark:text-white'
                            : 'border-slate-200 dark:border-[#241E3D] bg-slate-50/60 dark:bg-[#0A0816] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-[#342C56]'
                    )}
                  >
                    <span className="font-mono font-bold text-violet-600 dark:text-violet-400 shrink-0">
                      {opt.key}.
                    </span>
                    <span className="flex-1 leading-relaxed">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <ModernButton
                size="sm"
                disabled={!currentReviewChoice}
                onClick={handleSubmitReview}
              >
                <span>Chốt nhận xét Pull Request</span>
              </ModernButton>

              {isReviewSubmitted && (
                <span
                  className={cn(
                    'font-mono text-xs font-semibold',
                    currentReviewChoice ===
                      activeStage.prReviewChallenge.correctKey
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-rose-600 dark:text-rose-400'
                  )}
                >
                  {currentReviewChoice ===
                  activeStage.prReviewChallenge.correctKey
                    ? 'Chính xác! Bạn đã bắt đúng lỗi nghiêm trọng trước khi code lên Production.'
                    : 'Chưa chính xác — hãy xem phân tích bên dưới và chọn lại.'}
                </span>
              )}
            </div>

            {isReviewSubmitted && (
              <div className="rounded-xl border border-slate-200 dark:border-[#241E3D] bg-slate-50 dark:bg-[#0A0816] p-4 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong className="text-slate-900 dark:text-white">
                  Giải thích từ Senior Reviewer:{' '}
                </strong>
                {activeStage.prReviewChallenge.explanation}
              </div>
            )}
          </div>
        </SurfacePanel>

        {/* Definition of Done (DoD) Checklist for the Stage */}
        <SurfacePanel className="p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Checklist Nghiệm thu Chặng {activeStage.stageNumber} (Definition
                of Done)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Đánh dấu các hạng mục bạn đã nắm vững và tự tay áp dụng để theo
                dõi độ sẵn sàng tham gia dự án thật.
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-violet-600 dark:text-violet-300">
              {
                activeStage.dodChecklist.filter((d) => checkedDodSet.has(d.id))
                  .length
              }
              /{activeStage.dodChecklist.length} hoàn tất
            </span>
          </div>

          <div className="space-y-2">
            {activeStage.dodChecklist.map((item) => {
              const checked = checkedDodSet.has(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCapstoneDod(item.id)}
                  className={cn(
                    'w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer',
                    checked
                      ? 'border-emerald-500/45 bg-emerald-500/8 text-slate-900 dark:text-white'
                      : 'border-slate-200 dark:border-[#241E3D] bg-slate-50/50 dark:bg-[#0A0816] text-slate-700 dark:text-slate-300 hover:border-violet-500/40'
                  )}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={cn(
                        'flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs',
                        checked
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : 'border-slate-300 dark:border-slate-600'
                      )}
                    >
                      {checked ? '✓' : ''}
                    </span>
                    <span className="text-xs sm:text-sm font-medium">
                      {item.label}
                    </span>
                  </div>
                  <span className="hidden sm:inline-block font-mono text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                    {item.artifact}
                  </span>
                </button>
              );
            })}
          </div>
        </SurfacePanel>

        {/* Bottom Stage Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          {prevStage ? (
            <ModernButton
              variant="secondary"
              onClick={() => handleSelectStage(prevStage.id)}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Quay lại: {prevStage.shortTitle}</span>
            </ModernButton>
          ) : (
            <Link
              href={backToLessonHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg h-10 px-4 text-sm font-medium bg-slate-100 text-slate-900 border border-slate-200 hover:bg-slate-200/80 dark:bg-[#141026] dark:text-slate-100 dark:border-[#251F3E] dark:hover:bg-[#1B1633] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Quay lại Bài học lý thuyết</span>
            </Link>
          )}

          {nextStage ? (
            <ModernButton onClick={() => handleSelectStage(nextStage.id)}>
              <span>Tiếp theo: {nextStage.shortTitle}</span>
              <ArrowRight className="h-4 w-4" />
            </ModernButton>
          ) : (
            <Link
              href={backToLessonHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg h-10 px-4 text-sm font-medium bg-violet-600 text-white hover:bg-violet-500 shadow-xs shadow-violet-600/20 transition-colors"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Hoàn tất Dự án A→Z · Về trang Bài học</span>
            </Link>
          )}
        </div>
      </motion.div>

      {/* Avara UI MemoriesCard — Senior Golden Rules Playbook */}
      <section className="pt-6 border-t border-slate-200/80 dark:border-[#1E1933] space-y-5">
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.14em] text-violet-600 dark:text-violet-400">
            <BookmarkCheck className="h-3.5 w-3.5" />
            <span>Senior Playbook · Active Memory Stack</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            6 Quy tắc Vàng Đáng nhớ khi Join Dự án Doanh nghiệp
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Kéo thẻ sang trái hoặc phải (hoặc bấm nút) để ôn nhanh 6 nguyên tắc sống còn xuyên suốt dự án NexOrder.
          </p>
        </div>

        <MemoriesCard items={CAPSTONE_MEMORIES} />
      </section>
    </div>
  );
}
