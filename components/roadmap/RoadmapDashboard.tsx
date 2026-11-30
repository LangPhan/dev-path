'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Award,
  Check,
  Download,
  Flame,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import type { TrackId } from '@/lib/types';
import {
  type LessonNavMeta,
  type TrackNavMeta,
  getLessonHref,
} from '@/lib/navigation';
import {
  calculateOverallProgress,
  calculateTrackProgress,
  computeStudyStreak,
  parseImportedProgress,
  validateMilestoneInput,
} from '@/lib/progress';
import { useStudyProgress } from '@/components/providers/StudyProgressProvider';
import {
  AnimatedProgressBar,
  ModernButton,
  SurfacePanel,
} from '@/components/ui/avara-primitives';
import { cn } from '@/lib/utils';

interface RoadmapDashboardProps {
  tracks: TrackNavMeta[];
  lessons: LessonNavMeta[];
}

export function RoadmapDashboard({ tracks, lessons }: RoadmapDashboardProps) {
  const {
    state,
    toggleLessonComplete,
    addMilestone,
    toggleMilestone,
    deleteMilestone,
    importProgress,
  } = useStudyProgress();

  const [selectedTrackId, setSelectedTrackId] = useState<TrackId>('react-nextjs');
  const [milestoneTitle, setMilestoneTitle] = useState('');
  const [milestoneWeek, setMilestoneWeek] = useState('Tuần 3');
  const [formError, setFormError] = useState<string | null>(null);
  const [importFeedback, setImportFeedback] = useState<string | null>(null);

  const overall = useMemo(
    () => calculateOverallProgress(tracks, lessons, state),
    [tracks, lessons, state]
  );

  const streak = useMemo(
    () => computeStudyStreak(state.studyDates),
    [state.studyDates]
  );

  const handleCreateMilestone = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateMilestoneInput({
      title: milestoneTitle,
      targetWeek: milestoneWeek,
    });
    if (!validation.valid) {
      setFormError(validation.error ?? 'Dữ liệu không hợp lệ.');
      return;
    }
    setFormError(null);
    addMilestone(
      selectedTrackId,
      milestoneTitle.trim(),
      milestoneWeek.trim()
    );
    setMilestoneTitle('');
  };

  const handleExportJson = () => {
    const json = JSON.stringify(state, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `devpath-fullstack-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result ?? '');
      const result = parseImportedProgress(content);
      if (result.ok) {
        importProgress(result.state);
        setImportFeedback('Đã khôi phục tiến độ học tập thành công.');
      } else {
        setImportFeedback(result.error);
      }
      window.setTimeout(() => setImportFeedback(null), 3500);
    };
    reader.readAsText(file);
  };

  return (
    <div className="mx-auto w-full max-w-[1040px] px-5 sm:px-8 pt-6 pb-24 space-y-10">
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200/80 dark:border-[#1E1933] pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-mono uppercase tracking-wider text-violet-600 dark:text-violet-400">
            Fullstack Career Roadmap Tracker
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">
            Lộ trình Fullstack Engineer của bạn
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Theo dõi 6 chặng kỹ năng cốt lõi từ React/Next.js, Java Spring Boot,
            SQL &amp; Database, CI/CD, AWS Cloud cho tới System Design. Đánh dấu
            bài học hoàn thành và tự thêm các dự án cá nhân vào lộ trình.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <ModernButton
            size="sm"
            variant="secondary"
            onClick={handleExportJson}
          >
            <Download className="h-3.5 w-3.5" />
            <span>Sao lưu JSON</span>
          </ModernButton>
          <label className="inline-flex items-center justify-center gap-2 rounded-lg h-9 px-3.5 text-xs font-medium bg-slate-100 text-slate-900 border border-slate-200 hover:bg-slate-200/80 dark:bg-[#141026] dark:text-slate-100 dark:border-[#251F3E] dark:hover:bg-[#1B1633] cursor-pointer">
            <Upload className="h-3.5 w-3.5" />
            <span>Khôi phục JSON</span>
            <input
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="sr-only"
            />
          </label>
        </div>
      </header>

      {importFeedback && (
        <div className="rounded-xl border border-violet-500/40 bg-violet-500/10 px-4 py-3 text-xs sm:text-sm text-violet-900 dark:text-violet-200">
          {importFeedback}
        </div>
      )}

      {/* Top KPI Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <SurfacePanel className="p-4 space-y-1.5">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Tổng tiến độ lộ trình
          </span>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-slate-900 dark:text-white">
            {overall.percent}%
          </div>
          <AnimatedProgressBar percent={overall.percent} heightClass="h-1.5" />
        </SurfacePanel>

        <SurfacePanel className="p-4 space-y-1.5">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Bài học đã hoàn thành
          </span>
          <div className="text-2xl font-extrabold font-mono tabular-nums text-slate-900 dark:text-white">
            {overall.completedLessons}/{overall.totalLessons}
          </div>
          <span className="text-[11px] text-slate-400">
            {overall.masteredCount} bài mức Thành thạo
          </span>
        </SurfacePanel>

        <SurfacePanel className="p-4 space-y-1.5">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Chuỗi ngày tự học
          </span>
          <div className="flex items-center gap-1.5 text-2xl font-extrabold font-mono tabular-nums text-amber-600 dark:text-amber-400">
            <Flame className="h-5 w-5" />
            <span>{streak} ngày</span>
          </div>
          <span className="text-[11px] text-slate-400">
            Duy trì đều đặn mỗi ngày
          </span>
        </SurfacePanel>

        <SurfacePanel className="p-4 space-y-1.5">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Điểm Quiz tích lũy
          </span>
          <div className="flex items-center gap-1.5 text-2xl font-extrabold font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
            <Award className="h-5 w-5" />
            <span>
              {overall.totalQuizCorrect}/{overall.totalQuizAnswered || 0}
            </span>
          </div>
          <span className="text-[11px] text-slate-400">
            Câu trả lời chính xác
          </span>
        </SurfacePanel>
      </div>

      {/* 6 Fullstack Tracks Grid */}
      <section className="space-y-4">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
          6 Chặng Kỹ năng Fullstack (Từ Frontend tới System Design)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tracks.map((track) => {
            const summary = calculateTrackProgress(track, lessons, state);
            const trackLessons = lessons.filter((l) => l.trackId === track.id);
            const trackMilestones = state.customMilestones.filter(
              (m) => m.trackId === track.id
            );

            return (
              <SurfacePanel
                key={track.id}
                className="p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-mono text-violet-600 dark:text-violet-400">
                        Chặng {track.phase} · ~{track.estimatedWeeks} tuần
                      </span>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {track.name}
                      </h3>
                    </div>
                    <span className="font-mono text-sm font-bold text-violet-600 dark:text-violet-400 tabular-nums">
                      {summary.percent}%
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {track.tagline}
                  </p>

                  <AnimatedProgressBar
                    percent={summary.percent}
                    heightClass="h-1.5"
                  />

                  {/* Lesson Checklist inside Track */}
                  <div className="pt-2 space-y-1.5">
                    {trackLessons.map((lesson) => {
                      const done = Boolean(state.lessons[lesson.id]?.completed);
                      return (
                        <div
                          key={lesson.id}
                          className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 bg-slate-50/80 dark:bg-[#131024] text-xs"
                        >
                          <button
                            type="button"
                            onClick={() => toggleLessonComplete(lesson.id)}
                            className="flex items-center gap-2 text-left min-w-0 cursor-pointer"
                          >
                            <span
                              className={cn(
                                'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                                done
                                  ? 'bg-emerald-500 border-emerald-500 text-white'
                                  : 'border-slate-300 dark:border-slate-600'
                              )}
                            >
                              {done && <Check className="h-2.5 w-2.5" />}
                            </span>
                            <span
                              className={cn(
                                'truncate',
                                done
                                  ? 'line-through text-slate-400 dark:text-slate-500'
                                  : 'text-slate-800 dark:text-slate-200'
                              )}
                            >
                              {lesson.sidebarTitle}
                            </span>
                          </button>

                          <Link
                            href={getLessonHref(lesson.trackId, lesson.id)}
                            className="inline-flex items-center gap-0.5 text-[11px] font-medium text-violet-600 dark:text-violet-400 hover:underline shrink-0 cursor-pointer"
                          >
                            <span>Học</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        </div>
                      );
                    })}

                    {/* Custom Milestones in this Track */}
                    {trackMilestones.map((ms) => (
                      <div
                        key={ms.id}
                        className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 border border-dashed border-violet-500/30 bg-violet-500/[0.04] text-xs"
                      >
                        <button
                          type="button"
                          onClick={() => toggleMilestone(ms.id)}
                          className="flex items-center gap-2 text-left min-w-0 cursor-pointer"
                        >
                          <span
                            className={cn(
                              'flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors',
                              ms.completed
                                ? 'bg-violet-600 border-violet-600 text-white'
                                : 'border-violet-400'
                            )}
                          >
                            {ms.completed && <Check className="h-2.5 w-2.5" />}
                          </span>
                          <span
                            className={cn(
                              'truncate',
                              ms.completed
                                ? 'line-through text-slate-400'
                                : 'text-slate-800 dark:text-slate-200'
                            )}
                          >
                            {ms.title}
                          </span>
                        </button>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-[10px] text-slate-400">
                            {ms.targetWeek}
                          </span>
                          <button
                            type="button"
                            onClick={() => deleteMilestone(ms.id)}
                            aria-label={`Xóa mục tiêu ${ms.title}`}
                            className="text-slate-400 hover:text-rose-500 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/60 dark:border-[#1E1933] flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span>
                    Hoàn thành: {summary.completedLessons}/
                    {summary.totalLessons} bài
                  </span>
                  <span>
                    {summary.completedMinutes}/{summary.totalMinutes} phút
                  </span>
                </div>
              </SurfacePanel>
            );
          })}
        </div>
      </section>

      {/* Form to Add Personal Milestone / Mini-Project */}
      <section>
        <SurfacePanel className="p-5 sm:p-6 space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Thêm Mục tiêu / Dự án Thực hành Cá nhân
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Tự đặt các cột mốc thực tế (ví dụ: &ldquo;Build REST API Quản lý
              Đơn hàng với Spring Security + JWT&rdquo; hoặc &ldquo;Deploy
              Next.js lên AWS ECS bằng GitHub Actions&rdquo;).
            </p>
          </div>

          <form
            onSubmit={handleCreateMilestone}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3"
          >
            <div className="sm:col-span-3">
              <label
                htmlFor="milestone-track-select"
                className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
              >
                Chặng kỹ năng
              </label>
              <select
                id="milestone-track-select"
                value={selectedTrackId}
                onChange={(e) => setSelectedTrackId(e.target.value as TrackId)}
                className="w-full rounded-lg border border-slate-200 dark:border-[#251F3E] bg-slate-50 dark:bg-[#120F22] px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
              >
                {tracks.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-5">
              <label
                htmlFor="milestone-title-input"
                className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
              >
                Tên mục tiêu / Mini-project
              </label>
              <input
                id="milestone-title-input"
                type="text"
                value={milestoneTitle}
                onChange={(e) => setMilestoneTitle(e.target.value)}
                placeholder="Ví dụ: Viết tích hợp Flyway + Testcontainers cho Spring Boot"
                className="w-full rounded-lg border border-slate-200 dark:border-[#251F3E] bg-slate-50 dark:bg-[#120F22] px-3 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="milestone-week-input"
                className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1"
              >
                Thời hạn
              </label>
              <input
                id="milestone-week-input"
                type="text"
                value={milestoneWeek}
                onChange={(e) => setMilestoneWeek(e.target.value)}
                placeholder="Tuần 4"
                className="w-full rounded-lg border border-slate-200 dark:border-[#251F3E] bg-slate-50 dark:bg-[#120F22] px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            <div className="sm:col-span-2 flex items-end">
              <ModernButton type="submit" size="sm" className="w-full">
                <Plus className="h-3.5 w-3.5" />
                <span>Thêm mốc</span>
              </ModernButton>
            </div>
          </form>

          {formError && (
            <p className="text-xs text-rose-600 dark:text-rose-400">
              {formError}
            </p>
          )}
        </SurfacePanel>
      </section>
    </div>
  );
}
