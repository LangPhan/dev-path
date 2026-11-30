import type {
  CapstoneStage,
  CustomMilestone,
  LearningTrack,
  Lesson,
  QuizQuestion,
  StudyProgressState,
  TrackId,
} from './types';

export const PROGRESS_STORAGE_KEY = 'devpath_fullstack_progress_v1';

export function createInitialProgressState(
  defaultTrackId: TrackId = 'react-nextjs',
  defaultLessonId = 'react-about-and-nextjs'
): StudyProgressState {
  return {
    version: 1,
    lessons: {},
    customMilestones: [],
    studyDates: [],
    activeTrackId: defaultTrackId,
    activeLessonId: defaultLessonId,
    weeklyGoalLessons: 4,
  };
}

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function recordStudyDate(dates: string[], dateStr: string): string[] {
  if (dates.includes(dateStr)) return dates;
  return [...dates, dateStr].sort();
}

export function computeStudyStreak(
  studyDates: string[],
  todayStr: string = getTodayIsoDate()
): number {
  if (studyDates.length === 0) return 0;
  const uniqueSorted = Array.from(new Set(studyDates)).sort().reverse();

  const toDayNumber = (iso: string): number => {
    const [y, m, d] = iso.split('-').map(Number);
    return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
  };

  const todayNum = toDayNumber(todayStr);
  const latestNum = toDayNumber(uniqueSorted[0]);

  if (todayNum - latestNum > 1) {
    return 0;
  }

  let streak = 1;
  let expected = latestNum - 1;
  for (let i = 1; i < uniqueSorted.length; i++) {
    const current = toDayNumber(uniqueSorted[i]);
    if (current === expected) {
      streak += 1;
      expected -= 1;
    } else if (current < expected) {
      break;
    }
  }
  return streak;
}

export interface TrackProgressSummary {
  trackId: TrackId;
  completedLessons: number;
  totalLessons: number;
  completedMilestones: number;
  totalMilestones: number;
  percent: number;
  totalMinutes: number;
  completedMinutes: number;
}

export function calculateTrackProgress(
  track: Pick<LearningTrack, 'id'>,
  allLessons: Pick<Lesson, 'id' | 'trackId' | 'durationMinutes'>[],
  state: StudyProgressState
): TrackProgressSummary {
  const trackLessons = allLessons.filter((l) => l.trackId === track.id);
  const completedLessons = trackLessons.filter(
    (l) => state.lessons[l.id]?.completed
  ).length;
  const totalMinutes = trackLessons.reduce(
    (acc, l) => acc + l.durationMinutes,
    0
  );
  const completedMinutes = trackLessons
    .filter((l) => state.lessons[l.id]?.completed)
    .reduce((acc, l) => acc + l.durationMinutes, 0);

  const trackMilestones = state.customMilestones.filter(
    (m) => m.trackId === track.id
  );
  const completedMilestones = trackMilestones.filter((m) => m.completed).length;

  const totalItems = trackLessons.length + trackMilestones.length;
  const completedItems = completedLessons + completedMilestones;
  const percent =
    totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

  return {
    trackId: track.id,
    completedLessons,
    totalLessons: trackLessons.length,
    completedMilestones,
    totalMilestones: trackMilestones.length,
    percent,
    totalMinutes,
    completedMinutes,
  };
}

export function calculateOverallProgress(
  tracks: Pick<LearningTrack, 'id'>[],
  allLessons: Pick<Lesson, 'id'>[],
  state: StudyProgressState
): {
  completedLessons: number;
  totalLessons: number;
  completedMilestones: number;
  totalMilestones: number;
  percent: number;
  masteredCount: number;
  reviewCount: number;
  totalQuizAnswered: number;
  totalQuizCorrect: number;
} {
  const totalLessons = allLessons.length;
  const completedLessons = allLessons.filter(
    (l) => state.lessons[l.id]?.completed
  ).length;
  const totalMilestones = state.customMilestones.length;
  const completedMilestones = state.customMilestones.filter(
    (m) => m.completed
  ).length;

  const totalItems = totalLessons + totalMilestones;
  const completedItems = completedLessons + completedMilestones;
  const percent =
    totalItems === 0 ? 0 : Math.round((completedItems / totalItems) * 100);

  let masteredCount = 0;
  let reviewCount = 0;
  let totalQuizAnswered = 0;
  let totalQuizCorrect = 0;

  for (const entry of Object.values(state.lessons)) {
    if (entry.confidence === 'mastered') masteredCount += 1;
    if (entry.confidence === 'review') reviewCount += 1;
    for (const score of Object.values(entry.quizScores ?? {})) {
      totalQuizAnswered += score.total;
      totalQuizCorrect += score.correct;
    }
  }

  return {
    completedLessons,
    totalLessons,
    completedMilestones,
    totalMilestones,
    percent,
    masteredCount,
    reviewCount,
    totalQuizAnswered,
    totalQuizCorrect,
  };
}

export function filterLessonsByQuery<
  T extends {
    id: string;
    trackId: TrackId;
    title: string;
    sidebarTitle: string;
    subtitle?: string;
    keyTakeaway?: string;
    sections?: { title: string }[];
  },
>(lessons: T[], query: string): T[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return lessons;

  const normalize = (s: string) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

  const normalizedQuery = normalize(trimmed);

  return lessons.filter((lesson) => {
    const haystack = [
      lesson.title,
      lesson.sidebarTitle,
      lesson.subtitle ?? '',
      lesson.keyTakeaway ?? '',
      ...(lesson.sections ? lesson.sections.map((sec) => sec.title) : []),
    ]
      .map(normalize)
      .join(' ');
    return haystack.includes(normalizedQuery);
  });
}

export function gradeQuizAnswers(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, 'A' | 'B' | 'C' | 'D'>
): { correct: number; total: number; percentage: number } {
  const total = questions.length;
  if (total === 0) return { correct: 0, total: 0, percentage: 0 };

  let correct = 0;
  for (const q of questions) {
    if (selectedAnswers[q.id] === q.correctKey) {
      correct += 1;
    }
  }
  return {
    correct,
    total,
    percentage: Math.round((correct / total) * 100),
  };
}

export function validateMilestoneInput(input: {
  title: string;
  targetWeek: string;
}): { valid: boolean; error?: string } {
  const title = input.title.trim();
  if (title.length < 3) {
    return {
      valid: false,
      error: 'Tên mục tiêu cần ít nhất 3 ký tự.',
    };
  }
  if (title.length > 100) {
    return {
      valid: false,
      error: 'Tên mục tiêu không vượt quá 100 ký tự.',
    };
  }
  const targetWeek = input.targetWeek.trim();
  if (!targetWeek) {
    return {
      valid: false,
      error: 'Vui lòng nhập mốc thời gian dự kiến (ví dụ: Tuần 4).',
    };
  }
  return { valid: true };
}

export function findNextLesson(
  tracks: LearningTrack[],
  allLessons: Lesson[],
  currentLessonId: string
): Lesson | null {
  const orderedIds: string[] = [];
  for (const track of tracks) {
    for (const mod of track.modules) {
      for (const lid of mod.lessonIds) {
        orderedIds.push(lid);
      }
    }
  }
  const idx = orderedIds.indexOf(currentLessonId);
  if (idx === -1 || idx >= orderedIds.length - 1) return null;
  const nextId = orderedIds[idx + 1];
  return allLessons.find((l) => l.id === nextId) ?? null;
}

export function parseImportedProgress(
  rawJson: string
): { ok: true; state: StudyProgressState } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(rawJson) as Partial<StudyProgressState>;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== 1) {
      return {
        ok: false,
        error: 'File sao lưu không đúng định dạng DevPath v1.',
      };
    }
    if (!parsed.lessons || typeof parsed.lessons !== 'object') {
      return { ok: false, error: 'Thiếu dữ liệu tiến độ bài học.' };
    }
    const base = createInitialProgressState();
    const validMilestones: CustomMilestone[] = Array.isArray(
      parsed.customMilestones
    )
      ? parsed.customMilestones.filter(
          (m): m is CustomMilestone =>
            Boolean(m && typeof m.id === 'string' && typeof m.title === 'string')
        )
      : [];
    return {
      ok: true,
      state: {
        ...base,
        ...parsed,
        version: 1,
        customMilestones: validMilestones,
        studyDates: Array.isArray(parsed.studyDates)
          ? parsed.studyDates.filter((d): d is string => typeof d === 'string')
          : [],
      },
    };
  } catch {
    return { ok: false, error: 'JSON không hợp lệ. Vui lòng kiểm tra lại file.' };
  }
}

export function computeSystemDesignMetrics(params: {
  dailyActiveUsers: number;
  requestsPerUserPerDay: number;
  readRatioPercent: number;
  cacheHitRatePercent: number;
  avgPayloadKb: number;
}) {
  const totalDailyRequests =
    params.dailyActiveUsers * params.requestsPerUserPerDay;
  const avgQps = totalDailyRequests / 86_400;
  const peakQps = avgQps * 3;
  const readQps = peakQps * (params.readRatioPercent / 100);
  const writeQps = peakQps - readQps;
  const dbReadQps = readQps * (1 - params.cacheHitRatePercent / 100);
  const totalDbQps = dbReadQps + writeQps;
  const bandwidthMbps = (peakQps * params.avgPayloadKb * 8) / 1024;
  const recommendedAppServers = Math.max(2, Math.ceil(peakQps / 1500));
  const needsShardingOrReadReplicas = totalDbQps > 4000;

  return {
    avgQps: Math.round(avgQps),
    peakQps: Math.round(peakQps),
    readQps: Math.round(readQps),
    writeQps: Math.round(writeQps),
    dbReadQps: Math.round(dbReadQps),
    totalDbQps: Math.round(totalDbQps),
    bandwidthMbps: Number(bandwidthMbps.toFixed(1)),
    recommendedAppServers,
    needsShardingOrReadReplicas,
  };
}

export function computeNextjsRscMetrics(params: {
  clientLeafOnly: boolean;
  parallelFetch: boolean;
  streamingSuspense: boolean;
}) {
  const clientBundleKb = params.clientLeafOnly ? 92 : 348;
  const fetchTimeMs = params.parallelFetch ? 180 : 540;
  const ttfbMs = params.streamingSuspense ? 95 : 80 + fetchTimeMs;
  const hydrateMs = params.clientLeafOnly ? 75 : 310;
  const lcpMs = ttfbMs + (params.streamingSuspense ? 180 : 120) + hydrateMs;

  return {
    clientBundleKb,
    fetchTimeMs,
    ttfbMs,
    lcpMs,
    rating:
      lcpMs <= 500
        ? ('Tối ưu (Good)' as const)
        : lcpMs <= 900
          ? ('Trung bình (Needs Improvement)' as const)
          : ('Chậm (Poor)' as const),
  };
}

export function calculateCapstoneProgress(
  stages: {
    id: string;
    dodChecklist: { id: string }[];
    adrOptions: { id: 'A' | 'B' | 'C'; isRecommended: boolean }[];
  }[],
  state: StudyProgressState
): {
  completedDodCount: number;
  totalDodCount: number;
  correctAdrCount: number;
  passedReviewCount: number;
  totalStages: number;
  completedStageIds: string[];
  readinessPercent: number;
} {
  const checkedSet = new Set(state.capstoneCompletedDodIds ?? []);
  const adrSelections = state.capstoneAdrSelections ?? {};
  const passedReviews = new Set(state.capstoneReviewPassedStages ?? []);

  let completedDodCount = 0;
  let totalDodCount = 0;
  let correctAdrCount = 0;
  let passedReviewCount = 0;
  const completedStageIds: string[] = [];

  for (const stage of stages) {
    totalDodCount += stage.dodChecklist.length;
    const stageDodDone = stage.dodChecklist.filter((item) =>
      checkedSet.has(item.id)
    ).length;
    completedDodCount += stageDodDone;

    const selectedAdr = adrSelections[stage.id];
    const recommendedAdr = stage.adrOptions.find((o) => o.isRecommended)?.id;
    const adrCorrect = Boolean(selectedAdr && selectedAdr === recommendedAdr);
    if (adrCorrect) {
      correctAdrCount += 1;
    }

    const reviewPassed = passedReviews.has(stage.id);
    if (reviewPassed) {
      passedReviewCount += 1;
    }

    if (
      stage.dodChecklist.length > 0 &&
      stageDodDone === stage.dodChecklist.length &&
      adrCorrect &&
      reviewPassed
    ) {
      completedStageIds.push(stage.id);
    }
  }

  const totalStages = stages.length;
  const totalCheckpoints = totalDodCount + totalStages * 2;
  const earnedCheckpoints =
    completedDodCount + correctAdrCount + passedReviewCount;
  const readinessPercent =
    totalCheckpoints === 0
      ? 0
      : Math.round((earnedCheckpoints / totalCheckpoints) * 100);

  return {
    completedDodCount,
    totalDodCount,
    correctAdrCount,
    passedReviewCount,
    totalStages,
    completedStageIds,
    readinessPercent,
  };
}
