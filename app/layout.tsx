import type { Metadata } from 'next';
import { JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { ALL_LESSONS, LEARNING_TRACKS } from '@/lib/curriculum';
import { CAPSTONE_STAGES } from '@/lib/capstone-project';
import {
  buildCapstoneNavMeta,
  buildTrackNavCatalog,
} from '@/lib/navigation';
import { StudyProgressProvider } from '@/components/providers/StudyProgressProvider';
import { StudioShell } from '@/components/layout/StudioShell';
import { Analytics } from '@vercel/analytics/next';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE_URL = process.env.APP_URL || 'https://devpath.studio';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'DevPath Fullstack Studio — Tự học Lập trình & Theo dõi Lộ trình Fullstack',
    template: '%s | DevPath Fullstack Studio',
  },
  description:
    'Nền tảng tự học lập trình tương tác và theo dõi lộ trình Fullstack cá nhân: React & Next.js Foundations, Java Spring Boot, SQL, CI/CD, AWS và System Design.',
  keywords: [
    'tự học lập trình fullstack',
    'lộ trình fullstack developer',
    'học React Next.js 16',
    'Java Spring Boot thực chiến',
    'SQL PostgreSQL tối ưu',
    'System Design tiếng Việt',
    'AWS CI/CD thực chiến',
  ],
  authors: [{ name: 'DevPath Fullstack Studio' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'DevPath Fullstack Studio — Tự học Lập trình & Theo dõi Lộ trình Fullstack',
    description:
      'Nền tảng tự học lập trình tương tác và theo dõi lộ trình Fullstack cá nhân: React & Next.js Foundations, Java Spring Boot, SQL, CI/CD, AWS và System Design.',
    url: SITE_URL,
    siteName: 'DevPath Fullstack Studio',
    locale: 'vi_VN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevPath Fullstack Studio — Tự học Lập trình & Theo dõi Lộ trình Fullstack',
    description:
      'Nền tảng tự học lập trình tương tác và theo dõi lộ trình Fullstack cá nhân: React & Next.js Foundations, Java Spring Boot, SQL, CI/CD, AWS và System Design.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

const { trackCatalog, lessonCatalog } = buildTrackNavCatalog(
  LEARNING_TRACKS,
  ALL_LESSONS
);
const capstoneMeta = buildCapstoneNavMeta(CAPSTONE_STAGES);

const globalJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'DevPath Fullstack Studio',
      description:
        'Nền tảng tự học lập trình tương tác và theo dõi lộ trình Fullstack cá nhân từ React/Next.js, Spring Boot tới AWS & System Design.',
      inLanguage: 'vi-VN',
    },
    {
      '@type': 'EducationalOrganization',
      '@id': `${SITE_URL}/#organization`,
      name: 'DevPath Fullstack Studio',
      url: SITE_URL,
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      data-scroll-behavior="smooth"
      className={`dark ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[#F8F9FC] dark:bg-[#070510] text-slate-900 dark:text-slate-100 selection:bg-violet-500/30 selection:text-violet-200"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalJsonLd) }}
        />
        <StudyProgressProvider>
          <StudioShell
            tracks={trackCatalog}
            allLessons={lessonCatalog}
            capstoneMeta={capstoneMeta}
          >
            {children}
          </StudioShell>
        </StudyProgressProvider>
        <Analytics />
      </body>
    </html>
  );
}
