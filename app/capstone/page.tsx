import type { Metadata } from 'next';
import {
  CAPSTONE_PROJECT_META,
  CAPSTONE_STAGES,
} from '@/lib/capstone-project';
import { CapstoneProjectStudio } from '@/components/capstone/CapstoneProjectStudio';

const SITE_URL = process.env.APP_URL || 'https://devpath.studio';

export const metadata: Metadata = {
  title: `${CAPSTONE_PROJECT_META.name} — Dự án Thực chiến Fullstack A→Z`,
  description: CAPSTONE_PROJECT_META.subtitle,
  alternates: {
    canonical: '/capstone',
  },
  openGraph: {
    title: `${CAPSTONE_PROJECT_META.name} | Dự án Thực chiến A→Z`,
    description: CAPSTONE_PROJECT_META.subtitle,
    url: `${SITE_URL}/capstone`,
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${CAPSTONE_PROJECT_META.name} | Dự án Thực chiến A→Z`,
    description: CAPSTONE_PROJECT_META.subtitle,
  },
};

export default function CapstonePage() {
  const capstoneJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: CAPSTONE_PROJECT_META.name,
    description: CAPSTONE_PROJECT_META.subtitle,
    url: `${SITE_URL}/capstone`,
    inLanguage: 'vi-VN',
    educationalLevel: 'Senior / Production Engineering',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'DevPath Fullstack Studio',
      url: SITE_URL,
    },
    hasPart: CAPSTONE_STAGES.map((stage) => ({
      '@type': 'LearningResource',
      name: stage.title,
      description: stage.scenarioContext,
      position: stage.stageNumber,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(capstoneJsonLd) }}
      />
      <CapstoneProjectStudio />
    </>
  );
}
