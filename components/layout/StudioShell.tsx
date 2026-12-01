'use client';

import React, { useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, PanelLeftOpen } from 'lucide-react';
import type { AppViewMode, TrackId } from '@/lib/types';
import {
  type CapstoneStageNavMeta,
  type LessonNavMeta,
  type TrackNavMeta,
  getLessonHref,
} from '@/lib/navigation';
import { calculateCapstoneProgress } from '@/lib/progress';
import { useStudyProgress } from '@/components/providers/StudyProgressProvider';
import { CourseSidebar } from '@/components/layout/CourseSidebar';
import {
  HeaderCapstoneAction,
  ReadingProgressBeam,
  ThemeSwitcher,
} from '@/components/ui/avara-primitives';
import { PageTransition } from '@/components/layout/PageTransition';

interface StudioShellProps {
  tracks: TrackNavMeta[];
  allLessons: LessonNavMeta[];
  capstoneMeta: CapstoneStageNavMeta[];
  children: React.ReactNode;
}

export function StudioShell({
  tracks,
  allLessons,
  capstoneMeta,
  children,
}: StudioShellProps) {
  const pathname = usePathname() || '/';
  const { state, theme, setTheme } = useStudyProgress();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isHomePage = pathname === '/';

  const activeView: AppViewMode = useMemo(() => {
    if (pathname.startsWith('/capstone')) return 'capstone';
    if (pathname.startsWith('/roadmap')) return 'roadmap';
    return 'lesson';
  }, [pathname]);

  // Parse /courses/[trackId]/lessons/[lessonId] from current pathname if present
  const routeMatch = useMemo(() => {
    const match = pathname.match(/^\/courses\/([^/]+)\/lessons\/([^/]+)/);
    if (!match) return null;
    return {
      trackId: match[1] as TrackId,
      lessonId: match[2],
    };
  }, [pathname]);

  const activeTrackId: TrackId =
    routeMatch?.trackId ?? state.activeTrackId ?? 'react-nextjs';
  const activeLessonId: string =
    routeMatch?.lessonId ?? state.activeLessonId ?? 'react-about-and-nextjs';

  const activeTrack = useMemo(
    () => tracks.find((t) => t.id === activeTrackId) ?? tracks[0],
    [tracks, activeTrackId]
  );

  const activeLesson = useMemo(
    () =>
      allLessons.find((l) => l.id === activeLessonId) ??
      allLessons[0],
    [allLessons, activeLessonId]
  );

  const capstoneSummary = useMemo(
    () => calculateCapstoneProgress(capstoneMeta, state),
    [capstoneMeta, state]
  );

  const capstoneActionHref =
    activeView === 'capstone'
      ? getLessonHref(activeTrack.id, activeLesson.id)
      : '/capstone';

  if (isHomePage) {
    return <PageTransition>{children}</PageTransition>;
  }

  return (
    <div className="min-h-screen flex bg-[#F8F9FC] dark:bg-[#070510] text-slate-900 dark:text-slate-100">
      <ReadingProgressBeam />

      {/* Desktop Collapsible Left Sidebar */}
      {sidebarOpen && (
        <div className="hidden lg:block w-[296px] shrink-0 p-3 h-screen sticky top-0">
          <CourseSidebar
            tracks={tracks}
            allLessons={allLessons}
            activeTrackId={activeTrack.id}
            activeLessonId={activeLesson.id}
            activeView={activeView}
            state={state}
            onCollapse={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <button
            type="button"
            aria-label="Đóng menu điều hướng"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="relative z-10 p-3 h-full">
            <CourseSidebar
              tracks={tracks}
              allLessons={allLessons}
              activeTrackId={activeTrack.id}
              activeLessonId={activeLesson.id}
              activeView={activeView}
              state={state}
              onNavigate={() => setMobileMenuOpen(false)}
              onCollapse={() => setMobileMenuOpen(false)}
              isMobileOverlay
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 relative">
        {/* Top Sticky Header with Prominent Thực chiến A->Z Action + Theme Switcher */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 px-5 sm:px-8 py-3 bg-[#F8F9FC]/85 dark:bg-[#070510]/85 backdrop-blur-md border-b border-slate-200/60 dark:border-[#1B1630]/80">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* Mobile menu trigger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở danh mục bài học"
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-[#241E3D] bg-white dark:bg-[#110E20] text-slate-700 dark:text-slate-200 cursor-pointer shrink-0"
            >
              <Menu className="h-4 w-4" />
            </button>

            {/* Desktop reopen sidebar trigger */}
            {!sidebarOpen && (
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Mở lại thanh điều hướng"
                className="hidden lg:inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-slate-200 dark:border-[#241E3D] bg-white dark:bg-[#110E20] text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-violet-500/50 transition-colors cursor-pointer shrink-0"
              >
                <PanelLeftOpen className="h-4 w-4" />
                <span>Mở danh mục</span>
              </button>
            )}

            <span className="hidden md:inline-block font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
              {activeView === 'capstone'
                ? 'Senior Builder Studio · Next.js 16 + Spring Boot 3'
                : activeView === 'roadmap'
                  ? 'Lộ trình Fullstack cá nhân'
                  : `${activeTrack.name} · ${activeLesson.sidebarTitle}`}
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <HeaderCapstoneAction
              active={activeView === 'capstone'}
              readinessPercent={capstoneSummary.readinessPercent}
              href={capstoneActionHref}
            />
            <ThemeSwitcher theme={theme} onToggle={setTheme} />
          </div>
        </header>

        <PageTransition>{children}</PageTransition>
      </main>
    </div>
  );
}
