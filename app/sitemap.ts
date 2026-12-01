import type { MetadataRoute } from 'next';
import { ALL_LESSONS } from '@/lib/curriculum';
import { getLessonHref } from '@/lib/navigation';

const SITE_URL = process.env.APP_URL || 'https://devpath.studio';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/roadmap`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/capstone`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
  ];

  const lessonRoutes: MetadataRoute.Sitemap = ALL_LESSONS.map((lesson, idx) => ({
    url: `${SITE_URL}${getLessonHref(lesson.trackId, lesson.id)}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: idx === 0 ? 1.0 : 0.85,
  }));

  return [...staticRoutes, ...lessonRoutes];
}
