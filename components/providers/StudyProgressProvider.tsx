'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  PROGRESS_STORAGE_KEY,
  createInitialProgressState,
  getTodayIsoDate,
  recordStudyDate,
} from '@/lib/progress';
import type {
  ConfidenceLevel,
  StudyProgressState,
  TrackId,
} from '@/lib/types';

const THEME_STORAGE_KEY = 'devpath_theme_v1';

interface StudyProgressContextValue {
  state: StudyProgressState;
  hydrated: boolean;
  theme: 'dark' | 'light';
  setTheme: (next: 'dark' | 'light') => void;
  setActiveLessonRoute: (trackId: TrackId, lessonId: string) => void;
  toggleLessonComplete: (lessonId: string) => void;
  setConfidence: (lessonId: string, confidence: ConfidenceLevel) => void;
  saveNote: (lessonId: string, note: string) => void;
  saveQuizScore: (
    lessonId: string,
    quizId: string,
    correct: number,
    total: number
  ) => void;
  addMilestone: (trackId: TrackId, title: string, targetWeek: string) => void;
  toggleMilestone: (id: string) => void;
  deleteMilestone: (id: string) => void;
  importProgress: (imported: StudyProgressState) => void;
  toggleCapstoneDod: (dodId: string) => void;
  selectCapstoneAdr: (stageId: string, optionId: 'A' | 'B' | 'C') => void;
  passCapstoneReview: (stageId: string) => void;
}

const StudyProgressContext = createContext<StudyProgressContextValue | null>(
  null
);

export function StudyProgressProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [state, setState] = useState<StudyProgressState>(() =>
    createInitialProgressState('react-nextjs', 'react-about-and-nextjs')
  );
  const [hydrated, setHydrated] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Partial<StudyProgressState>;
          if (parsed && parsed.version === 1) {
            setState((prev) => ({
              ...prev,
              ...parsed,
              lessons: parsed.lessons ?? {},
              customMilestones: Array.isArray(parsed.customMilestones)
                ? parsed.customMilestones
                : [],
              studyDates: Array.isArray(parsed.studyDates)
                ? parsed.studyDates
                : [],
            }));
          }
        }
        const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme === 'light' || savedTheme === 'dark') {
          setTheme(savedTheme);
        }
      } catch {
        // Ignore storage read errors in restricted iframes
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const setActiveLessonRoute = useCallback(
    (trackId: TrackId, lessonId: string) => {
      setState((prev) => {
        if (
          prev.activeTrackId === trackId &&
          prev.activeLessonId === lessonId
        ) {
          return prev;
        }
        return {
          ...prev,
          activeTrackId: trackId,
          activeLessonId: lessonId,
        };
      });
    },
    []
  );

  const toggleLessonComplete = useCallback((lessonId: string) => {
    const today = getTodayIsoDate();
    setState((prev) => {
      const existing = prev.lessons[lessonId] ?? {
        completed: false,
        quizScores: {},
      };
      const nextCompleted = !existing.completed;
      return {
        ...prev,
        studyDates: nextCompleted
          ? recordStudyDate(prev.studyDates, today)
          : prev.studyDates,
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...existing,
            completed: nextCompleted,
            completedAt: nextCompleted ? today : undefined,
          },
        },
      };
    });
  }, []);

  const setConfidence = useCallback(
    (lessonId: string, confidence: ConfidenceLevel) => {
      const today = getTodayIsoDate();
      setState((prev) => {
        const existing = prev.lessons[lessonId] ?? {
          completed: false,
          quizScores: {},
        };
        return {
          ...prev,
          studyDates: recordStudyDate(prev.studyDates, today),
          lessons: {
            ...prev.lessons,
            [lessonId]: {
              ...existing,
              confidence,
            },
          },
        };
      });
    },
    []
  );

  const saveNote = useCallback((lessonId: string, note: string) => {
    const today = getTodayIsoDate();
    setState((prev) => {
      const existing = prev.lessons[lessonId] ?? {
        completed: false,
        quizScores: {},
      };
      return {
        ...prev,
        studyDates: recordStudyDate(prev.studyDates, today),
        lessons: {
          ...prev.lessons,
          [lessonId]: {
            ...existing,
            note,
          },
        },
      };
    });
  }, []);

  const saveQuizScore = useCallback(
    (lessonId: string, quizId: string, correct: number, total: number) => {
      const today = getTodayIsoDate();
      setState((prev) => {
        const existing = prev.lessons[lessonId] ?? {
          completed: false,
          quizScores: {},
        };
        const prevBest = existing.quizScores[quizId];
        const nextScore =
          prevBest && prevBest.correct >= correct
            ? prevBest
            : { correct, total };
        return {
          ...prev,
          studyDates: recordStudyDate(prev.studyDates, today),
          lessons: {
            ...prev.lessons,
            [lessonId]: {
              ...existing,
              quizScores: {
                ...existing.quizScores,
                [quizId]: nextScore,
              },
            },
          },
        };
      });
    },
    []
  );

  const addMilestone = useCallback(
    (trackId: TrackId, title: string, targetWeek: string) => {
      const today = getTodayIsoDate();
      setState((prev) => ({
        ...prev,
        customMilestones: [
          ...prev.customMilestones,
          {
            id: `ms-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            trackId,
            title,
            targetWeek,
            completed: false,
            createdAt: today,
          },
        ],
      }));
    },
    []
  );

  const toggleMilestone = useCallback((id: string) => {
    const today = getTodayIsoDate();
    setState((prev) => ({
      ...prev,
      studyDates: recordStudyDate(prev.studyDates, today),
      customMilestones: prev.customMilestones.map((m) =>
        m.id === id ? { ...m, completed: !m.completed } : m
      ),
    }));
  }, []);

  const deleteMilestone = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      customMilestones: prev.customMilestones.filter((m) => m.id !== id),
    }));
  }, []);

  const importProgress = useCallback((imported: StudyProgressState) => {
    setState(imported);
  }, []);

  const toggleCapstoneDod = useCallback((dodId: string) => {
    const today = getTodayIsoDate();
    setState((prev) => {
      const current = prev.capstoneCompletedDodIds ?? [];
      const exists = current.includes(dodId);
      const next = exists
        ? current.filter((item) => item !== dodId)
        : [...current, dodId];
      return {
        ...prev,
        studyDates: recordStudyDate(prev.studyDates, today),
        capstoneCompletedDodIds: next,
      };
    });
  }, []);

  const selectCapstoneAdr = useCallback(
    (stageId: string, optionId: 'A' | 'B' | 'C') => {
      const today = getTodayIsoDate();
      setState((prev) => ({
        ...prev,
        studyDates: recordStudyDate(prev.studyDates, today),
        capstoneAdrSelections: {
          ...(prev.capstoneAdrSelections ?? {}),
          [stageId]: optionId,
        },
      }));
    },
    []
  );

  const passCapstoneReview = useCallback((stageId: string) => {
    const today = getTodayIsoDate();
    setState((prev) => {
      const current = prev.capstoneReviewPassedStages ?? [];
      if (current.includes(stageId)) return prev;
      return {
        ...prev,
        studyDates: recordStudyDate(prev.studyDates, today),
        capstoneReviewPassedStages: [...current, stageId],
      };
    });
  }, []);

  const value = useMemo<StudyProgressContextValue>(
    () => ({
      state,
      hydrated,
      theme,
      setTheme,
      setActiveLessonRoute,
      toggleLessonComplete,
      setConfidence,
      saveNote,
      saveQuizScore,
      addMilestone,
      toggleMilestone,
      deleteMilestone,
      importProgress,
      toggleCapstoneDod,
      selectCapstoneAdr,
      passCapstoneReview,
    }),
    [
      state,
      hydrated,
      theme,
      setActiveLessonRoute,
      toggleLessonComplete,
      setConfidence,
      saveNote,
      saveQuizScore,
      addMilestone,
      toggleMilestone,
      deleteMilestone,
      importProgress,
      toggleCapstoneDod,
      selectCapstoneAdr,
      passCapstoneReview,
    ]
  );

  return (
    <StudyProgressContext.Provider value={value}>
      {children}
    </StudyProgressContext.Provider>
  );
}

export function useStudyProgress(): StudyProgressContextValue {
  const ctx = useContext(StudyProgressContext);
  if (!ctx) {
    throw new Error(
      'useStudyProgress must be used within a StudyProgressProvider'
    );
  }
  return ctx;
}
