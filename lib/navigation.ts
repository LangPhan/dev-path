import type { LearningTrack, Lesson, TrackId } from './types';

export interface LessonNavMeta {
  id: string;
  trackId: TrackId;
  sidebarTitle: string;
  title: string;
  level: Lesson['level'];
  durationMinutes: number;
}

export interface TrackNavMeta {
  id: TrackId;
  name: string;
  shortName: string;
  tagline: string;
  phase: number;
  estimatedWeeks: number;
  accentHex: string;
  modules: {
    id: string;
    title: string;
    lessons: LessonNavMeta[];
  }[];
}

export function getLessonHref(trackId: TrackId, lessonId: string): string {
  return `/courses/${trackId}/lessons/${lessonId}`;
}

export function getFirstLessonHrefForTrack(
  tracks: TrackNavMeta[],
  trackId: TrackId
): string {
  const track = tracks.find((t) => t.id === trackId) ?? tracks[0];
  const firstLesson = track?.modules[0]?.lessons[0];
  return firstLesson
    ? getLessonHref(track.id, firstLesson.id)
    : '/courses/react-nextjs/lessons/react-about-and-nextjs';
}

export function buildTrackNavCatalog(
  tracks: LearningTrack[],
  allLessons: Lesson[]
): {
  trackCatalog: TrackNavMeta[];
  lessonCatalog: LessonNavMeta[];
} {
  const lessonMap = new Map<string, LessonNavMeta>();
  const lessonCatalog: LessonNavMeta[] = allLessons.map((l) => {
    const meta: LessonNavMeta = {
      id: l.id,
      trackId: l.trackId,
      sidebarTitle: l.sidebarTitle,
      title: l.title,
      level: l.level,
      durationMinutes: l.durationMinutes,
    };
    lessonMap.set(l.id, meta);
    return meta;
  });

  const trackCatalog: TrackNavMeta[] = tracks.map((t) => ({
    id: t.id,
    name: t.name,
    shortName: t.shortName,
    tagline: t.tagline,
    phase: t.phase,
    estimatedWeeks: t.estimatedWeeks,
    accentHex: t.accentHex,
    modules: t.modules.map((m) => ({
      id: m.id,
      title: m.title,
      lessons: m.lessonIds
        .map((id) => lessonMap.get(id))
        .filter((item): item is LessonNavMeta => Boolean(item)),
    })),
  }));

  return { trackCatalog, lessonCatalog };
}

export interface CapstoneStageNavMeta {
  id: string;
  dodChecklist: { id: string }[];
  adrOptions: { id: 'A' | 'B' | 'C'; isRecommended: boolean }[];
}

export function buildCapstoneNavMeta(
  stages: {
    id: string;
    dodChecklist: { id: string }[];
    adrOptions: { id: 'A' | 'B' | 'C'; isRecommended: boolean }[];
  }[]
): CapstoneStageNavMeta[] {
  return stages.map((s) => ({
    id: s.id,
    dodChecklist: s.dodChecklist.map((d) => ({ id: d.id })),
    adrOptions: s.adrOptions.map((o) => ({
      id: o.id,
      isRecommended: o.isRecommended,
    })),
  }));
}

export interface CurriculumOverviewStats {
  totalTracks: number;
  totalLessons: number;
  totalMinutes: number;
  totalWeeks: number;
  totalCapstoneStages: number;
}

export function computeCurriculumOverviewStats(
  tracks: TrackNavMeta[],
  lessons: LessonNavMeta[],
  capstoneStageCount: number
): CurriculumOverviewStats {
  return {
    totalTracks: tracks.length,
    totalLessons: lessons.length,
    totalMinutes: lessons.reduce((acc, l) => acc + l.durationMinutes, 0),
    totalWeeks: tracks.reduce((acc, t) => acc + t.estimatedWeeks, 0),
    totalCapstoneStages: capstoneStageCount,
  };
}


