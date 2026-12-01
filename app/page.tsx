import type { Metadata } from 'next';
import { ALL_LESSONS, LEARNING_TRACKS } from '@/lib/curriculum';
import { CAPSTONE_STAGES } from '@/lib/capstone-project';
import {
  buildTrackNavCatalog,
  computeCurriculumOverviewStats,
  getLessonHref,
} from '@/lib/navigation';
import { HomeLanding } from '@/components/home/HomeLanding';

const SITE_URL = process.env.APP_URL || 'https://devpath.studio';

export const metadata: Metadata = {
  title:
    'DevPath Fullstack Studio — Tự học Lập trình Fullstack Thực chiến (Next.js, Spring Boot, SQL, AWS)',
  description:
    'Khám phá lộ trình 6 chặng, 21 bài học tương tác chuyên sâu từ React/Next.js 16 Foundations, Java Spring Boot 3, PostgreSQL, CI/CD, AWS tới System Design và dự án NexOrder A→Z.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title:
      'DevPath Fullstack Studio — Tự học Lập trình Fullstack Thực chiến A→Z',
    description:
      '6 chặng Fullstack, 21 bài học tương tác, Interactive Labs, Active Recall Flashcards và dự án NexOrder Enterprise chuẩn Senior.',
    url: SITE_URL,
    type: 'website',
  },
};

const { trackCatalog, lessonCatalog } = buildTrackNavCatalog(
  LEARNING_TRACKS,
  ALL_LESSONS
);
const overviewStats = computeCurriculumOverviewStats(
  trackCatalog,
  lessonCatalog,
  CAPSTONE_STAGES.length
);

export default function HomePage() {
  const catalogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Chương trình tự học Fullstack 6 Chặng — DevPath Fullstack Studio',
    numberOfItems: trackCatalog.length,
    itemListElement: trackCatalog.map((track, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      item: {
        '@type': 'Course',
        name: track.name,
        description: track.tagline,
        url: `${SITE_URL}${getLessonHref(
          track.id,
          track.modules[0]?.lessons[0]?.id ?? 'react-about-and-nextjs'
        )}`,
        provider: {
          '@type': 'EducationalOrganization',
          name: 'DevPath Fullstack Studio',
          url: SITE_URL,
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogJsonLd) }}
      />
      <HomeLanding
        tracks={trackCatalog}
        lessons={lessonCatalog}
        stats={overviewStats}
      />
    </>
  );
}
