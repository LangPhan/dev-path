import type { Metadata } from 'next';
import { ALL_LESSONS, LEARNING_TRACKS } from '@/lib/curriculum';
import { buildTrackNavCatalog, getLessonHref } from '@/lib/navigation';
import { RoadmapDashboard } from '@/components/roadmap/RoadmapDashboard';

const SITE_URL = process.env.APP_URL || 'https://devpath.studio';

export const metadata: Metadata = {
  title: 'Lộ trình Fullstack Engineer 6 Chặng — Theo dõi Tiến độ Tự học',
  description:
    'Theo dõi lộ trình tự học Fullstack Engineer qua 6 chặng: React & Next.js, Java Spring Boot, SQL & Database, CI/CD & Docker, AWS Cloud và System Design.',
  alternates: {
    canonical: '/roadmap',
  },
  openGraph: {
    title: 'Lộ trình Fullstack Engineer 6 Chặng | DevPath Fullstack Studio',
    description:
      'Theo dõi tiến độ tự học 21 bài học chuyên sâu từ Frontend React/Next.js tới Backend Spring Boot, SQL, AWS và System Design.',
    url: `${SITE_URL}/roadmap`,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lộ trình Fullstack Engineer 6 Chặng | DevPath Fullstack Studio',
    description:
      'Theo dõi tiến độ tự học 21 bài học chuyên sâu từ Frontend React/Next.js tới Backend Spring Boot, SQL, AWS và System Design.',
  },
};

const { trackCatalog, lessonCatalog } = buildTrackNavCatalog(
  LEARNING_TRACKS,
  ALL_LESSONS
);

export default function RoadmapPage() {
  const roadmapJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Lộ trình Fullstack Engineer 6 Chặng',
    description:
      '6 chặng kỹ năng cốt lõi để trở thành lập trình viên Fullstack thực chiến.',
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
        },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(roadmapJsonLd) }}
      />
      <RoadmapDashboard tracks={trackCatalog} lessons={lessonCatalog} />
    </>
  );
}
