import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ALL_LESSONS,
  LEARNING_TRACKS,
  findLessonByTrackAndId,
} from '@/lib/curriculum';
import { type LessonNavMeta, getLessonHref } from '@/lib/navigation';
import { findNextLesson } from '@/lib/progress';
import { LessonWorkspace } from '@/components/lesson/LessonWorkspace';

const SITE_URL = process.env.APP_URL || 'https://devpath.studio';

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_LESSONS.map((lesson) => ({
    trackId: lesson.trackId,
    lessonId: lesson.id,
  }));
}

interface LessonPageProps {
  params: Promise<{
    trackId: string;
    lessonId: string;
  }>;
}

export async function generateMetadata({
  params,
}: LessonPageProps): Promise<Metadata> {
  const { trackId, lessonId } = await params;
  const match = findLessonByTrackAndId(trackId, lessonId);

  if (!match) {
    return {
      title: 'Không tìm thấy bài học',
    };
  }

  const { track, lesson } = match;
  const canonicalPath = getLessonHref(track.id, lesson.id);

  return {
    title: `${lesson.title} — ${track.name}`,
    description: lesson.subtitle,
    keywords: [
      track.name,
      lesson.sidebarTitle,
      lesson.title,
      lesson.level,
      'DevPath Fullstack Studio',
      'tự học lập trình thực chiến',
    ],
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${lesson.title} | ${track.name}`,
      description: lesson.subtitle,
      url: `${SITE_URL}${canonicalPath}`,
      siteName: 'DevPath Fullstack Studio',
      locale: 'vi_VN',
      type: 'article',
      section: track.name,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${lesson.title} | ${track.name}`,
      description: lesson.subtitle,
    },
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { trackId, lessonId } = await params;
  const match = findLessonByTrackAndId(trackId, lessonId);

  if (!match) {
    notFound();
  }

  const { track, lesson } = match;
  const nextFullLesson = findNextLesson(LEARNING_TRACKS, ALL_LESSONS, lesson.id);
  const nextLessonMeta: LessonNavMeta | null = nextFullLesson
    ? {
        id: nextFullLesson.id,
        trackId: nextFullLesson.trackId,
        sidebarTitle: nextFullLesson.sidebarTitle,
        title: nextFullLesson.title,
        level: nextFullLesson.level,
        durationMinutes: nextFullLesson.durationMinutes,
      }
    : null;

  const canonicalUrl = `${SITE_URL}${getLessonHref(track.id, lesson.id)}`;

  const lessonJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['TechArticle', 'LearningResource'],
        '@id': `${canonicalUrl}#lesson`,
        headline: lesson.title,
        name: lesson.title,
        description: lesson.subtitle,
        inLanguage: 'vi-VN',
        educationalLevel: lesson.level,
        timeRequired: `PT${lesson.durationMinutes}M`,
        learningResourceType: 'Interactive Lesson',
        isPartOf: {
          '@type': 'Course',
          name: track.name,
          description: track.tagline,
          provider: {
            '@type': 'EducationalOrganization',
            name: 'DevPath Fullstack Studio',
            url: SITE_URL,
          },
        },
        about: lesson.sections.map((s) => ({
          '@type': 'Thing',
          name: s.title,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Lộ trình Fullstack',
            item: `${SITE_URL}/roadmap`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: track.name,
            item: `${SITE_URL}/courses/${track.id}`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: lesson.sidebarTitle,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lessonJsonLd) }}
      />
      <LessonWorkspace
        track={track}
        lesson={lesson}
        nextLesson={nextLessonMeta}
      />
    </>
  );
}
