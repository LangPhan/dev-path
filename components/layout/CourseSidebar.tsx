'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  Flame,
  PanelLeftClose,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import type { AppViewMode, StudyProgressState, TrackId } from '@/lib/types';
import {
  type LessonNavMeta,
  type TrackNavMeta,
  getFirstLessonHrefForTrack,
  getLessonHref,
} from '@/lib/navigation';
import {
  calculateOverallProgress,
  calculateTrackProgress,
  computeStudyStreak,
  filterLessonsByQuery,
} from '@/lib/progress';
import { AnimatedProgressBar } from '@/components/ui/avara-primitives';
import { cn } from '@/lib/utils';

interface CourseSidebarProps {
  tracks: TrackNavMeta[];
  allLessons: LessonNavMeta[];
  activeTrackId: TrackId;
  activeLessonId: string;
  activeView: AppViewMode;
  state: StudyProgressState;
  onNavigate?: () => void;
  onCollapse: () => void;
  isMobileOverlay?: boolean;
}

export function CourseSidebar({
  tracks,
  allLessons,
  activeTrackId,
  activeLessonId,
  activeView,
  state,
  onNavigate,
  onCollapse,
  isMobileOverlay = false,
}: CourseSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedModuleIds, setCollapsedModuleIds] = useState<
    Record<string, boolean>
  >({});

  const activeTrack = useMemo(
    () => tracks.find((t) => t.id === activeTrackId) ?? tracks[0],
    [tracks, activeTrackId]
  );

  const trackProgress = useMemo(
    () => calculateTrackProgress(activeTrack, allLessons, state),
    [activeTrack, allLessons, state]
  );

  const overallProgress = useMemo(
    () => calculateOverallProgress(tracks, allLessons, state),
    [tracks, allLessons, state]
  );

  const streak = useMemo(
    () => computeStudyStreak(state.studyDates),
    [state.studyDates]
  );

  const filteredLessons = useMemo(
    () => filterLessonsByQuery(allLessons, searchQuery),
    [allLessons, searchQuery]
  );

  const toggleModule = (modId: string) => {
    setCollapsedModuleIds((prev) => ({
      ...prev,
      [modId]: !prev[modId],
    }));
  };

  const currentLessonHref = getLessonHref(activeTrackId, activeLessonId);

  return (
    <aside
      aria-label="Danh mục khóa học và lộ trình"
      className={cn(
        'flex flex-col h-[calc(100vh-1.5rem)] w-[280px] shrink-0 rounded-2xl border border-slate-200/80 dark:border-[#1F1A36] bg-white/95 dark:bg-[#0D0A1A]/95 backdrop-blur-xl shadow-xl shadow-black/5 dark:shadow-black/40 overflow-hidden',
        isMobileOverlay && 'h-[calc(100vh-2rem)] w-[292px]'
      )}
    >
      {/* Top Brand Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-slate-200/70 dark:border-[#1B1730]">
        <Link
          href="/"
          onClick={onNavigate}
          title="Về trang chủ DevPath Fullstack Studio"
          className="flex items-center gap-2.5 text-left group cursor-pointer"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-600 text-white shadow-xs shadow-violet-600/30">
            <Terminal className="h-3.5 w-3.5" />
          </span>
          <div>
            <span className="text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
              devpath<span className="text-violet-500">.</span>
            </span>
            <span className="block text-[10px] font-mono text-slate-500 dark:text-slate-400">
              Fullstack Studio
            </span>
          </div>
        </Link>

        <button
          type="button"
          onClick={onCollapse}
          aria-label="Thu gọn thanh điều hướng"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5 transition-colors cursor-pointer"
        >
          {isMobileOverlay ? (
            <X className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Mode Switcher: Bài học vs Lộ trình Fullstack (Thực chiến A->Z moved to Header Action) */}
      <div className="px-3 pt-3 pb-2 space-y-2.5">
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 dark:bg-[#141026] p-1">
          <Link
            href={currentLessonHref}
            onClick={onNavigate}
            className={cn(
              'flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
              activeView === 'lesson'
                ? 'bg-violet-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Bài học</span>
          </Link>
          <Link
            href="/roadmap"
            onClick={onNavigate}
            className={cn(
              'flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
              activeView === 'roadmap'
                ? 'bg-violet-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>Lộ trình ({overallProgress.percent}%)</span>
          </Link>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm bài học (Next.js, Spring, SQL...)"
            aria-label="Tìm kiếm bài học"
            className="w-full rounded-lg border border-slate-200 dark:border-[#221D3A] bg-slate-50/80 dark:bg-[#120F22] pl-8 pr-7 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Xóa từ khóa tìm kiếm"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Track Selector Pills (6 Fullstack Tracks) */}
      {!searchQuery && (
        <div className="px-3 py-2 border-b border-slate-200/70 dark:border-[#1B1730]">
          <div className="flex items-center justify-between mb-1.5 px-1">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500">
              6 Chặng Fullstack
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-600 dark:text-amber-400">
              <Flame className="h-3 w-3" />
              {streak} ngày
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1">
            {tracks.map((track) => {
              const isSelected =
                track.id === activeTrackId && activeView === 'lesson';
              const tp = calculateTrackProgress(track, allLessons, state);
              return (
                <Link
                  key={track.id}
                  href={getFirstLessonHrefForTrack(tracks, track.id)}
                  onClick={onNavigate}
                  className={cn(
                    'flex flex-col items-start rounded-lg px-2 py-1.5 text-left transition-all cursor-pointer border',
                    isSelected
                      ? 'border-violet-500/50 bg-violet-500/12 text-violet-900 dark:text-violet-200'
                      : 'border-transparent hover:bg-slate-100 dark:hover:bg-white/5 text-slate-600 dark:text-slate-400'
                  )}
                >
                  <span className="text-[11px] font-semibold truncate w-full">
                    {track.shortName}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 tabular-nums">
                    {tp.completedLessons}/{tp.totalLessons}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Active Track Title + Progress Bar */}
      {!searchQuery && (
        <div className="px-4 py-2.5 border-b border-slate-200/70 dark:border-[#1B1730] bg-slate-50/60 dark:bg-[#110E20]/50">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
              {activeTrack.name}
            </span>
            <span className="font-mono text-[11px] text-violet-600 dark:text-violet-400 tabular-nums shrink-0 ml-2">
              {trackProgress.percent}%
            </span>
          </div>
          <AnimatedProgressBar
            percent={trackProgress.percent}
            heightClass="h-1.5"
          />
        </div>
      )}

      {/* Module & Lesson Accordion Tree (or Search Results) */}
      <nav
        aria-label="Danh sách bài học"
        className="flex-1 overflow-y-auto px-2.5 py-2.5 space-y-3"
      >
        {searchQuery ? (
          <div className="space-y-1">
            <div className="px-2 py-1 text-[11px] font-mono text-slate-400">
              Tìm thấy {filteredLessons.length} bài học
            </div>
            {filteredLessons.map((lesson) => {
              const isCurrent =
                lesson.id === activeLessonId && activeView === 'lesson';
              const isDone = Boolean(state.lessons[lesson.id]?.completed);
              const lessonTrack = tracks.find((t) => t.id === lesson.trackId);

              return (
                <Link
                  key={lesson.id}
                  href={getLessonHref(lesson.trackId, lesson.id)}
                  onClick={onNavigate}
                  className={cn(
                    'w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer',
                    isCurrent
                      ? 'bg-violet-600 text-white font-medium'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
                  )}
                >
                  <div className="min-w-0">
                    <div className="truncate">{lesson.sidebarTitle}</div>
                    <div
                      className={cn(
                        'text-[10px] font-mono truncate',
                        isCurrent
                          ? 'text-violet-200'
                          : 'text-slate-400 dark:text-slate-500'
                      )}
                    >
                      {lessonTrack?.shortName} · {lesson.durationMinutes} phút
                    </div>
                  </div>
                  {isDone && (
                    <Check
                      className={cn(
                        'h-3.5 w-3.5 shrink-0',
                        isCurrent ? 'text-white' : 'text-emerald-500'
                      )}
                    />
                  )}
                </Link>
              );
            })}
          </div>
        ) : (
          activeTrack.modules.map((mod) => {
            const isCollapsed = Boolean(collapsedModuleIds[mod.id]);

            return (
              <div key={mod.id} className="space-y-1">
                <button
                  type="button"
                  onClick={() => toggleModule(mod.id)}
                  className="w-full flex items-center justify-between px-2 py-1 text-left text-xs font-semibold text-slate-900 dark:text-slate-200 hover:text-violet-600 dark:hover:text-violet-300 transition-colors cursor-pointer"
                >
                  <span className="truncate">{mod.title}</span>
                  {isCollapsed ? (
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  )}
                </button>

                {!isCollapsed && (
                  <div className="space-y-0.5 pl-1">
                    {mod.lessons.map((lesson) => {
                      const isCurrent =
                        lesson.id === activeLessonId && activeView === 'lesson';
                      const isDone = Boolean(
                        state.lessons[lesson.id]?.completed
                      );

                      return (
                        <Link
                          key={lesson.id}
                          href={getLessonHref(lesson.trackId, lesson.id)}
                          onClick={onNavigate}
                          className={cn(
                            'w-full flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] transition-colors cursor-pointer',
                            isCurrent
                              ? 'bg-violet-600 text-white font-medium shadow-xs shadow-violet-600/25'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100/80 dark:hover:bg-white/5'
                          )}
                        >
                          <span className="truncate">
                            {lesson.sidebarTitle}
                          </span>
                          {isDone && (
                            <span
                              aria-label="Đã hoàn thành"
                              className={cn(
                                'flex h-4 w-4 shrink-0 items-center justify-center rounded-full',
                                isCurrent
                                  ? 'bg-white/20 text-white'
                                  : 'bg-emerald-500/15 text-emerald-500'
                              )}
                            >
                              <Check className="h-2.5 w-2.5" />
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
      </nav>

      {/* Bottom Overall Summary Footer */}
      <div className="px-4 py-3 border-t border-slate-200/70 dark:border-[#1B1730] bg-slate-50/80 dark:bg-[#0A0814] flex items-center justify-between text-xs">
        <span className="text-slate-500 dark:text-slate-400">
          Tổng tiến độ Fullstack
        </span>
        <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
          {overallProgress.completedLessons}/{overallProgress.totalLessons} bài
        </span>
      </div>
    </aside>
  );
}
