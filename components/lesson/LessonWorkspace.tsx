'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  NotebookPen,
  PlayCircle,
  Rocket,
  Save,
  Sparkles,
} from 'lucide-react';
import type {
  ConfidenceLevel,
  LearningTrack,
  Lesson,
} from '@/lib/types';
import { type LessonNavMeta, getLessonHref } from '@/lib/navigation';
import { useStudyProgress } from '@/components/providers/StudyProgressProvider';
import { InteractiveDiagram } from './InteractiveDiagram';
import { InteractiveQuiz } from './InteractiveQuiz';
import { InteractiveLab } from './InteractiveLab';
import { FlashcardDeck } from './FlashcardDeck';
import { SectionMinimap, type TocHeading } from './SectionMinimap';
import { CustomCodeBlock } from '@/components/custom/blocks/CustomCodeBlock';
import {
  ModernButton,
  SpotlightSurface,
  SurfacePanel,
} from '@/components/ui/avara-primitives';
import { cn } from '@/lib/utils';

interface LessonWorkspaceProps {
  track: LearningTrack;
  lesson: Lesson;
  nextLesson: LessonNavMeta | null;
}

const CONFIDENCE_OPTIONS: { value: ConfidenceLevel; label: string }[] = [
  { value: 'review', label: 'Cần ôn lại' },
  { value: 'understood', label: 'Đã hiểu' },
  { value: 'mastered', label: 'Thành thạo' },
];

export function LessonWorkspace({
  track,
  lesson,
  nextLesson,
}: LessonWorkspaceProps) {
  const {
    state,
    hydrated,
    setActiveLessonRoute,
    toggleLessonComplete,
    setConfidence,
    saveNote,
    saveQuizScore,
  } = useStudyProgress();

  const entry = state.lessons[lesson.id];

  const [noteDraft, setNoteDraft] = useState(entry?.note ?? '');
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);
  const [activeVideoStart, setActiveVideoStart] = useState<number>(
    lesson.videoSource?.defaultStartSeconds ?? 0
  );
  const [activeHeadingId, setActiveHeadingId] = useState<string>(
    lesson.sections[0]?.id ?? 'summary'
  );
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setActiveLessonRoute(track.id, lesson.id);
  }, [track.id, lesson.id, setActiveLessonRoute]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setNoteDraft(entry?.note ?? '');
      setActiveVideoStart(lesson.videoSource?.defaultStartSeconds ?? 0);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [hydrated, lesson.id, entry?.note, lesson.videoSource?.defaultStartSeconds]);

  const headings: TocHeading[] = useMemo(() => {
    const items: TocHeading[] = lesson.sections.map((s) => ({
      id: s.id,
      title: s.title,
    }));
    items.push({ id: 'final-quiz', title: lesson.finalQuiz.title });
    items.push({ id: 'summary-flashcards', title: 'Kiến thức đáng nhớ' });
    items.push({ id: 'personal-notes', title: 'Ghi chú & Đánh dấu tiến độ' });
    return items;
  }, [lesson]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveHeadingId(visible[0].target.id);
        }
      },
      { rootMargin: '-15% 0px -65% 0px', threshold: 0.05 }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  const jumpToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveHeadingId(id);
    }
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    saveNote(lesson.id, noteDraft);
    setNoteSavedFeedback(true);
    window.setTimeout(() => setNoteSavedFeedback(false), 2000);
  };

  const isCompleted = Boolean(entry?.completed);

  return (
    <article
      ref={containerRef}
      className="relative mx-auto w-full max-w-[840px] px-5 sm:px-8 pt-6 pb-24"
    >
      <SectionMinimap
        headings={headings}
        activeId={activeHeadingId}
        onJump={jumpToHeading}
      />

      {/* Breadcrumbs matching Sydexa with Next.js Links */}
      <nav
        aria-label="Điều hướng phân cấp"
        className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-7"
      >
        <Link
          href="/roadmap"
          className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer whitespace-nowrap"
        >
          Lộ trình Fullstack
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
        <Link
          href={`/courses/${track.id}`}
          className="text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-300 transition-colors whitespace-nowrap"
        >
          {track.name}
        </Link>
        <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" />
        <span className="text-slate-900 dark:text-slate-100 font-medium truncate max-w-[260px]">
          {lesson.sidebarTitle}
        </span>
      </nav>

      {/* Hero Header */}
      <motion.header
        key={lesson.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-4 pb-8 border-b border-slate-200/80 dark:border-[#1E1933]"
      >
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>Giai đoạn {track.phase}</span>
          <span aria-hidden="true">·</span>
          <span>{lesson.level}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">
            {lesson.durationMinutes} phút tự học
          </span>
          {isCompleted && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Đã hoàn thành
              </span>
            </>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white leading-[1.18] text-balance">
          {lesson.title}
        </h1>

        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-[68ch]">
          {lesson.subtitle}
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <ModernButton
            size="sm"
            variant={isCompleted ? 'success' : 'primary'}
            onClick={() => toggleLessonComplete(lesson.id)}
          >
            <Check className="h-4 w-4" />
            <span>
              {isCompleted ? 'Đã hoàn thành bài học' : 'Đánh dấu hoàn thành'}
            </span>
          </ModernButton>
          <ModernButton
            size="sm"
            variant="secondary"
            onClick={() => jumpToHeading('personal-notes')}
          >
            <NotebookPen className="h-3.5 w-3.5" />
            <span>Ghi chú cá nhân</span>
          </ModernButton>
        </div>
      </motion.header>

      {/* Embedded YouTube Course Companion & Chapter Jumper */}
      {lesson.videoSource && (
        <SurfacePanel className="mt-8 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-[#211C38] px-5 py-3.5 bg-slate-50/80 dark:bg-[#120E23]">
            <div className="flex items-center gap-2.5 min-w-0">
              <PlayCircle className="h-4 w-4 text-violet-500 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                  Video bài giảng gốc: {lesson.videoSource.title}
                </div>
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  {lesson.videoSource.author} · {lesson.videoSource.durationLabel}
                </div>
              </div>
            </div>
            <a
              href={lesson.videoSource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap shrink-0"
            >
              <span>Xem trên YouTube</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="aspect-video w-full bg-black">
            <iframe
              key={`${lesson.videoSource.youtubeId}-${activeVideoStart}`}
              src={`https://www.youtube.com/embed/${lesson.videoSource.youtubeId}?start=${activeVideoStart}&rel=0`}
              title={lesson.videoSource.title}
              className="h-full w-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          {lesson.videoSource.chapters.length > 0 && (
            <div className="p-4 sm:p-5 space-y-2.5 bg-white dark:bg-[#0D0A1A]">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Mốc thời gian 5 học phần trong video (bấm để tua nhanh tới từng phần):
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {lesson.videoSource.chapters.map((ch) => {
                  const isCurrent = activeVideoStart === ch.startSeconds;
                  return (
                    <button
                      key={ch.timeLabel}
                      type="button"
                      onClick={() => setActiveVideoStart(ch.startSeconds)}
                      className={cn(
                        'flex items-start gap-2.5 rounded-xl border p-2.5 text-left transition-colors cursor-pointer',
                        isCurrent
                          ? 'border-violet-500/60 bg-violet-500/10 text-slate-900 dark:text-white'
                          : 'border-slate-200/80 dark:border-[#221C3A] bg-slate-50/70 dark:bg-[#130F24] hover:border-violet-500/40 text-slate-700 dark:text-slate-300'
                      )}
                    >
                      <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-violet-500/15 text-violet-600 dark:text-violet-300 shrink-0 tabular-nums">
                        {ch.timeLabel}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold truncate">
                          {ch.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                          {ch.summary}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </SurfacePanel>
      )}

      {/* Main Content Sections */}
      <div className="mt-10 space-y-14">
        {lesson.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-20 space-y-6"
          >
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {section.title}
            </h2>

            {section.paragraphs && (
              <div className="space-y-3.5">
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] sm:text-base leading-[1.7] text-slate-700 dark:text-slate-300 max-w-[70ch]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            )}

            {section.bullets && (
              <ul className="space-y-2.5 pl-5 list-disc text-[15px] leading-relaxed text-slate-700 dark:text-slate-300">
                {section.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            )}

            {section.quiz && (
              <InteractiveQuiz
                quizId={`${lesson.id}-${section.id}-quiz`}
                title={section.quiz.title}
                questions={section.quiz.questions}
                savedScore={
                  entry?.quizScores?.[`${lesson.id}-${section.id}-quiz`]
                }
                onComplete={(qid, c, t) =>
                  saveQuizScore(lesson.id, qid, c, t)
                }
              />
            )}

            {section.diagram && <InteractiveDiagram spec={section.diagram} />}

            {section.table && (
              <SurfacePanel className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-[#211C38] bg-slate-50/80 dark:bg-[#130F24]">
                      {section.table.headers.map((header) => (
                        <th
                          key={header}
                          className="px-4 py-3 text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 dark:divide-[#1E1933]">
                    {section.table.rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className="hover:bg-slate-50/60 dark:hover:bg-white/[0.02] transition-colors"
                      >
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={cn(
                              'px-4 py-3.5 align-top leading-relaxed',
                              cIdx === 0
                                ? 'font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap'
                                : 'text-slate-600 dark:text-slate-300',
                              /^\d+(ms|s|%)$/.test(cell) &&
                                'font-mono tabular-nums'
                            )}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </SurfacePanel>
            )}

            {section.codeBlock && (
              <CustomCodeBlock
                code={section.codeBlock.code}
                language={section.codeBlock.language}
                fileName={section.codeBlock.title}
              />
            )}

            {section.codePair && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <CustomCodeBlock
                  code={section.codePair.leftCode}
                  language={section.codePair.language}
                  fileName={section.codePair.leftTitle}
                  accent="danger"
                  caption={section.codePair.leftNote}
                />
                <CustomCodeBlock
                  code={section.codePair.rightCode}
                  language={section.codePair.language}
                  fileName={section.codePair.rightTitle}
                  accent="success"
                  caption={section.codePair.rightNote}
                />
              </div>
            )}

            {section.lab && (
              <InteractiveLab
                type={section.lab.type}
                title={section.lab.title}
                description={section.lab.description}
              />
            )}

            {section.callout && (
              <SpotlightSurface className="border-violet-500/30 bg-violet-500/[0.05] dark:bg-violet-500/[0.07] p-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-violet-900 dark:text-violet-200">
                    <Sparkles className="h-4 w-4 text-violet-500 shrink-0" />
                    <span>{section.callout.title}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {section.callout.body}
                  </p>
                </div>
              </SpotlightSurface>
            )}
          </section>
        ))}

        {/* Final Knowledge Check */}
        <section id="final-quiz" className="scroll-mt-20 space-y-4 pt-4">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Kiểm tra kiến thức
          </h2>
          <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            {lesson.finalQuiz.intro}
          </p>
          <InteractiveQuiz
            quizId={`${lesson.id}-final`}
            title={lesson.finalQuiz.title}
            questions={lesson.finalQuiz.questions}
            savedScore={entry?.quizScores?.[`${lesson.id}-final`]}
            onComplete={(qid, c, t) => saveQuizScore(lesson.id, qid, c, t)}
          />
        </section>

        {/* Summary & Avara UI MemoriesCard Active Recall */}
        <section
          id="summary-flashcards"
          className="scroll-mt-20 space-y-6 pt-4"
        >
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Kiến thức đáng nhớ & Tổng kết
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Nhấp vào thẻ để lật đáp án, hoặc kéo thẻ sang trái/phải để ôn tập Active Recall.
            </p>
          </div>

          <SpotlightSurface className="p-5 bg-slate-50/70 dark:bg-[#110D22]">
            <div className="flex items-start gap-3">
              <BookOpen className="h-5 w-5 text-violet-500 shrink-0 mt-0.5" />
              <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800 dark:text-slate-200 font-medium">
                {lesson.keyTakeaway}
              </p>
            </div>
          </SpotlightSurface>

          <FlashcardDeck cards={lesson.flashcards} />

          {lesson.nextSteps.length > 0 && (
            <div className="space-y-2.5 pt-2">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Hướng thực hành tiếp theo
              </h3>
              <ul className="space-y-2 pl-5 list-disc text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {lesson.nextSteps.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Personal Study Notes & Progress Controls */}
        <section id="personal-notes" className="scroll-mt-20 pt-4">
          <SurfacePanel className="p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Ghi chú tự học & Mức độ nắm vững
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Lưu trực tiếp trên trình duyệt để bạn ôn tập lại trước khi phỏng vấn Fullstack.
                </p>
              </div>
              <ModernButton
                size="sm"
                variant={isCompleted ? 'success' : 'primary'}
                onClick={() => toggleLessonComplete(lesson.id)}
              >
                <Check className="h-4 w-4" />
                <span>
                  {isCompleted ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}
                </span>
              </ModernButton>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Mức độ tự tin của bạn với bài này:
              </span>
              <div className="inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 dark:bg-[#141026] p-1">
                {CONFIDENCE_OPTIONS.map((opt) => {
                  const active = entry?.confidence === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setConfidence(lesson.id, opt.value)}
                      className={cn(
                        'rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap',
                        active
                          ? 'bg-violet-600 text-white'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                      )}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSaveNote} className="space-y-3">
              <label
                htmlFor="lesson-note-textarea"
                className="block text-xs font-medium text-slate-600 dark:text-slate-400"
              >
                Ghi chú cá nhân (ý chính, câu hỏi cần đào sâu, link repo thực hành):
              </label>
              <textarea
                id="lesson-note-textarea"
                rows={4}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Ví dụ: Cần áp dụng JOIN FETCH cho endpoint /api/orders và kiểm tra lại EXPLAIN ANALYZE trên bảng users..."
                className="w-full rounded-lg border border-slate-200 dark:border-[#262040] bg-slate-50/70 dark:bg-[#090714] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-emerald-600 dark:text-emerald-400 min-h-[1rem]">
                  {noteSavedFeedback ? 'Đã lưu ghi chú thành công.' : ''}
                </span>
                <ModernButton type="submit" size="sm" variant="secondary">
                  <Save className="h-3.5 w-3.5" />
                  <span>Lưu ghi chú</span>
                </ModernButton>
              </div>
            </form>
          </SurfacePanel>
        </section>

        {/* Next Lesson Footer Action with Next.js Links */}
        <div className="pt-4 border-t border-slate-200/80 dark:border-[#1E1933] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/roadmap"
              className="inline-flex items-center justify-center gap-2 rounded-lg h-10 px-4 text-sm font-medium bg-slate-100 text-slate-900 border border-slate-200 hover:bg-slate-200/80 dark:bg-[#141026] dark:text-slate-100 dark:border-[#251F3E] dark:hover:bg-[#1B1633] transition-colors"
            >
              Xem toàn bộ Lộ trình
            </Link>
            <Link
              href="/capstone"
              className="inline-flex items-center justify-center gap-2 rounded-lg h-10 px-4 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-white/5 transition-colors"
            >
              <Rocket className="h-3.5 w-3.5 text-violet-500" />
              <span>Thực chiến NexOrder A→Z</span>
            </Link>
          </div>

          {nextLesson && (
            <Link
              href={getLessonHref(nextLesson.trackId, nextLesson.id)}
              className="group flex items-center gap-3 rounded-xl border border-violet-500/35 bg-violet-500/10 hover:bg-violet-500/15 px-5 py-3.5 text-right transition-colors cursor-pointer"
            >
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Bài tiếp theo
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {nextLesson.sidebarTitle}
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-violet-500 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
