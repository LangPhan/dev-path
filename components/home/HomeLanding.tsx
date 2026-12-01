'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Cloud,
  Compass,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Rocket,
  Server,
} from 'lucide-react';
import type { TrackId } from '@/lib/types';
import {
  type CurriculumOverviewStats,
  type LessonNavMeta,
  type TrackNavMeta,
  getFirstLessonHrefForTrack,
  getLessonHref,
} from '@/lib/navigation';
import {
  calculateOverallProgress,
  calculateTrackProgress,
} from '@/lib/progress';
import { useStudyProgress } from '@/components/providers/StudyProgressProvider';
import { TextAnimation } from '@/components/custom/blocks/TextAnimationBlock';
import {
  MagicBento,
  MagicBentoCard,
} from '@/components/custom/blocks/MagicBentoBlock';
import {
  AnimatedTimelineBlock,
  type AnimatedTimelineItem,
} from '@/components/custom/blocks/AnimatedTimelineBlock';
import { MarqueeBlock } from '@/components/custom/blocks/MarqueeBlock';
import {
  CounterSection,
  type StatItem,
} from '@/components/custom/blocks/CounterSectionBlock';
import { CustomCodeBlock } from '@/components/custom/blocks/CustomCodeBlock';
import {
  ScrollSplitCards,
  type SplitCard,
} from '@/components/custom/blocks/ScrollSplitCardsBlock';
import {
  MemoriesCard,
  type MemoryItem,
} from '@/components/custom/blocks/MemoriesCardBlock';
import {
  AnimatedProgressBar,
  ReadingProgressBeam,
  ThemeSwitcher,
} from '@/components/ui/avara-primitives';
import { ScrollReveal } from '@/components/home/ScrollReveal';
import { cn } from '@/lib/utils';

interface HomeLandingProps {
  tracks: TrackNavMeta[];
  lessons: LessonNavMeta[];
  stats: CurriculumOverviewStats;
}

const TRACK_ICONS: Record<TrackId, React.ElementType> = {
  'react-nextjs': Layers,
  'spring-boot': Server,
  sql: Database,
  cicd: GitBranch,
  aws: Cloud,
  'system-design': Cpu,
};

const HERO_CODE_TABS = [
  {
    id: 'nextjs',
    label: 'Next.js 16 RSC',
    fileName: 'app/orders/[id]/page.tsx',
    language: 'tsx',
    href: '/courses/react-nextjs/lessons/nextjs-app-router-rsc',
    lessonLabel: 'Ch. 10: Server & Client RSC',
    code: `// Server Component — chạy 100% trên server, 0KB JS gửi xuống browser
export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const order = await fetchOrderFromSpringBff(id);

  return (
    <section className="space-y-6">
      <OrderSummaryHeader order={order} />
      {/* Chỉ nút thanh toán cần tương tác mới đánh dấu 'use client' */}
      <CheckoutActionButton orderId={order.id} total={order.total} />
    </section>
  );
}`,
  },
  {
    id: 'spring',
    label: 'Spring Boot 3',
    fileName: 'OrderRepository.java',
    language: 'java',
    href: '/courses/spring-boot/lessons/spring-jpa-n-plus-one',
    lessonLabel: 'JPA & Bẫy N+1 Query',
    code: `// Tránh thảm họa N+1 Query trên Production bằng JOIN FETCH
public interface OrderRepository extends JpaRepository<Order, UUID> {

  @Query("""
    SELECT DISTINCT o FROM Order o
    JOIN FETCH o.items i
    JOIN FETCH i.product
    WHERE o.branchId = :branchId AND o.status = :status
    ORDER BY o.createdAt DESC
  """)
  List<Order> findActiveBranchOrders(
      @Param("branchId") Long branchId,
      @Param("status") OrderStatus status
  );
}`,
  },
  {
    id: 'sql',
    label: 'PostgreSQL Index',
    fileName: 'V04__orders_composite_index.sql',
    language: 'sql',
    href: '/courses/sql/lessons/sql-btree-explain',
    lessonLabel: 'B+Tree & Execution Plan',
    code: `-- Quy tắc Leftmost Prefix & Covering Index tránh Seq Scan
CREATE INDEX CONCURRENTLY idx_orders_branch_status_created
ON orders (branch_id, status, created_at DESC)
INCLUDE (total_amount, customer_id)
WHERE status IN ('PENDING', 'PAID');

-- Kiểm chứng bằng EXPLAIN (ANALYZE, BUFFERS):
-- Index Only Scan · Execution Time: 0.42 ms (giảm từ 380 ms)`,
  },
] as const;

const MARQUEE_TOPICS = [
  'Next.js 16 App Router',
  'React 19 Server Components',
  'Fiber & Reconciliation',
  'Java Spring Boot 3.4',
  'JPA / Hibernate N+1 Fix',
  'Spring Security 6 & JWT',
  'PostgreSQL B+Tree & MVCC',
  'Docker Multi-Stage Build',
  'GitHub Actions CI/CD',
  'AWS VPC · ALB · ECS Fargate',
  'Redis Caching & Rate Limiting',
  'System Design Production',
];

const LEARNING_PILLARS: SplitCard[] = [
  {
    number: '01',
    kicker: 'Lý thuyết Tương tác',
    title: 'Sơ đồ sống & Interactive Labs',
    description:
      'Phân tách bản chất bên dưới (DOM Tree, RSC Payload, Spring Filter Chain, B+Tree Index) kèm mô phỏng trực quan và Quiz kiểm chứng ngay trong bài.',
    metric: '21 bài',
    metricLabel: 'Kèm Lab & Quiz tương tác',
    location: '6 Chặng Fullstack',
    bgColor: '#17112B',
    textColor: '#F5F3FF',
  },
  {
    number: '02',
    kicker: 'Tư duy Senior & ADR',
    title: 'Tại sao làm như này, không làm như kia?',
    description:
      'So sánh trực tiếp code Bẫy Junior vs Chuẩn Senior Production, thực hành viết Architecture Decision Records (ADR) và vượt qua bài tập duyệt Pull Request.',
    metric: '6 ADR',
    metricLabel: 'Kèm Senior Code Review Gate',
    location: 'Chuẩn Doanh nghiệp',
    bgColor: '#0E2421',
    textColor: '#ECFDF5',
  },
  {
    number: '03',
    kicker: 'Dự án NexOrder A→Z',
    title: 'Từ Phân tích yêu cầu đến AWS Production',
    description:
      'Xây dựng trọn vẹn hệ thống Đặt hàng & Flash-Sale Đa chi nhánh với Next.js 16 BFF, Spring Boot 3, PostgreSQL, Redis, Docker CI/CD và AWS ECS Multi-AZ.',
    metric: '6 chặng',
    metricLabel: '18 tiêu chí Definition of Done',
    location: 'Production Ready',
    bgColor: '#0F1C2E',
    textColor: '#F0F9FF',
  },
];

const HOME_MEMORIES: MemoryItem[] = [
  {
    id: 'home-mem-1',
    tag: 'React & Next.js',
    metaPrimary: 'Ch. 10 · RSC Boundary',
    metaSecondary: 'Bundle Optimization',
    title: 'Khi nào nên giữ Component ở Server thay vì đánh dấu "use client"?',
    revealText:
      'Giữ ở Server mặc định để đọc DB/API nội bộ và gửi 0KB JS xuống trình duyệt. Chỉ tách lá (leaf component) cần useState, onClick hoặc Browser API thành Client Component.',
    accent: 'violet',
  },
  {
    id: 'home-mem-2',
    tag: 'Java Spring Boot',
    metaPrimary: 'JPA / Hibernate',
    metaSecondary: 'Production Pitfall',
    title: 'Vì sao lỗi N+1 Query làm sập Database dù ở máy local chạy rất nhanh?',
    revealText:
      'Local chỉ có 5 dòng dữ liệu (6 câu SQL). Trên Production với 500 đơn hàng, LAZY loading trong vòng lặp bắn ra 501 câu query tuần tự, làm cạn kiệt HikariCP connection pool. Khắc phục bằng JOIN FETCH hoặc @EntityGraph.',
    accent: 'emerald',
  },
  {
    id: 'home-mem-3',
    tag: 'SQL & Database',
    metaPrimary: 'PostgreSQL B+Tree',
    metaSecondary: 'Index Tuning',
    title: 'Thứ tự cột trong Composite Index (branch_id, status, created_at) có quan trọng không?',
    revealText:
      'Cực kỳ quan trọng theo quy tắc Leftmost Prefix: đặt cột so sánh bằng (=) có độ chọn lọc cao trước (branch_id, status), đặt cột lọc khoảng (>, <, BETWEEN) hoặc ORDER BY (created_at) sau cùng.',
    accent: 'cyan',
  },
  {
    id: 'home-mem-4',
    tag: 'System Design',
    metaPrimary: 'Flash-Sale Architecture',
    metaSecondary: 'Concurrency Control',
    title: 'Làm sao chống bán vượt tồn kho (Overselling) khi 5.000 người bấm mua cùng giây?',
    revealText:
      'Kết hợp Idempotency-Key chống double-submit, trừ tồn kho nguyên tử bằng Conditional UPDATE (WHERE stock >= qty) hoặc Optimistic Locking (@Version) trong PostgreSQL thay vì đọc-rồi-ghi ở tầng ứng dụng.',
    accent: 'amber',
  },
];

const TRACK_TIMELINE_DETAILS: Record<
  TrackId,
  { weekRange: string; outcome: string }
> = {
  'react-nextjs': {
    weekRange: 'Tuần 1 – 6',
    outcome:
      'Nắm trọn 11 chương React Foundations, Server/Client Components, App Router, Fiber và mô hình BFF doanh nghiệp.',
  },
  'spring-boot': {
    weekRange: 'Tuần 7 – 13',
    outcome:
      'Làm chủ IoC Container, Request Lifecycle, tối ưu JPA/Hibernate chống N+1 và bảo mật Spring Security 6 + JWT.',
  },
  sql: {
    weekRange: 'Tuần 14 – 17',
    outcome:
      'Đọc hiểu EXPLAIN ANALYZE, thiết kế B+Tree Index chuẩn chỉnh, xử lý Transaction ACID và tránh Deadlock.',
  },
  cicd: {
    weekRange: 'Tuần 18 – 20',
    outcome:
      'Tối ưu Docker Multi-Stage Build nhẹ gọn và tự động hóa kiểm thử, lint, build, deploy qua GitHub Actions.',
  },
  aws: {
    weekRange: 'Tuần 21 – 25',
    outcome:
      'Thiết kế hạ tầng Production trên AWS: VPC Public/Private Subnet, ALB, ECS Fargate, S3/CloudFront và IAM Least Privilege.',
  },
  'system-design': {
    weekRange: 'Tuần 26 – 30',
    outcome:
      'Tính toán Capacity (QPS/Bandwidth), áp dụng Caching, Rate Limiting, Load Balancing, Sharding và hoàn thiện dự án NexOrder A→Z.',
  },
};

export function HomeLanding({ tracks, lessons, stats }: HomeLandingProps) {
  const { state, theme, setTheme } = useStudyProgress();
  const [activeCodeTabId, setActiveCodeTabId] = useState<string>(
    HERO_CODE_TABS[0].id
  );

  const activeCodeTab =
    HERO_CODE_TABS.find((t) => t.id === activeCodeTabId) ?? HERO_CODE_TABS[0];

  const overall = useMemo(
    () => calculateOverallProgress(tracks, lessons, state),
    [tracks, lessons, state]
  );

  const continueHref = getLessonHref(
    state.activeTrackId ?? 'react-nextjs',
    state.activeLessonId ?? 'react-about-and-nextjs'
  );

  const counterStats: StatItem[] = useMemo(
    () => [
      {
        value: stats.totalLessons,
        label: 'Bài học chuyên sâu',
        sublabel:
          'Biên soạn có hệ thống kèm sơ đồ tương tác, code so sánh và bài kiểm tra',
      },
      {
        value: stats.totalTracks,
        label: 'Chặng kỹ năng Fullstack',
        sublabel:
          'Từ React/Next.js, Spring Boot, SQL, CI/CD, AWS tới System Design',
      },
      {
        value: stats.totalCapstoneStages,
        label: 'Chặng dự án thực chiến A→Z',
        sublabel:
          'Hệ thống NexOrder đa chi nhánh với bài toán ADR và Senior Code Review',
      },
      {
        value: stats.totalMinutes,
        suffix: 'p',
        label: 'Thời lượng tự học tinh gọn',
        sublabel:
          'Mỗi bài 18–26 phút tập trung vào kiến thức dùng hằng ngày trong dự án thật',
      },
    ],
    [stats]
  );

  const timelineItems: AnimatedTimelineItem[] = useMemo(
    () =>
      tracks.map((track) => {
        const detail = TRACK_TIMELINE_DETAILS[track.id];
        const trackLessons = lessons.filter((l) => l.trackId === track.id);
        return {
          id: track.id,
          title: `Chặng 0${track.phase}. ${track.name}`,
          date: `${detail.weekRange} · ${trackLessons.length} bài`,
          description: detail.outcome,
          icon: TRACK_ICONS[track.id],
        };
      }),
    [tracks, lessons]
  );

  return (
    <div className="min-h-screen bg-[#F8F9FC] dark:bg-[#070510] text-slate-900 dark:text-slate-100">
      <ReadingProgressBeam />

      {/* Clean 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 dark:border-[#1B1630]/80 bg-[#F8F9FC]/85 dark:bg-[#070510]/85 backdrop-blur-md">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <Link
            href="/"
            className="text-xl font-extrabold tracking-tight text-slate-950 dark:text-white whitespace-nowrap shrink-0"
          >
            devpath<span className="text-violet-500">.</span>
          </Link>

          {/* Zone 2: 4 clean single-line navigation links */}
          <nav
            aria-label="Điều hướng chính trang chủ"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <a
              href="#chuong-trinh-hoc"
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              6 Chặng bài học
            </a>
            <a
              href="#lo-trinh-tung-buoc"
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Lộ trình 30 tuần
            </a>
            <Link
              href="/capstone"
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Dự án A→Z
            </Link>
            <Link
              href="/roadmap"
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              Theo dõi tiến độ
            </Link>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <Link
              href={continueHref}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs sm:text-sm font-semibold shadow-sm shadow-violet-600/25 transition-colors whitespace-nowrap shrink-0"
            >
              <span>
                {overall.completedLessons > 0
                  ? 'Tiếp tục học'
                  : 'Bắt đầu học ngay'}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* 1. HERO SECTION — Editorial Split with Avara UI TextAnimation & Interactive Code Showcase */}
        <section className="relative overflow-hidden border-b border-slate-200/70 dark:border-[#1A1530]">
          {/* Subtle architectural ambient glow (restrained, not neon clutter) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[820px] rounded-full bg-violet-500/10 dark:bg-violet-600/15 blur-3xl"
          />

          <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 pt-12 pb-16 lg:pt-20 lg:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Proposition & Primary Action */}
              <div className="lg:col-span-6 space-y-6">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400">
                  <span className="text-violet-600 dark:text-violet-400 font-semibold">
                    Fullstack Self-Learning Studio
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {stats.totalTracks} chặng
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {stats.totalLessons} bài học
                  </span>
                  {overall.completedLessons > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold tabular-nums">
                        Đã học {overall.percent}%
                      </span>
                    </>
                  )}
                </div>

                {/* Official Avara UI TextAnimation for Hero Display Headline */}
                <TextAnimation
                  as="h1"
                  variant="blur-in-up"
                  text="Tự học lập trình Fullstack từ nền tảng đến Production"
                  className="text-[clamp(2.25rem,4.2vw,3.6rem)] font-extrabold tracking-tight leading-[1.12] text-slate-950 dark:text-white text-balance"
                  renderWord={(word) =>
                    word === 'Fullstack' || word === 'Production' ? (
                      <span className="bg-gradient-to-r from-violet-600 via-fuchsia-500 to-indigo-500 dark:from-violet-400 dark:via-fuchsia-400 dark:to-indigo-300 bg-clip-text text-transparent">
                        {word}
                      </span>
                    ) : (
                      word
                    )
                  }
                />

                <p className="text-base sm:text-[17px] leading-[1.7] text-slate-600 dark:text-slate-300 max-w-[56ch]">
                  Lộ trình học thực chiến trọn gói cho lập trình viên mục tiêu
                  Fullstack: đầy đủ React &amp; Next.js 16 Foundations, Java
                  Spring Boot 3, tối ưu PostgreSQL, CI/CD Docker, AWS Cloud,
                  System Design và tự tay xây dựng dự án doanh nghiệp NexOrder
                  từ A→Z.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/courses/react-nextjs/lessons/react-about-and-nextjs"
                    className="inline-flex items-center gap-2.5 h-12 px-6 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold shadow-lg shadow-violet-600/25 transition-all whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="h-4 w-4" />
                    <span>Vào học Chương 1 ngay</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <Link
                    href="/capstone"
                    className="inline-flex items-center gap-2 h-12 px-5 rounded-xl border border-slate-300 dark:border-[#2A2347] bg-white dark:bg-[#110D22] hover:border-violet-500/60 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <Rocket className="h-4 w-4 text-violet-500" />
                    <span>Khám phá Dự án Thực chiến A→Z</span>
                  </Link>
                </div>

                {/* Quiet utility row: Roadmap shortcut & Light/Dark switcher */}
                <div className="pt-4 border-t border-slate-200/80 dark:border-[#1D1833] flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/roadmap"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-300 transition-colors"
                  >
                    <Compass className="h-4 w-4 text-violet-500" />
                    <span>Mở bảng theo dõi lộ trình &amp; sao lưu tiến độ</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>

                  <ThemeSwitcher theme={theme} onToggle={setTheme} />
                </div>
              </div>

              {/* Right Column: Live Interactive Enterprise Code Preview using Avara UI CustomCodeBlock */}
              <div className="lg:col-span-6 space-y-3 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    role="tablist"
                    aria-label="Xem trước mã nguồn thực chiến theo chặng"
                    className="inline-flex items-center gap-1 rounded-xl bg-slate-200/75 dark:bg-[#141026] p-1"
                  >
                    {HERO_CODE_TABS.map((tab) => {
                      const active = tab.id === activeCodeTab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveCodeTabId(tab.id)}
                          className={cn(
                            'rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0',
                            active
                              ? 'bg-white dark:bg-violet-600 text-slate-950 dark:text-white shadow-xs'
                              : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                          )}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <Link
                    href={activeCodeTab.href}
                    className="inline-flex items-center gap-1 text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap"
                  >
                    <span>Học bài: {activeCodeTab.lessonLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <CustomCodeBlock
                  code={activeCodeTab.code}
                  language={activeCodeTab.language}
                  fileName={activeCodeTab.fileName}
                  caption="Trích trực tiếp từ hệ thống bài học thực chiến trong DevPath Fullstack Studio"
                />
              </div>
            </div>
          </div>

          {/* 2. AVARA UI MARQUEE — Core Technology & Architecture Strip */}
          <div className="border-t border-slate-200/70 dark:border-[#1B1630] bg-white/60 dark:bg-[#0B0817]/70 py-4">
            <MarqueeBlock speed="slow" pauseOnHover fade gap="2.5rem">
              {MARQUEE_TOPICS.map((topic) => (
                <div
                  key={topic}
                  className="inline-flex items-center gap-4 text-xs sm:text-sm font-mono font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap"
                >
                  <span>{topic}</span>
                  <span
                    aria-hidden="true"
                    className="text-violet-500/60 select-none"
                  >
                    /
                  </span>
                </div>
              ))}
            </MarqueeBlock>
          </div>
        </section>

        {/* 3. AVARA UI COUNTER SECTION (Halftone Cinema) — Scroll-Triggered Curriculum Metrics */}
        <section className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-16 pb-8">
          <ScrollReveal>
            <CounterSection
              variant="halftone-cinema"
              stats={counterStats}
              className="px-0 py-0"
            />
          </ScrollReveal>
        </section>

        {/* 4. AVARA UI MAGIC BENTO — Asymmetric Showcase of All 6 Fullstack Tracks & Flagship Lessons */}
        <section
          id="chuong-trinh-hoc"
          className="scroll-mt-20 mx-auto max-w-[1200px] px-5 sm:px-8 py-16 space-y-10"
        >
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <div className="text-xs font-mono font-semibold text-violet-600 dark:text-violet-400">
                Nội dung 6 chặng đào tạo Fullstack
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white text-balance">
                Khám phá chi tiết từng chặng bài học
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Mỗi chặng được cấu trúc từ tư duy cốt lõi đến các bẫy thực tế
                trên Production. Di chuột qua từng thẻ hoặc bấm trực tiếp vào
                bài học bạn muốn bắt đầu ngay.
              </p>
            </div>

            <Link
              href="/roadmap"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 dark:text-violet-400 hover:underline whitespace-nowrap shrink-0"
            >
              <span>Xem danh sách đủ {stats.totalLessons} bài học</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <MagicBento className="lg:grid-cols-6 gap-5 auto-rows-auto">
              {tracks.map((track, idx) => {
                const Icon = TRACK_ICONS[track.id];
                const summary = calculateTrackProgress(track, lessons, state);
                const trackLessons = lessons.filter(
                  (l) => l.trackId === track.id
                );
                const previewLessons = trackLessons.slice(0, idx === 0 ? 4 : 3);
                const firstHref = getFirstLessonHrefForTrack(tracks, track.id);

                // Asymmetric grid spans: top 2 core stacks span 3 cols each,
                // remaining 4 tracks span 3 cols each on 6-col grid (or 2+4 rhythm)
                const colSpanClass =
                  idx === 0
                    ? 'md:col-span-2 lg:col-span-4'
                    : idx === 1
                      ? 'md:col-span-2 lg:col-span-2'
                      : idx === 2 || idx === 3
                        ? 'md:col-span-1 lg:col-span-3'
                        : 'md:col-span-1 lg:col-span-3';

                return (
                  <MagicBentoCard
                    key={track.id}
                    highlight={idx === 0}
                    className={cn(colSpanClass, 'min-h-[280px]')}
                  >
                    <div className="flex flex-col justify-between h-full gap-5">
                      <div className="space-y-3.5">
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
                              <span className="font-semibold text-violet-600 dark:text-violet-400">
                                Chặng 0{track.phase}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                {trackLessons.length} bài
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums">
                                ~{track.estimatedWeeks} tuần
                              </span>
                            </div>
                            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-950 dark:text-white">
                              {track.name}
                            </h3>
                          </div>

                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20">
                            <Icon className="h-5 w-5" />
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {track.tagline}
                        </p>

                        {/* Direct links to flagship lessons inside this track */}
                        <div
                          className={cn(
                            'pt-1 grid gap-1.5',
                            idx === 0
                              ? 'grid-cols-1 sm:grid-cols-2'
                              : 'grid-cols-1'
                          )}
                        >
                          {previewLessons.map((lesson) => {
                            const isDone = Boolean(
                              state.lessons[lesson.id]?.completed
                            );
                            return (
                              <Link
                                key={lesson.id}
                                href={getLessonHref(lesson.trackId, lesson.id)}
                                className="group/item flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 dark:border-[#241E3E] bg-slate-50/75 dark:bg-[#130F24]/90 px-3 py-2 text-xs hover:border-violet-500/50 transition-colors"
                              >
                                <span
                                  className={cn(
                                    'truncate font-medium',
                                    isDone
                                      ? 'text-emerald-600 dark:text-emerald-400'
                                      : 'text-slate-800 dark:text-slate-200 group-hover/item:text-violet-600 dark:group-hover/item:text-violet-300'
                                  )}
                                >
                                  {lesson.sidebarTitle}
                                </span>
                                <span className="font-mono text-[10px] tabular-nums text-slate-400 shrink-0">
                                  {lesson.durationMinutes}p
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-200/75 dark:border-[#211B3A] space-y-2.5">
                        <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                          <span>
                            Tiến độ: {summary.completedLessons}/
                            {summary.totalLessons} bài
                          </span>
                          <span className="font-semibold text-violet-600 dark:text-violet-400">
                            {summary.percent}%
                          </span>
                        </div>
                        <AnimatedProgressBar
                          percent={summary.percent}
                          heightClass="h-1.5"
                        />
                        <div className="pt-1 flex items-center justify-between">
                          <Link
                            href={firstHref}
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white hover:text-violet-600 dark:hover:text-violet-300 transition-colors"
                          >
                            <span>Vào học chặng {track.shortName}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                          {trackLessons.length > previewLessons.length && (
                            <span className="font-mono text-[11px] text-slate-400">
                              +{trackLessons.length - previewLessons.length} bài
                              nữa
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </MagicBentoCard>
                );
              })}
            </MagicBento>
          </ScrollReveal>
        </section>

        {/* 5. AVARA UI SCROLL SPLIT CARDS — 3D Scroll-Driven Learning Pillars */}
        <section className="mx-auto max-w-[1200px] px-5 sm:px-8 py-14">
          <ScrollReveal>
            <ScrollSplitCards
              items={LEARNING_PILLARS}
              headerTitle="Phương pháp Học đi đôi với Thực chiến Doanh nghiệp"
              headerSubtitle="Cuộn trang hoặc nhấn Tách & Lật 3D để xem 3 trụ cột giúp bạn nắm sâu kiến thức và tự tin join dự án"
            />
          </ScrollReveal>
        </section>

        {/* 6. AVARA UI ANIMATED TIMELINE — Scroll-Triggered 6-Phase Roadmap Rail */}
        <section
          id="lo-trinh-tung-buoc"
          className="scroll-mt-20 border-y border-slate-200/70 dark:border-[#1B1630] bg-white/55 dark:bg-[#0A0716]/75 py-20"
        >
          <div className="mx-auto max-w-[1040px] px-5 sm:px-8 space-y-12">
            <ScrollReveal className="text-center space-y-3 max-w-2xl mx-auto">
              <div className="text-xs font-mono font-semibold text-violet-600 dark:text-violet-400">
                Lộ trình đề xuất 30 tuần tự học
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white text-balance">
                Đi từng bước vững chắc từ Frontend tới System Design
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Trình tự học được sắp xếp có chủ đích: mỗi chặng mới đều kế thừa
                và giải quyết trực tiếp bài toán mở ra từ chặng trước.
              </p>
            </ScrollReveal>

            <AnimatedTimelineBlock
              items={timelineItems}
              layout="center"
              animation="fade-up"
              color="violet"
            />
          </div>
        </section>

        {/* 7. AVARA UI MEMORIES CARD — Interactive Active Recall Preview */}
        <section className="mx-auto max-w-[1160px] px-5 sm:px-8 py-20">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-5">
                <div className="text-xs font-mono font-semibold text-violet-600 dark:text-violet-400">
                  Ôn tập chủ động · Active Recall
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white text-balance">
                  Ghi nhớ kiến thức khó bằng thẻ lật 3D tương tác
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Cuối mỗi bài học đều tích hợp bộ thẻ Active Recall giúp bạn tự
                  kiểm tra phản xạ phỏng vấn và sự cố Production. Hãy thử chạm
                  xem lời giải và kéo thả thẻ sang trái/phải ngay tại đây.
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <Link
                    href="/capstone"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold shadow-sm shadow-violet-600/25 transition-colors whitespace-nowrap"
                  >
                    <Rocket className="h-4 w-4" />
                    <span>Thử sức Dự án NexOrder A→Z</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <MemoriesCard items={HOME_MEMORIES} enableReveal />
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* 8. FINAL CONVERSION BAND */}
        <section className="mx-auto max-w-[1160px] px-5 sm:px-8 pb-20">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-[#262044] bg-white dark:bg-[#0F0B1F] p-8 sm:p-12 lg:p-14 text-center space-y-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 via-fuchsia-400 to-emerald-400"
              />
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950 dark:text-white max-w-2xl mx-auto text-balance">
                Sẵn sàng xây nền tảng Fullstack vững chắc từ hôm nay?
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto leading-relaxed">
                Tiến độ học tập, điểm quiz, ghi chú cá nhân và lộ trình của bạn
                được lưu trữ tự động ngay trên trình duyệt — có thể sao lưu JSON
                bất cứ lúc nào.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
                <Link
                  href="/courses/react-nextjs/lessons/react-about-and-nextjs"
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold shadow-md shadow-violet-600/25 transition-colors whitespace-nowrap"
                >
                  <span>Bắt đầu bài học đầu tiên</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/roadmap"
                  className="inline-flex items-center gap-2 h-12 px-5 rounded-xl border border-slate-300 dark:border-[#2A2347] bg-slate-50 dark:bg-[#141026] hover:border-violet-500/60 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <span>Xem toàn bộ lộ trình 6 chặng</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-slate-200/80 dark:border-[#1B1630] bg-white/70 dark:bg-[#080612]">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <Link
              href="/"
              className="text-lg font-extrabold tracking-tight text-slate-950 dark:text-white"
            >
              devpath<span className="text-violet-500">.</span>
            </Link>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Fullstack Self-Learning &amp; Personal Roadmap Studio · Next.js 16
              App Router
            </p>
          </div>

          <nav
            aria-label="Liên kết nhanh các chặng học"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400"
          >
            {tracks.map((t) => (
              <Link
                key={t.id}
                href={getFirstLessonHrefForTrack(tracks, t.id)}
                className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors whitespace-nowrap"
              >
                {t.shortName}
              </Link>
            ))}
            <Link
              href="/roadmap"
              className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors whitespace-nowrap"
            >
              Lộ trình
            </Link>
            <Link
              href="/capstone"
              className="hover:text-violet-600 dark:hover:text-violet-300 transition-colors whitespace-nowrap"
            >
              Thực chiến A→Z
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
