import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCapstoneProgress,
  calculateOverallProgress,
  calculateTrackProgress,
  computeNextjsRscMetrics,
  computeStudyStreak,
  computeSystemDesignMetrics,
  createInitialProgressState,
  filterLessonsByQuery,
  gradeQuizAnswers,
  parseImportedProgress,
  recordStudyDate,
  validateMilestoneInput,
} from './progress';
import { CAPSTONE_STAGES } from './capstone-project';
import type { LearningTrack, Lesson, QuizQuestion } from './types';

const sampleTrack: LearningTrack = {
  id: 'react-nextjs',
  name: 'React & Next.js',
  shortName: 'React/Next',
  tagline: 'Frontend hiện đại',
  phase: 1,
  estimatedWeeks: 6,
  accentHex: '#8B5CF6',
  modules: [{ id: 'm1', title: 'Cốt lõi', lessonIds: ['l1', 'l2'] }],
};

const sampleLessons: Lesson[] = [
  {
    id: 'l1',
    trackId: 'react-nextjs',
    moduleId: 'm1',
    title: '3 giây trước khi React chạy',
    sidebarTitle: 'Trước khi React chạy',
    subtitle: 'DNS, URL và Critical Rendering Path',
    durationMinutes: 20,
    level: 'Trung cấp',
    keyTakeaway: 'Bundle size quyết định TTI',
    sections: [{ id: 's1', title: 'URL Anatomy' }],
    finalQuiz: { title: 'Quiz', intro: '', questions: [] },
    flashcards: [],
    nextSteps: [],
  },
  {
    id: 'l2',
    trackId: 'react-nextjs',
    moduleId: 'm1',
    title: 'Reconciliation và Fiber',
    sidebarTitle: 'Fiber & Re-render',
    subtitle: 'Cơ chế diffing và scheduling',
    durationMinutes: 25,
    level: 'Nâng cao',
    keyTakeaway: 'Fiber chia nhỏ công việc render',
    sections: [{ id: 's2', title: 'Work Loop' }],
    finalQuiz: { title: 'Quiz', intro: '', questions: [] },
    flashcards: [],
    nextSteps: [],
  },
];

test('computeStudyStreak handles consecutive days and gaps correctly', () => {
  assert.equal(computeStudyStreak([], '2026-11-30'), 0);
  assert.equal(
    computeStudyStreak(['2026-11-28', '2026-11-29', '2026-11-30'], '2026-11-30'),
    3
  );
  assert.equal(
    computeStudyStreak(['2026-11-26', '2026-11-28', '2026-11-29'], '2026-11-30'),
    2
  );
  assert.equal(computeStudyStreak(['2026-11-25'], '2026-11-30'), 0);
});

test('recordStudyDate deduplicates and sorts dates', () => {
  const d1 = recordStudyDate(['2026-11-29'], '2026-11-30');
  assert.deepEqual(d1, ['2026-11-29', '2026-11-30']);
  const d2 = recordStudyDate(d1, '2026-11-30');
  assert.deepEqual(d2, ['2026-11-29', '2026-11-30']);
});

test('calculateTrackProgress and calculateOverallProgress compute accurate percentages', () => {
  const state = createInitialProgressState();
  state.lessons['l1'] = {
    completed: true,
    confidence: 'mastered',
    quizScores: { q1: { correct: 3, total: 4 } },
  };
  state.customMilestones.push({
    id: 'cm1',
    trackId: 'react-nextjs',
    title: 'Làm project Next.js SSR',
    targetWeek: 'Tuần 3',
    completed: true,
    createdAt: '2026-11-30',
  });

  const trackSummary = calculateTrackProgress(sampleTrack, sampleLessons, state);
  assert.equal(trackSummary.completedLessons, 1);
  assert.equal(trackSummary.totalLessons, 2);
  assert.equal(trackSummary.completedMilestones, 1);
  assert.equal(trackSummary.percent, 67);
  assert.equal(trackSummary.completedMinutes, 20);
  assert.equal(trackSummary.totalMinutes, 45);

  const overall = calculateOverallProgress([sampleTrack], sampleLessons, state);
  assert.equal(overall.masteredCount, 1);
  assert.equal(overall.totalQuizCorrect, 3);
  assert.equal(overall.totalQuizAnswered, 4);
});

test('filterLessonsByQuery matches accented and unaccented Vietnamese text', () => {
  assert.equal(filterLessonsByQuery(sampleLessons, '').length, 2);
  assert.equal(filterLessonsByQuery(sampleLessons, 'truoc khi react').length, 1);
  assert.equal(filterLessonsByQuery(sampleLessons, 'fiber').length, 1);
  assert.equal(filterLessonsByQuery(sampleLessons, 'kubernetes').length, 0);
});

test('gradeQuizAnswers computes exact score and percentage', () => {
  const qs: QuizQuestion[] = [
    {
      id: 'q1',
      question: 'Q1',
      options: [
        { key: 'A', text: 'A' },
        { key: 'B', text: 'B' },
      ],
      correctKey: 'A',
      explanation: 'Because A',
    },
    {
      id: 'q2',
      question: 'Q2',
      options: [
        { key: 'A', text: 'A' },
        { key: 'B', text: 'B' },
      ],
      correctKey: 'B',
      explanation: 'Because B',
    },
  ];
  assert.deepEqual(gradeQuizAnswers(qs, { q1: 'A', q2: 'A' }), {
    correct: 1,
    total: 2,
    percentage: 50,
  });
});

test('validateMilestoneInput rejects empty or short titles and missing week', () => {
  assert.equal(
    validateMilestoneInput({ title: 'ab', targetWeek: 'Tuần 2' }).valid,
    false
  );
  assert.equal(
    validateMilestoneInput({ title: 'Học Spring Security', targetWeek: '' }).valid,
    false
  );
  assert.equal(
    validateMilestoneInput({ title: 'Học Spring Security', targetWeek: 'Tuần 5' })
      .valid,
    true
  );
});

test('parseImportedProgress validates backup JSON safely', () => {
  assert.equal(parseImportedProgress('not json').ok, false);
  assert.equal(parseImportedProgress('{"version": 2}').ok, false);
  const valid = parseImportedProgress(
    JSON.stringify(createInitialProgressState())
  );
  assert.equal(valid.ok, true);
});

test('computeSystemDesignMetrics reflects cache hit rate reduction on DB QPS', () => {
  const noCache = computeSystemDesignMetrics({
    dailyActiveUsers: 1_000_000,
    requestsPerUserPerDay: 100,
    readRatioPercent: 90,
    cacheHitRatePercent: 0,
    avgPayloadKb: 10,
  });
  const withCache = computeSystemDesignMetrics({
    dailyActiveUsers: 1_000_000,
    requestsPerUserPerDay: 100,
    readRatioPercent: 90,
    cacheHitRatePercent: 90,
    avgPayloadKb: 10,
  });
  assert.ok(withCache.dbReadQps < noCache.dbReadQps);
  assert.equal(noCache.needsShardingOrReadReplicas, false);
});

test('computeNextjsRscMetrics reflects bundle, TTFB, and LCP improvements', () => {
  const unoptimized = computeNextjsRscMetrics({
    clientLeafOnly: false,
    parallelFetch: false,
    streamingSuspense: false,
  });
  const optimized = computeNextjsRscMetrics({
    clientLeafOnly: true,
    parallelFetch: true,
    streamingSuspense: true,
  });

  assert.equal(unoptimized.clientBundleKb, 348);
  assert.equal(unoptimized.rating, 'Chậm (Poor)');
  assert.equal(optimized.clientBundleKb, 92);
  assert.ok(optimized.ttfbMs < unoptimized.ttfbMs);
  assert.ok(optimized.lcpMs < unoptimized.lcpMs);
  assert.equal(optimized.rating, 'Tối ưu (Good)');
});

test('calculateCapstoneProgress tracks ADR decisions, PR reviews, and DoD items', () => {
  const state = createInitialProgressState();
  const initial = calculateCapstoneProgress(CAPSTONE_STAGES, state);
  assert.equal(initial.readinessPercent, 0);
  assert.equal(initial.completedStageIds.length, 0);

  state.capstoneCompletedDodIds = ['dod-s1-1', 'dod-s1-2', 'dod-s1-3'];
  state.capstoneAdrSelections = { 'stage-1-requirements': 'C' };
  state.capstoneReviewPassedStages = ['stage-1-requirements'];

  const afterStage1 = calculateCapstoneProgress(CAPSTONE_STAGES, state);
  assert.equal(afterStage1.completedDodCount, 3);
  assert.equal(afterStage1.correctAdrCount, 1);
  assert.equal(afterStage1.passedReviewCount, 1);
  assert.deepEqual(afterStage1.completedStageIds, ['stage-1-requirements']);
  assert.ok(afterStage1.readinessPercent > 0);
});

test('buildTrackNavCatalog and getLessonHref generate standard Next.js App Router paths', async () => {
  const {
    buildCapstoneNavMeta,
    buildTrackNavCatalog,
    getFirstLessonHrefForTrack,
    getLessonHref,
  } = await import('./navigation');

  assert.equal(
    getLessonHref('react-nextjs', 'js-before-react'),
    '/courses/react-nextjs/lessons/js-before-react'
  );

  const { trackCatalog, lessonCatalog } = buildTrackNavCatalog(
    [sampleTrack],
    sampleLessons
  );
  assert.equal(trackCatalog.length, 1);
  assert.equal(lessonCatalog.length, 2);
  assert.equal(
    getFirstLessonHrefForTrack(trackCatalog, 'react-nextjs'),
    '/courses/react-nextjs/lessons/l1'
  );

  const capstoneMeta = buildCapstoneNavMeta(CAPSTONE_STAGES);
  assert.equal(capstoneMeta.length, CAPSTONE_STAGES.length);

  const { computeCurriculumOverviewStats } = await import('./navigation');
  const overview = computeCurriculumOverviewStats(
    trackCatalog,
    lessonCatalog,
    CAPSTONE_STAGES.length
  );
  assert.deepEqual(overview, {
    totalTracks: 1,
    totalLessons: 2,
    totalMinutes: 45,
    totalWeeks: 6,
    totalCapstoneStages: CAPSTONE_STAGES.length,
  });
});

test('computeAwsNetworkingPacketTrace calculates AWS 5 reserved IPs and detects stateless NACL ephemeral drop', async () => {
  const { computeAwsNetworkingPacketTrace } = await import('./progress');

  const healthy24 = computeAwsNetworkingPacketTrace({
    subnetPrefix: 24,
    routeTableHasIgwOrNat: true,
    naclAllowsInbound443: true,
    naclAllowsOutboundEphemeral: true,
    sgAllowsInbound443: true,
  });
  assert.equal(healthy24.totalIps, 256);
  assert.equal(healthy24.awsReservedIps, 5);
  assert.equal(healthy24.usableHostIps, 251);
  assert.equal(healthy24.roundTripSuccess, true);
  assert.equal(healthy24.blockedAt, 'NONE');
  assert.equal(healthy24.flowLogAction, 'ACCEPT');

  const ephemeralBlocked28 = computeAwsNetworkingPacketTrace({
    subnetPrefix: 28,
    routeTableHasIgwOrNat: true,
    naclAllowsInbound443: true,
    naclAllowsOutboundEphemeral: false,
    sgAllowsInbound443: true,
  });
  assert.equal(ephemeralBlocked28.totalIps, 16);
  assert.equal(ephemeralBlocked28.usableHostIps, 11);
  assert.equal(ephemeralBlocked28.roundTripSuccess, false);
  assert.equal(ephemeralBlocked28.blockedAt, 'NACL_OUTBOUND_EPHEMERAL');
  assert.equal(ephemeralBlocked28.flowLogAction, 'REJECT');
});

test('computeSqlQueryPlayground models LEFT JOIN ON vs WHERE and NOT IN NULL trap accurately', async () => {
  const { computeSqlQueryPlayground } = await import('./progress');

  const joinPitfall = computeSqlQueryPlayground('left-join-on-vs-where', 'pitfall');
  const joinSenior = computeSqlQueryPlayground('left-join-on-vs-where', 'senior');
  assert.equal(joinPitfall.returnedRowCount, 2);
  assert.equal(joinSenior.returnedRowCount, 3);

  const nullTrap = computeSqlQueryPlayground('not-in-null-trap', 'pitfall');
  const notExistsFix = computeSqlQueryPlayground('not-in-null-trap', 'senior');
  assert.equal(nullTrap.returnedRowCount, 0);
  assert.equal(notExistsFix.returnedRowCount, 3);
});

test('computeSystemDesignResilience models cascading thread exhaustion vs circuit breaker and bulkhead isolation', async () => {
  const { computeSystemDesignResilience } = await import('./progress');

  const cascading = computeSystemDesignResilience({
    downstreamFailureRatePct: 80,
    hasTimeout: false,
    hasExponentialBackoffJitter: false,
    hasCircuitBreaker: false,
    hasBulkheadIsolation: false,
  });
  assert.equal(cascading.circuitState, 'CLOSED');
  assert.equal(cascading.activeThreadsUsedPct, 100);
  assert.equal(cascading.unrelatedCatalogHealthy, false);
  assert.equal(cascading.statusLevel, 'cascading-outage');

  const resilient = computeSystemDesignResilience({
    downstreamFailureRatePct: 80,
    hasTimeout: true,
    hasExponentialBackoffJitter: true,
    hasCircuitBreaker: true,
    hasBulkheadIsolation: true,
  });
  assert.equal(resilient.circuitState, 'OPEN');
  assert.equal(resilient.p99ResponseMs, 15);
  assert.equal(resilient.unrelatedCatalogHealthy, true);
  assert.equal(resilient.statusLevel, 'healthy');
});
