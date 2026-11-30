import type { LearningTrack, Lesson, TrackId } from '../types';
import { reactFoundationsPart1 } from './react-nextjs';
import { reactFoundationsPart2 } from './react-nextjs-enterprise';
import { springBootLessons } from './spring-boot';
import { sqlLessons } from './sql';
import { cicdLessons } from './cicd';
import { awsLessons } from './aws';
import { systemDesignLessons } from './system-design';

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: 'react-nextjs',
    name: 'React & Next.js',
    shortName: 'React/Next',
    tagline:
      'Trọn bộ Next.js React Foundations (Ch. 1–11), Fiber & Kiến trúc Enterprise',
    phase: 1,
    estimatedWeeks: 6,
    accentHex: '#8B5CF6',
    modules: [
      {
        id: 'react-foundations-web',
        title: 'Nền tảng Web & JSX (Ch. 1–4)',
        lessonIds: [
          'react-about-and-nextjs',
          'js-before-react',
          'react-getting-started-jsx',
        ],
      },
      {
        id: 'react-foundations-core',
        title: 'Component, Props & State (Ch. 5–7)',
        lessonIds: [
          'react-components-composition',
          'react-props-data-flow',
          'react-state-interactivity',
        ],
      },
      {
        id: 'nextjs-app-router',
        title: 'Next.js App Router & RSC (Ch. 8–10)',
        lessonIds: ['nextjs-from-react-installing', 'nextjs-app-router-rsc'],
      },
      {
        id: 'react-enterprise',
        title: 'Fiber & Enterprise Production (Ch. 11+)',
        lessonIds: ['react-fiber-rerender', 'nextjs-enterprise-production'],
      },
    ],
  },
  {
    id: 'spring-boot',
    name: 'Java Spring Boot',
    shortName: 'Spring Boot',
    tagline: 'IoC Container, JPA/Hibernate, Transaction & Security 6',
    phase: 2,
    estimatedWeeks: 7,
    accentHex: '#10B981',
    modules: [
      {
        id: 'spring-core',
        title: 'Kiến trúc lõi & Request Lifecycle',
        lessonIds: ['spring-ioc-lifecycle'],
      },
      {
        id: 'spring-data',
        title: 'Spring Data JPA & Hiệu năng',
        lessonIds: ['spring-jpa-n-plus-one'],
      },
      {
        id: 'spring-security',
        title: 'Bảo mật REST & JWT',
        lessonIds: ['spring-security-jwt'],
      },
    ],
  },
  {
    id: 'sql',
    name: 'SQL & Cơ sở dữ liệu',
    shortName: 'SQL & DB',
    tagline: 'B+Tree Index, EXPLAIN ANALYZE, ACID & Locking',
    phase: 3,
    estimatedWeeks: 4,
    accentHex: '#0EA5E9',
    modules: [
      {
        id: 'sql-indexing',
        title: 'Indexing & Tối ưu truy vấn',
        lessonIds: ['sql-btree-explain'],
      },
      {
        id: 'sql-transactions',
        title: 'Transaction & Concurrency',
        lessonIds: ['sql-acid-locking'],
      },
    ],
  },
  {
    id: 'cicd',
    name: 'CI/CD Cơ bản',
    shortName: 'CI/CD',
    tagline: 'Docker Multi-Stage, Layer Cache & GitHub Actions',
    phase: 4,
    estimatedWeeks: 3,
    accentHex: '#F59E0B',
    modules: [
      {
        id: 'cicd-container',
        title: 'Đóng gói Container với Docker',
        lessonIds: ['cicd-docker-multistage'],
      },
      {
        id: 'cicd-pipeline',
        title: 'Tự động hoá GitHub Actions',
        lessonIds: ['cicd-github-actions'],
      },
    ],
  },
  {
    id: 'aws',
    name: 'AWS Cloud',
    shortName: 'AWS Cloud',
    tagline: 'VPC, ALB, ECS Fargate, S3, CloudFront, RDS & IAM',
    phase: 5,
    estimatedWeeks: 5,
    accentHex: '#EC4899',
    modules: [
      {
        id: 'aws-infra',
        title: 'Mạng VPC & Triển khai Compute',
        lessonIds: ['aws-vpc-alb-ecs'],
      },
      {
        id: 'aws-services',
        title: 'Lưu trữ, CDN & Bảo mật IAM',
        lessonIds: ['aws-s3-cloudfront-iam'],
      },
    ],
  },
  {
    id: 'system-design',
    name: 'System Design',
    shortName: 'Sys Design',
    tagline: 'Caching, Rate Limiting, Load Balancing & Event-Driven',
    phase: 6,
    estimatedWeeks: 5,
    accentHex: '#6366F1',
    modules: [
      {
        id: 'sd-scalability',
        title: 'Caching & Ước lượng năng lực',
        lessonIds: ['sd-caching-ratelimit'],
      },
      {
        id: 'sd-distributed',
        title: 'Mở rộng phân tán & Message Queue',
        lessonIds: ['sd-lb-sharding-queue'],
      },
    ],
  },
];

export const ALL_LESSONS: Lesson[] = [
  ...reactFoundationsPart1,
  ...reactFoundationsPart2,
  ...springBootLessons,
  ...sqlLessons,
  ...cicdLessons,
  ...awsLessons,
  ...systemDesignLessons,
];

export function getLessonById(lessonId: string): Lesson {
  return ALL_LESSONS.find((l) => l.id === lessonId) ?? ALL_LESSONS[0];
}

export function getTrackById(trackId: TrackId): LearningTrack {
  return (
    LEARNING_TRACKS.find((t) => t.id === trackId) ?? LEARNING_TRACKS[0]
  );
}

export function findTrackById(trackId: string): LearningTrack | null {
  return LEARNING_TRACKS.find((t) => t.id === trackId) ?? null;
}

export function findLessonByTrackAndId(
  trackId: string,
  lessonId: string
): { track: LearningTrack; lesson: Lesson } | null {
  const track = findTrackById(trackId);
  if (!track) return null;
  const lesson = ALL_LESSONS.find(
    (l) => l.id === lessonId && l.trackId === track.id
  );
  if (!lesson) return null;
  return { track, lesson };
}

