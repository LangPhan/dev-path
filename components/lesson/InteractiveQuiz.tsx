'use client';

import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { QuizQuestion } from '@/lib/types';
import { gradeQuizAnswers } from '@/lib/progress';
import { ModernButton, SurfacePanel } from '@/components/ui/avara-primitives';
import { cn } from '@/lib/utils';

interface InteractiveQuizProps {
  quizId: string;
  title: string;
  questions: QuizQuestion[];
  savedScore?: { correct: number; total: number };
  onComplete: (quizId: string, correct: number, total: number) => void;
}

export function InteractiveQuiz({
  quizId,
  title,
  questions,
  savedScore,
  onComplete,
}: InteractiveQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<
    Record<string, 'A' | 'B' | 'C' | 'D'>
  >({});
  const [submittedIds, setSubmittedIds] = useState<Record<string, boolean>>({});

  if (questions.length === 0) return null;

  const q = questions[currentIdx];
  const chosenKey = selected[q.id];
  const isSubmitted = Boolean(submittedIds[q.id]);
  const isCorrect = isSubmitted && chosenKey === q.correctKey;

  const handleSelect = (key: 'A' | 'B' | 'C' | 'D') => {
    if (isSubmitted) return;
    setSelected((prev) => ({ ...prev, [q.id]: key }));
  };

  const handleSubmit = () => {
    if (!chosenKey || isSubmitted) return;
    const nextSubmitted = { ...submittedIds, [q.id]: true };
    setSubmittedIds(nextSubmitted);

    const answeredAll = questions.every((item) => nextSubmitted[item.id]);
    if (answeredAll) {
      const result = gradeQuizAnswers(questions, { ...selected, [q.id]: chosenKey });
      onComplete(quizId, result.correct, result.total);
    }
  };

  const handleReset = () => {
    setSelected({});
    setSubmittedIds({});
    setCurrentIdx(0);
  };

  const answeredCount = Object.keys(submittedIds).length;
  const currentScore = gradeQuizAnswers(questions, selected);

  return (
    <SurfacePanel className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-[#211C38] px-5 py-4">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="h-4 w-4 text-violet-500 shrink-0" />
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </h3>
        </div>
        <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
          {savedScore
            ? `Điểm tốt nhất: ${savedScore.correct}/${savedScore.total}`
            : answeredCount > 0
              ? `Đúng ${currentScore.correct}/${answeredCount}`
              : `${questions.length} câu hỏi`}
        </div>
      </div>

      <div className="p-5 space-y-5">
        <div className="flex items-start gap-2.5 text-sm sm:text-[15px] font-medium leading-relaxed text-slate-900 dark:text-slate-100">
          <span className="font-mono text-violet-600 dark:text-violet-400 tabular-nums shrink-0">
            {currentIdx + 1}.
          </span>
          <span>{q.question}</span>
        </div>

        <div className="space-y-2.5">
          {q.options.map((opt) => {
            const isSelected = chosenKey === opt.key;
            const showRight = isSubmitted && opt.key === q.correctKey;
            const showWrong = isSubmitted && isSelected && opt.key !== q.correctKey;

            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => handleSelect(opt.key)}
                disabled={isSubmitted}
                className={cn(
                  'w-full text-left rounded-lg border px-4 py-3 text-sm transition-all duration-150 flex items-start gap-3 cursor-pointer disabled:cursor-default',
                  showRight
                    ? 'border-emerald-500 bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                    : showWrong
                      ? 'border-rose-500 bg-rose-500/10 text-rose-900 dark:text-rose-200'
                      : isSelected
                        ? 'border-violet-500 bg-violet-500/10 text-slate-900 dark:text-white'
                        : 'border-slate-200 dark:border-[#241E3D] bg-slate-50/50 dark:bg-[#0A0816] text-slate-700 dark:text-slate-300 hover:border-violet-400/60 dark:hover:border-violet-500/50'
                )}
              >
                <span className="font-mono font-semibold text-xs mt-0.5 text-violet-600 dark:text-violet-400 shrink-0">
                  {opt.key}.
                </span>
                <span className="flex-1 leading-relaxed">{opt.text}</span>
                {showRight && (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                )}
                {showWrong && (
                  <XCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                )}
              </button>
            );
          })}
        </div>

        {isSubmitted && (
          <div
            className={cn(
              'rounded-lg border p-4 text-sm leading-relaxed',
              isCorrect
                ? 'border-emerald-500/40 bg-emerald-500/8 text-slate-800 dark:text-slate-200'
                : 'border-amber-500/40 bg-amber-500/8 text-slate-800 dark:text-slate-200'
            )}
          >
            <div className="font-semibold mb-1">
              {isCorrect
                ? 'Chính xác!'
                : `Chưa đúng — đáp án chính xác là ${q.correctKey}.`}
            </div>
            <p className="text-slate-700 dark:text-slate-300">{q.explanation}</p>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 dark:border-[#1E1933] pt-4">
          <ModernButton
            size="sm"
            variant="ghost"
            onClick={handleReset}
            aria-label="Làm lại bài kiểm tra"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Làm lại</span>
          </ModernButton>

          <div className="flex items-center gap-2">
            <ModernButton
              size="icon"
              variant="secondary"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              aria-label="Câu hỏi trước"
            >
              <ChevronLeft className="h-4 w-4" />
            </ModernButton>
            <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300 px-1.5">
              {currentIdx + 1}/{questions.length}
            </span>
            <ModernButton
              size="icon"
              variant="secondary"
              disabled={currentIdx === questions.length - 1}
              onClick={() =>
                setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))
              }
              aria-label="Câu hỏi tiếp theo"
            >
              <ChevronRight className="h-4 w-4" />
            </ModernButton>
          </div>

          <ModernButton
            size="sm"
            variant="primary"
            disabled={!chosenKey || isSubmitted}
            onClick={handleSubmit}
          >
            Gửi câu trả lời
          </ModernButton>
        </div>
      </div>
    </SurfacePanel>
  );
}
