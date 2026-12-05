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

export function computeAwsNetworkingPacketTrace(params: {
  subnetPrefix: number;
  routeTableHasIgwOrNat: boolean;
  naclAllowsInbound443: boolean;
  naclAllowsOutboundEphemeral: boolean;
  sgAllowsInbound443: boolean;
}): {
  clampedPrefix: number;
  totalIps: number;
  awsReservedIps: number;
  usableHostIps: number;
  roundTripSuccess: boolean;
  blockedAt:
    | 'NONE'
    | 'ROUTE_TABLE'
    | 'NACL_INBOUND'
    | 'SG_INBOUND'
    | 'NACL_OUTBOUND_EPHEMERAL';
  flowLogAction: 'ACCEPT' | 'REJECT';
  diagnosis: string;
} {
  const clampedPrefix = Math.min(28, Math.max(16, Math.round(params.subnetPrefix)));
  const totalIps = 2 ** (32 - clampedPrefix);
  const awsReservedIps = 5;
  const usableHostIps = Math.max(0, totalIps - awsReservedIps);

  if (!params.routeTableHasIgwOrNat) {
    return {
      clampedPrefix,
      totalIps,
      awsReservedIps,
      usableHostIps,
      roundTripSuccess: false,
      blockedAt: 'ROUTE_TABLE',
      flowLogAction: 'REJECT',
      diagnosis:
        'Gói tin rớt ngay tại Route Table: Subnet thiếu route 0.0.0.0/0 trỏ ra Internet Gateway (hoặc NAT Gateway) nên không biết đường đi.',
    };
  }

  if (!params.naclAllowsInbound443) {
    return {
      clampedPrefix,
      totalIps,
      awsReservedIps,
      usableHostIps,
      roundTripSuccess: false,
      blockedAt: 'NACL_INBOUND',
      flowLogAction: 'REJECT',
      diagnosis:
        'Bị chặn tại ranh giới Subnet (NACL Inbound): Network ACL chưa mở cổng TCP 443 chiều đi vào.',
    };
  }

  if (!params.sgAllowsInbound443) {
    return {
      clampedPrefix,
      totalIps,
      awsReservedIps,
      usableHostIps,
      roundTripSuccess: false,
      blockedAt: 'SG_INBOUND',
      flowLogAction: 'REJECT',
      diagnosis:
        'Đi qua được NACL nhưng bị chặn tại ENI (Security Group Inbound): Security Group chưa cho phép TCP 443.',
    };
  }

  if (!params.naclAllowsOutboundEphemeral) {
    return {
      clampedPrefix,
      totalIps,
      awsReservedIps,
      usableHostIps,
      roundTripSuccess: false,
      blockedAt: 'NACL_OUTBOUND_EPHEMERAL',
      flowLogAction: 'REJECT',
      diagnosis:
        'Bẫy Stateless kinh điển: Request vào tới EC2/ALB và đi qua được Security Group chiều về (nhờ Stateful), nhưng bị NACL Outbound chặn lại vì quên mở Ephemeral Ports (1024–65535)!',
    };
  }

  return {
    clampedPrefix,
    totalIps,
    awsReservedIps,
    usableHostIps,
    roundTripSuccess: true,
    blockedAt: 'NONE',
    flowLogAction: 'ACCEPT',
    diagnosis:
      'Gói tin HTTPS khứ hồi thành công (200 OK): Route Table thông suốt, NACL cho qua cả chiều vào (443) lẫn chiều ra (Ephemeral 1024–65535), và Security Group Stateful tự động cho phép phản hồi.',
  };
}

export type SqlPlaygroundScenarioId =
  | 'left-join-on-vs-where'
  | 'not-in-null-trap'
  | 'window-top-n-ranking'
  | 'float-vs-numeric-money';

export interface SqlPlaygroundResult {
  scenarioId: SqlPlaygroundScenarioId;
  mode: 'pitfall' | 'senior';
  sqlSnippet: string;
  returnedRowCount: number;
  executionNote: string;
  sampleRows: { col1: string; col2: string; col3: string }[];
  verdict: string;
}

export function computeSqlQueryPlayground(
  scenarioId: SqlPlaygroundScenarioId,
  mode: 'pitfall' | 'senior'
): SqlPlaygroundResult {
  switch (scenarioId) {
    case 'left-join-on-vs-where': {
      if (mode === 'pitfall') {
        return {
          scenarioId,
          mode,
          sqlSnippet: `SELECT c.name, COUNT(o.id) AS paid_orders
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
WHERE o.status = 'PAID' -- BẪY: Biến LEFT JOIN thành INNER JOIN!
GROUP BY c.id, c.name;`,
          returnedRowCount: 2,
          executionNote:
            'Khách hàng chưa có đơn hàng sẽ có o.status = NULL. Điều kiện WHERE o.status = \'PAID\' loại bỏ luôn các dòng NULL này!',
          sampleRows: [
            { col1: 'Nguyễn Minh An', col2: '3 đơn PAID', col3: 'Hiển thị' },
            { col1: 'Trần Thu Hà', col2: '1 đơn PAID', col3: 'Hiển thị' },
          ],
          verdict:
            'Mất dữ liệu báo cáo: Khách hàng mới "Lê Hoàng Nam" (0 đơn hàng) bị biến mất hoàn toàn khỏi danh sách.',
        };
      }
      return {
        scenarioId,
        mode,
        sqlSnippet: `SELECT c.name, COUNT(o.id) AS paid_orders
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id
 AND o.status = 'PAID' -- CHUẨN: Lọc ngay trong mệnh đề ON
GROUP BY c.id, c.name;`,
        returnedRowCount: 3,
        executionNote:
          'Đặt điều kiện lọc bảng bên phải trong ON giúp giữ nguyên mọi khách hàng bên bảng trái và đếm chính xác COUNT(o.id) = 0 cho dòng NULL.',
        sampleRows: [
          { col1: 'Nguyễn Minh An', col2: '3 đơn PAID', col3: 'Đầy đủ' },
          { col1: 'Trần Thu Hà', col2: '1 đơn PAID', col3: 'Đầy đủ' },
          { col1: 'Lê Hoàng Nam', col2: '0 đơn PAID', col3: 'Giữ nguyên (0)' },
        ],
        verdict:
          'Chính xác 100%: Giữ đủ 3/3 khách hàng và phân biệt rõ COUNT(o.id) = 0 với COUNT(*).',
      };
    }

    case 'not-in-null-trap': {
      if (mode === 'pitfall') {
        return {
          scenarioId,
          mode,
          sqlSnippet: `-- Giả sử bảng blacklisted_ips có 1 dòng chứa user_id = NULL
SELECT id, email FROM users
WHERE id NOT IN (
  SELECT user_id FROM blacklisted_ips
);`,
          returnedRowCount: 0,
          executionNote:
            'Trong logic 3 giá trị (Three-Valued Logic) của SQL: id NOT IN (10, NULL) tương đương (id <> 10 AND id <> NULL), luôn trả về UNKNOWN!',
          sampleRows: [
            {
              col1: '(0 rows returned)',
              col2: 'id <> NULL là UNKNOWN',
              col3: 'Rỗng toàn bộ!',
            },
          ],
          verdict:
            'Thảm họa ngầm trên Production: Chỉ một dòng NULL lọt vào bảng con làm truy vấn NOT IN trả về 0 kết quả.',
        };
      }
      return {
        scenarioId,
        mode,
        sqlSnippet: `SELECT u.id, u.email FROM users u
WHERE NOT EXISTS (
  SELECT 1 FROM blacklisted_ips b
  WHERE b.user_id = u.id
);`,
        returnedRowCount: 3,
        executionNote:
          'NOT EXISTS kiểm tra sự tồn tại của dòng khớp theo từng khóa u.id, hoàn toàn miễn nhiễm với các dòng NULL trong bảng con và tận dụng Index tối ưu.',
        sampleRows: [
          { col1: 'user_01 (an@devpath.vn)', col2: 'Hợp lệ', col3: 'An toàn trước NULL' },
          { col1: 'user_02 (ha@devpath.vn)', col2: 'Hợp lệ', col3: 'An toàn trước NULL' },
          { col1: 'user_03 (nam@devpath.vn)', col2: 'Hợp lệ', col3: 'An toàn trước NULL' },
        ],
        verdict:
          'Chuẩn Senior (Module 8 @ 2:08:14): Luôn ưu tiên NOT EXISTS (hoặc Anti-Join LEFT JOIN ... IS NULL) thay cho NOT IN.',
      };
    }

    case 'window-top-n-ranking': {
      if (mode === 'pitfall') {
        return {
          scenarioId,
          mode,
          sqlSnippet: `-- Dùng ROW_NUMBER() khi có 2 cuốn sách đồng doanh thu cao nhất ($500)
SELECT category, title, revenue,
  ROW_NUMBER() OVER (PARTITION BY category ORDER BY revenue DESC) AS rn
FROM books;`,
          returnedRowCount: 3,
          executionNote:
            'ROW_NUMBER() luôn đánh số 1, 2, 3 khác nhau kể cả khi giá trị bằng nhau — nếu lọc rn = 1 sẽ làm mất ngẫu nhiên 1 cuốn sách đồng hạng nhất.',
          sampleRows: [
            { col1: 'Clean Architecture ($500)', col2: 'ROW_NUMBER = 1', col3: 'Được chọn' },
            { col1: 'Designing Data-Intensive Apps ($500)', col2: 'ROW_NUMBER = 2', col3: 'Bị bỏ sót dù đồng $500!' },
            { col1: 'PostgreSQL Internals ($320)', col2: 'ROW_NUMBER = 3', col3: 'Hạng 3' },
          ],
          verdict:
            'Cần lưu ý: ROW_NUMBER() phù hợp khi cần khử trùng lặp (deduplicate) đúng 1 dòng, nhưng sẽ bỏ sót đồng hạng khi xếp hạng Top-N.',
        };
      }
      return {
        scenarioId,
        mode,
        sqlSnippet: `-- Dùng DENSE_RANK() để giữ trọn các cuốn sách đồng hạng và không bị nhảy bậc
WITH ranked_books AS (
  SELECT category, title, revenue,
    DENSE_RANK() OVER (PARTITION BY category ORDER BY revenue DESC) AS rnk
  FROM books
)
SELECT * FROM ranked_books WHERE rnk <= 2;`,
        returnedRowCount: 3,
        executionNote:
          'DENSE_RANK() gán cùng hạng 1 cho 2 cuốn đồng $500 và cuốn tiếp theo nhận hạng 2 (không nhảy cóc sang 3 như RANK).',
        sampleRows: [
          { col1: 'Clean Architecture ($500)', col2: 'DENSE_RANK = 1', col3: 'Đồng hạng 1' },
          { col1: 'Designing Data-Intensive Apps ($500)', col2: 'DENSE_RANK = 1', col3: 'Đồng hạng 1' },
          { col1: 'PostgreSQL Internals ($320)', col2: 'DENSE_RANK = 2', col3: 'Hạng 2 (không nhảy bậc)' },
        ],
        verdict:
          'Chuẩn bài toán Top-N mỗi nhóm (Module 9 @ 2:21:01): Kết hợp CTE + DENSE_RANK() OVER (PARTITION BY ...).',
      };
    }

    case 'float-vs-numeric-money': {
      if (mode === 'pitfall') {
        return {
          scenarioId,
          mode,
          sqlSnippet: `-- BẪY MODULE 2 (28:44): Lưu tiền tệ bằng kiểu số thực dấu phẩy động FLOAT/REAL
CREATE TABLE book_orders (
  id BIGINT PRIMARY KEY,
  price DOUBLE PRECISION
);
SELECT 0.1::FLOAT + 0.2::FLOAT AS total;`,
          returnedRowCount: 1,
          executionNote:
            'Số dấu phẩy động nhị phân IEEE 754 không thể biểu diễn chính xác 0.1 và 0.2 trong hệ cơ số 2, gây sai số tích lũy khi cộng hàng triệu giao dịch.',
          sampleRows: [
            {
              col1: '0.1 + 0.2 (FLOAT)',
              col2: '0.30000000000000004',
              col3: 'Lệch đối soát kế toán!',
            },
          ],
          verdict:
            'Vi phạm nguyên tắc "A table is a promise": Không bao giờ dùng FLOAT/REAL/DOUBLE cho tiền tệ hoặc số dư tài chính.',
        };
      }
      return {
        scenarioId,
        mode,
        sqlSnippet: `-- CHUẨN PRODUCTION: Dùng NUMERIC(12, 2) hoặc lưu số nguyên đơn vị nhỏ nhất (cents/VND)
CREATE TABLE book_orders (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  price NUMERIC(12, 2) NOT NULL CHECK (price >= 0)
);
SELECT 0.10::NUMERIC(12,2) + 0.20::NUMERIC(12,2) AS total;`,
        returnedRowCount: 1,
        executionNote:
          'NUMERIC(precision, scale) lưu trữ chính xác từng chữ số thập phân (exact decimal arithmetic) kết hợp CHECK constraint bảo vệ toàn vẹn dữ liệu ngay tại tầng bảng.',
        sampleRows: [
          {
            col1: '0.10 + 0.20 (NUMERIC)',
            col2: '0.30',
            col3: 'Chính xác tuyệt đối 100%',
          },
        ],
        verdict:
          'Chuẩn tài chính doanh nghiệp: NUMERIC(p, s) hoặc BIGINT (đơn vị xu/đồng) + ràng buộc NOT NULL & CHECK.',
      };
    }
  }
}

export interface SystemDesignResilienceInput {
  downstreamFailureRatePct: number;
  hasTimeout: boolean;
  hasExponentialBackoffJitter: boolean;
  hasCircuitBreaker: boolean;
  hasBulkheadIsolation: boolean;
}

export interface SystemDesignResilienceResult {
  circuitState: 'CLOSED' | 'OPEN' | 'HALF_OPEN';
  p99ResponseMs: number;
  activeThreadsUsedPct: number;
  retryAmplificationLabel: string;
  unrelatedCatalogHealthy: boolean;
  statusLevel: 'healthy' | 'degraded' | 'cascading-outage';
  diagnosis: string;
}

export function computeSystemDesignResilience(
  input: SystemDesignResilienceInput
): SystemDesignResilienceResult {
  const failureRate = Math.min(100, Math.max(0, Math.round(input.downstreamFailureRatePct)));

  const circuitState: 'CLOSED' | 'OPEN' | 'HALF_OPEN' =
    !input.hasCircuitBreaker
      ? 'CLOSED'
      : failureRate >= 50
      ? 'OPEN'
      : failureRate >= 20
      ? 'HALF_OPEN'
      : 'CLOSED';

  let p99ResponseMs = 120;
  if (failureRate === 0) {
    p99ResponseMs = 110;
  } else if (circuitState === 'OPEN') {
    p99ResponseMs = 15;
  } else if (!input.hasTimeout) {
    p99ResponseMs = 30000;
  } else if (!input.hasExponentialBackoffJitter) {
    p99ResponseMs = 2400;
  } else {
    p99ResponseMs = 850;
  }

  const retryAmplificationLabel =
    failureRate === 0
      ? '1.0x (Bình thường)'
      : circuitState === 'OPEN'
      ? '0.05x (Ngắt mạch Fast-Fail)'
      : input.hasExponentialBackoffJitter
      ? '1.2x (Backoff + Random Jitter)'
      : '4.0x (Bão Retry đồng loạt!)';

  let activeThreadsUsedPct = 18;
  if (failureRate > 0) {
    if (circuitState === 'OPEN' && input.hasBulkheadIsolation) {
      activeThreadsUsedPct = 22;
    } else if (circuitState === 'OPEN') {
      activeThreadsUsedPct = 35;
    } else if (input.hasBulkheadIsolation && input.hasTimeout) {
      activeThreadsUsedPct = 38;
    } else if (input.hasBulkheadIsolation && !input.hasTimeout) {
      activeThreadsUsedPct = 50;
    } else if (!input.hasTimeout) {
      activeThreadsUsedPct = 100;
    } else {
      activeThreadsUsedPct = Math.min(95, 40 + Math.round(failureRate * 0.5));
    }
  }

  const unrelatedCatalogHealthy =
    failureRate === 0 ||
    input.hasBulkheadIsolation ||
    circuitState === 'OPEN' ||
    activeThreadsUsedPct < 85;

  if (failureRate === 0) {
    return {
      circuitState,
      p99ResponseMs,
      activeThreadsUsedPct,
      retryAmplificationLabel,
      unrelatedCatalogHealthy: true,
      statusLevel: 'healthy',
      diagnosis:
        'Dịch vụ đích (Payment Service) đang phản hồi khỏe mạnh (0% lỗi). Mạch đóng (CLOSED), mọi luồng thực thi bình thường.',
    };
  }

  if (!unrelatedCatalogHealthy) {
    return {
      circuitState,
      p99ResponseMs,
      activeThreadsUsedPct,
      retryAmplificationLabel,
      unrelatedCatalogHealthy,
      statusLevel: 'cascading-outage',
      diagnosis:
        'Sập dây chuyền (Cascading Failure)! Do thiếu Timeout, Circuit Breaker và Bulkhead, các luồng bị treo 30s chờ Payment Service làm cạn 100% Thread Pool — kéo sập luôn cả API Xem sản phẩm & Tìm kiếm!',
    };
  }

  if (
    circuitState === 'OPEN' &&
    input.hasBulkheadIsolation &&
    input.hasExponentialBackoffJitter &&
    input.hasTimeout
  ) {
    return {
      circuitState,
      p99ResponseMs,
      activeThreadsUsedPct,
      retryAmplificationLabel,
      unrelatedCatalogHealthy: true,
      statusLevel: 'healthy',
      diagnosis:
        'Chuẩn Senior Resilience (Module 4): Circuit Breaker tự động chuyển sang OPEN khi lỗi vượt ngưỡng, trả ngay Fallback (Graceful Degradation) trong 15ms; Bulkhead cô lập khoang luồng giúp trang Sản phẩm hoạt động mượt 100%.',
    };
  }

  return {
    circuitState,
    p99ResponseMs,
    activeThreadsUsedPct,
    retryAmplificationLabel,
    unrelatedCatalogHealthy,
    statusLevel: 'degraded',
    diagnosis:
      'Hệ thống đang chịu lỗi cục bộ nhưng chưa tối ưu hoàn toàn: hãy bật đủ 4 lớp phòng vệ (Timeout + Exponential Backoff & Jitter + Circuit Breaker + Bulkhead) để cắt bão Retry và phản hồi Fallback tức thì.',
  };
}


