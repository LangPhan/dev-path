'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Play,
  RotateCcw,
  Server,
  Terminal,
  XCircle,
} from 'lucide-react';
import type { LabType } from '@/lib/types';
import {
  type SqlPlaygroundScenarioId,
  computeAwsNetworkingPacketTrace,
  computeNextjsRscMetrics,
  computeSqlQueryPlayground,
  computeSystemDesignMetrics,
  computeSystemDesignResilience,
} from '@/lib/progress';
import { ModernButton, SurfacePanel } from '@/components/ui/avara-primitives';
import { cn } from '@/lib/utils';

export function InteractiveLab({
  type,
  title,
  description,
}: {
  type: LabType;
  title: string;
  description: string;
}) {
  switch (type) {
    case 'main-thread-lab':
      return <MainThreadLab title={title} description={description} />;
    case 'layout-thrashing-lab':
      return <LayoutThrashingLab title={title} description={description} />;
    case 'spring-lifecycle-lab':
      return <SpringLifecycleLab title={title} description={description} />;
    case 'sql-explain-lab':
      return <SqlExplainLab title={title} description={description} />;
    case 'sql-query-engine-lab':
      return <SqlQueryEngineLab title={title} description={description} />;
    case 'cicd-pipeline-lab':
      return <CicdPipelineLab title={title} description={description} />;
    case 'aws-topology-lab':
      return <AwsTopologyLab title={title} description={description} />;
    case 'aws-networking-lab':
      return <AwsNetworkingLab title={title} description={description} />;
    case 'system-design-lab':
      return <SystemDesignLab title={title} description={description} />;
    case 'sd-resilience-lab':
      return <SystemDesignResilienceLab title={title} description={description} />;
    case 'react-rerender-lab':
      return <ReactRerenderLab title={title} description={description} />;
    case 'react-state-lab':
      return <ReactStateLab title={title} description={description} />;
    case 'nextjs-rsc-lab':
      return <NextjsRscLab title={title} description={description} />;
  }
}

function LabHeader({
  icon,
  title,
  description,
  tag,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  tag: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-[#211C38] px-5 py-4">
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center gap-2">
          <span className="text-violet-500 shrink-0">{icon}</span>
          <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {title}
          </h4>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          {description}
        </p>
      </div>
      <span className="hidden sm:inline-block font-mono text-[11px] text-slate-500 dark:text-slate-400 shrink-0 pt-0.5 whitespace-nowrap">
        {tag}
      </span>
    </div>
  );
}

function MainThreadLab({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [running, setRunning] = useState(false);
  const [ticks, setTicks] = useState(0);
  const [blockMs, setBlockMs] = useState(1200);
  const [testInput, setTestInput] = useState('');
  const [lastBlockedMs, setLastBlockedMs] = useState<number | null>(null);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setTicks((t) => t + 1);
    }, 50);
    return () => window.clearInterval(id);
  }, [running]);

  const runBlockingTask = () => {
    const start = performance.now();
    while (performance.now() - start < blockMs) {
      // Intentional synchronous busy-wait to demonstrate Main Thread freeze
    }
    setLastBlockedMs(Math.round(performance.now() - start));
  };

  return (
    <SurfacePanel className="overflow-hidden">
      <LabHeader
        icon={<Cpu className="h-4 w-4" />}
        title={title}
        description={description}
        tag="Live Browser Runtime"
      />
      <div className="p-5 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] bg-slate-50 dark:bg-[#0A0816] p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Đồng hồ 20 nhịp / giây (setInterval 50ms)</span>
              <span className="font-mono">{running ? 'Đang chạy' : 'Tạm dừng'}</span>
            </div>
            <div className="font-mono text-3xl font-bold tabular-nums text-violet-600 dark:text-violet-400">
              {ticks}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <ModernButton
                size="sm"
                variant={running ? 'secondary' : 'primary'}
                onClick={() => setRunning((r) => !r)}
              >
                <Play className="h-3.5 w-3.5" />
                <span>{running ? 'Tạm dừng đồng hồ' : 'Chạy đồng hồ'}</span>
              </ModernButton>
              <ModernButton
                size="sm"
                variant="secondary"
                onClick={runBlockingTask}
              >
                <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
                <span>Chặn Main Thread ({blockMs}ms)</span>
              </ModernButton>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] bg-slate-50 dark:bg-[#0A0816] p-4 space-y-3">
            <label
              htmlFor="main-thread-slider"
              className="flex items-center justify-between text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              <span>Độ dài tác vụ đồng bộ</span>
              <span className="font-mono tabular-nums text-violet-600 dark:text-violet-400">
                {blockMs} ms
              </span>
            </label>
            <input
              id="main-thread-slider"
              type="range"
              min={100}
              max={2000}
              step={100}
              value={blockMs}
              onChange={(e) => setBlockMs(Number(e.target.value))}
              className="w-full accent-violet-500 cursor-pointer"
            />
            <label
              htmlFor="main-thread-input"
              className="block text-xs text-slate-500 dark:text-slate-400"
            >
              Gõ thử vào đây ngay sau khi bấm chặn Main Thread:
            </label>
            <input
              id="main-thread-input"
              type="text"
              value={testInput}
              onChange={(e) => setTestInput(e.target.value)}
              placeholder="Gõ liên tục để cảm nhận độ trễ..."
              className="w-full rounded-lg border border-slate-200 dark:border-[#292246] bg-white dark:bg-[#110D22] px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
          </div>
        </div>

        {lastBlockedMs !== null && (
          <div className="rounded-lg border border-amber-500/35 bg-amber-500/8 px-4 py-3 text-xs text-slate-700 dark:text-slate-200 font-mono tabular-nums">
            Đã khoá Main Thread đúng {lastBlockedMs}ms — vượt ngưỡng Long Task (50ms) gấp{' '}
            {(lastBlockedMs / 50).toFixed(1)} lần.
          </div>
        )}
      </div>
    </SurfacePanel>
  );
}

function LayoutThrashingLab({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [result, setResult] = useState<{
    interleavedMs: number;
    batchedMs: number;
    speedup: number;
  } | null>(null);

  const runBenchmark = () => {
    const container = containerRef.current;
    if (!container) return;

    const items = Array.from(container.children) as HTMLDivElement[];
    items.forEach((el) => {
      el.style.width = '40px';
    });

    const t1Start = performance.now();
    for (const el of items) {
      const w = el.offsetWidth;
      el.style.width = `${w + 1}px`;
    }
    const interleavedMs = Math.max(0.1, performance.now() - t1Start);

    items.forEach((el) => {
      el.style.width = '40px';
    });

    const t2Start = performance.now();
    const widths = items.map((el) => el.offsetWidth);
    items.forEach((el, idx) => {
      el.style.width = `${widths[idx] + 1}px`;
    });
    const batchedMs = Math.max(0.05, performance.now() - t2Start);

    setResult({
      interleavedMs: Number(interleavedMs.toFixed(2)),
      batchedMs: Number(batchedMs.toFixed(2)),
      speedup: Number((interleavedMs / batchedMs).toFixed(1)),
    });
  };

  return (
    <SurfacePanel className="overflow-hidden">
      <LabHeader
        icon={<Activity className="h-4 w-4" />}
        title={title}
        description={description}
        tag="Real DOM Benchmark"
      />
      <div className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ModernButton size="sm" onClick={runBenchmark}>
            <Play className="h-3.5 w-3.5" />
            <span>Chạy đo đạc (350 phần tử DOM)</span>
          </ModernButton>
          {result && (
            <span className="font-mono text-xs tabular-nums text-emerald-600 dark:text-emerald-400">
              Gom đọc-ghi nhanh hơn {result.speedup}x
            </span>
          )}
        </div>

        <div
          ref={containerRef}
          aria-hidden="true"
          className="h-10 overflow-hidden rounded-lg border border-slate-200 dark:border-[#241E3D] bg-slate-50 dark:bg-[#090714] p-2 flex flex-wrap gap-0.5"
        >
          {Array.from({ length: 350 }).map((_, idx) => (
            <div
              key={idx}
              className="h-1.5 rounded-xs bg-violet-500/45"
              style={{ width: '40px' }}
            />
          ))}
        </div>

        {result ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono tabular-nums">
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-3.5">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Cách 1: Đọc-Ghi xen kẽ
              </div>
              <div className="mt-1 text-xl font-bold text-rose-600 dark:text-rose-400">
                {result.interleavedMs} ms
              </div>
            </div>
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3.5">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Cách 2: Gom Đọc rồi Ghi
              </div>
              <div className="mt-1 text-xl font-bold text-emerald-600 dark:text-emerald-400">
                {result.batchedMs} ms
              </div>
            </div>
            <div className="rounded-lg border border-violet-500/30 bg-violet-500/5 p-3.5">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Chênh lệch đo được
              </div>
              <div className="mt-1 text-xl font-bold text-violet-600 dark:text-violet-400">
                {result.speedup}x nhanh hơn
              </div>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Bấm nút phía trên để đo millisecond thực tế trên CPU và engine layout của trình duyệt bạn.
          </p>
        )}
      </div>
    </SurfacePanel>
  );
}

function SpringLifecycleLab({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [validJwt, setValidJwt] = useState(true);
  const [validDto, setValidDto] = useState(true);
  const [throwRuntimeEx, setThrowRuntimeEx] = useState(false);

  const stages = [
    {
      name: '1. SecurityFilterChain (JWT)',
      status: validJwt ? 'pass' : 'fail',
      detail: validJwt
        ? 'Bearer Token hợp lệ -> Gắn SecurityContext (ROLE_USER)'
        : 'Dừng ngay lập tức -> Trả về HTTP 401 Unauthorized',
    },
    {
      name: '2. DispatcherServlet + @Valid DTO',
      status: !validJwt ? 'skipped' : validDto ? 'pass' : 'fail',
      detail: !validJwt
        ? 'Không chạy vì bị chặn ở SecurityFilter'
        : validDto
          ? 'Parse JSON thành CreateOrderRequest hợp lệ'
          : 'MethodArgumentNotValidException -> HTTP 400 Bad Request',
    },
    {
      name: '3. @Transactional OrderService',
      status:
        !validJwt || !validDto ? 'skipped' : throwRuntimeEx ? 'fail' : 'pass',
      detail:
        !validJwt || !validDto
          ? 'Chưa mở DB Transaction'
          : throwRuntimeEx
            ? 'Gặp RuntimeException -> AOP Proxy tự động ROLLBACK toàn bộ DB!'
            : 'Thực thi nghiệp vụ + COMMIT thành công -> HTTP 201 Created',
    },
  ] as const;

  const finalHttp = !validJwt
    ? '401 Unauthorized'
    : !validDto
      ? '400 Bad Request'
      : throwRuntimeEx
        ? '500 Internal Server Error (Rolled Back)'
        : '201 Created (Committed)';

  return (
    <SurfacePanel className="overflow-hidden">
      <LabHeader
        icon={<Server className="h-4 w-4" />}
        title={title}
        description={description}
        tag="Spring Boot 3 Simulator"
      />
      <div className="p-5 space-y-5">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setValidJwt((v) => !v)}
            className={cn(
              'rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer transition-colors',
              validJwt
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
            )}
          >
            JWT Token: {validJwt ? 'Hợp lệ' : 'Hết hạn / Thiếu'}
          </button>
          <button
            type="button"
            onClick={() => setValidDto((v) => !v)}
            className={cn(
              'rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer transition-colors',
              validDto
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
            )}
          >
            @Valid DTO: {validDto ? 'Hợp lệ' : 'Thiếu trường bắt buộc'}
          </button>
          <button
            type="button"
            onClick={() => setThrowRuntimeEx((v) => !v)}
            className={cn(
              'rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer transition-colors',
              !throwRuntimeEx
                ? 'border-slate-200 dark:border-[#262040] bg-slate-50 dark:bg-[#110D22] text-slate-700 dark:text-slate-300'
                : 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
            )}
          >
            RuntimeException trong Service: {throwRuntimeEx ? 'Có lỗi' : 'Không'}
          </button>
        </div>

        <div className="space-y-2.5">
          {stages.map((st) => (
            <div
              key={st.name}
              className={cn(
                'flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm',
                st.status === 'pass'
                  ? 'border-emerald-500/35 bg-emerald-500/5'
                  : st.status === 'fail'
                    ? 'border-rose-500/45 bg-rose-500/10'
                    : 'border-slate-200 dark:border-[#211C38] opacity-50'
              )}
            >
              <div>
                <div className="font-semibold text-slate-900 dark:text-slate-100">
                  {st.name}
                </div>
                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {st.detail}
                </div>
              </div>
              {st.status === 'pass' && (
                <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              )}
              {st.status === 'fail' && (
                <XCircle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
              )}
            </div>
          ))}
        </div>

        <div className="font-mono text-xs text-slate-600 dark:text-slate-300">
          HTTP Response: <strong className="text-violet-600 dark:text-violet-400">{finalHttp}</strong>
        </div>
      </div>
    </SurfacePanel>
  );
}

function SqlExplainLab({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [hasIndex, setHasIndex] = useState(false);
  const [sargable, setSargable] = useState(true);

  const usesIndex = hasIndex && sargable;
  const planName = usesIndex
    ? 'Index Scan using idx_orders_user_created'
    : 'Parallel Seq Scan on orders (5,000,000 rows)';
  const rowsScanned = usesIndex ? 42 : 5_000_000;
  const execTimeMs = usesIndex ? 1.4 : 684.2;

  return (
    <SurfacePanel className="overflow-hidden">
      <LabHeader
        icon={<Database className="h-4 w-4" />}
        title={title}
        description={description}
        tag="PostgreSQL 16 Planner"
      />
      <div className="p-5 space-y-4">
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setHasIndex((v) => !v)}
            className={cn(
              'rounded-lg border px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors',
              hasIndex
                ? 'border-violet-500 bg-violet-500/15 text-violet-700 dark:text-violet-300'
                : 'border-slate-200 dark:border-[#262040] bg-slate-50 dark:bg-[#110D22] text-slate-700 dark:text-slate-300'
            )}
          >
            Composite Index (user_id, created_at): {hasIndex ? 'ĐÃ TẠO' : 'CHƯA CÓ'}
          </button>
          <button
            type="button"
            onClick={() => setSargable((v) => !v)}
            className={cn(
              'rounded-lg border px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors',
              sargable
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-300'
            )}
          >
            Kiểu WHERE: {sargable ? 'SARGable (Range)' : 'Bọc hàm EXTRACT(YEAR...)'}
          </button>
        </div>

        <pre className="rounded-lg border border-slate-200 dark:border-[#241E3D] bg-slate-950 text-slate-200 p-4 text-xs font-mono overflow-x-auto leading-relaxed">
{`EXPLAIN ANALYZE
SELECT id, total_amount FROM orders
WHERE user_id = 1042
  AND ${sargable ? "created_at >= '2026-01-01'" : 'EXTRACT(YEAR FROM created_at) = 2026'};

-> ${planName}
   Rows Scanned: ${rowsScanned.toLocaleString('en-US')}
   Execution Time: ${execTimeMs} ms`}
        </pre>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono tabular-nums">
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">Chiến lược</div>
            <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {usesIndex ? 'Index Scan (O(log N))' : 'Seq Scan (O(N))'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">Số dòng phải đọc</div>
            <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
              {rowsScanned.toLocaleString('en-US')}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-xs text-slate-500 dark:text-slate-400">Execution Time</div>
            <div
              className={cn(
                'mt-1 text-sm font-semibold',
                usesIndex
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              )}
            >
              {execTimeMs} ms
            </div>
          </div>
        </div>
      </div>
    </SurfacePanel>
  );
}

const SQL_PLAYGROUND_SCENARIOS: {
  id: SqlPlaygroundScenarioId;
  label: string;
  moduleTag: string;
}[] = [
  {
    id: 'left-join-on-vs-where',
    label: 'LEFT JOIN: Lọc ở ON vs WHERE',
    moduleTag: 'Module 7 · Joins',
  },
  {
    id: 'not-in-null-trap',
    label: 'Bẫy NULL trong NOT IN vs NOT EXISTS',
    moduleTag: 'Module 8 · Subqueries',
  },
  {
    id: 'window-top-n-ranking',
    label: 'Window Function: ROW_NUMBER vs DENSE_RANK',
    moduleTag: 'Module 9 · Window',
  },
  {
    id: 'float-vs-numeric-money',
    label: 'Tiền tệ: FLOAT vs NUMERIC(12,2)',
    moduleTag: 'Module 2 · Data Types',
  },
];

function SqlQueryEngineLab({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [scenarioId, setScenarioId] = useState<SqlPlaygroundScenarioId>(
    'left-join-on-vs-where'
  );
  const [mode, setMode] = useState<'pitfall' | 'senior'>('pitfall');

  const result = computeSqlQueryPlayground(scenarioId, mode);

  return (
    <SurfacePanel className="overflow-hidden">
      <LabHeader
        icon={<Database className="h-4 w-4" />}
        title={title}
        description={description}
        tag="SQL Interactive Sandbox"
      />
      <div className="p-5 space-y-4">
        <div className="flex flex-wrap gap-2">
          {SQL_PLAYGROUND_SCENARIOS.map((sc) => {
            const active = sc.id === scenarioId;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setScenarioId(sc.id)}
                className={cn(
                  'rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer',
                  active
                    ? 'border-violet-500 bg-violet-500/15 text-slate-900 dark:text-white font-semibold'
                    : 'border-slate-200 dark:border-[#262040] bg-slate-50/70 dark:bg-[#110D22] text-slate-600 dark:text-slate-400 hover:border-violet-500/40'
                )}
              >
                <span className="block font-mono text-[10px] text-violet-600 dark:text-violet-400">
                  {sc.moduleTag}
                </span>
                <span>{sc.label}</span>
              </button>
            );
          })}
        </div>

        <div className="inline-flex items-center gap-1 rounded-xl bg-slate-100 dark:bg-[#141026] p-1">
          <button
            type="button"
            onClick={() => setMode('pitfall')}
            className={cn(
              'rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
              mode === 'pitfall'
                ? 'bg-rose-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            Chạy thử: Bẫy SQL thường gặp
          </button>
          <button
            type="button"
            onClick={() => setMode('senior')}
            className={cn(
              'rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
              mode === 'senior'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            )}
          >
            Chạy thử: Chuẩn Senior Production
          </button>
        </div>

        <pre className="rounded-lg border border-slate-200 dark:border-[#241E3D] bg-slate-950 text-slate-200 p-4 text-xs font-mono overflow-x-auto leading-relaxed">
          {result.sqlSnippet}
        </pre>

        <div className="rounded-xl border border-slate-200 dark:border-[#241E3D] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-2 bg-slate-100/80 dark:bg-[#130F24] border-b border-slate-200 dark:border-[#211C38] text-xs font-mono">
            <span className="text-slate-700 dark:text-slate-300 font-semibold">
              Kết quả truy vấn trả về ({result.returnedRowCount} dòng)
            </span>
            <span
              className={cn(
                'font-bold',
                mode === 'senior'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              )}
            >
              {mode === 'senior' ? 'CHUẨN XÁC' : 'SAI LỆCH / RỦI RO'}
            </span>
          </div>
          <div className="divide-y divide-slate-200/80 dark:divide-[#1E1933] bg-white dark:bg-[#0B0818] text-xs font-mono">
            {result.sampleRows.map((r, i) => (
              <div
                key={i}
                className="grid grid-cols-1 sm:grid-cols-3 gap-2 px-4 py-2.5"
              >
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {r.col1}
                </span>
                <span className="text-violet-600 dark:text-violet-400">
                  {r.col2}
                </span>
                <span className="text-slate-600 dark:text-slate-400">
                  {r.col3}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div
          className={cn(
            'rounded-lg border px-4 py-3 text-xs leading-relaxed space-y-1',
            mode === 'senior'
              ? 'border-emerald-500/35 bg-emerald-500/[0.06] text-slate-800 dark:text-slate-200'
              : 'border-rose-500/40 bg-rose-500/[0.08] text-slate-800 dark:text-slate-200'
          )}
        >
          <div>
            <span className="font-semibold">Cơ chế thực thi: </span>
            <span>{result.executionNote}</span>
          </div>
          <div>
            <span className="font-semibold">Kết luận: </span>
            <span>{result.verdict}</span>
          </div>
        </div>
      </div>
    </SurfacePanel>
  );
}

function CicdPipelineLab({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [branch, setBranch] = useState<'main' | 'feature/cart'>('main');
  const [unitTestPass, setUnitTestPass] = useState(true);
  const [dockerCache, setDockerCache] = useState(true);
  const [runCount, setRunCount] = useState(1);

  const steps = [
    {
      name: '1. Checkout & Lint (ESLint + Checkstyle)',
      status: 'passed' as const,
      duration: dockerCache ? '12s' : '38s',
    },
    {
      name: '2. Unit & Integration Tests (JUnit + Vitest)',
      status: unitTestPass ? ('passed' as const) : ('failed' as const),
      duration: unitTestPass ? (dockerCache ? '24s' : '65s') : '19s',
    },
    {
      name: '3. Docker Multi-Stage Build & Push ECR',
      status: !unitTestPass ? ('skipped' as const) : ('passed' as const),
      duration: !unitTestPass ? '—' : dockerCache ? '28s' : '145s',
    },
    {
      name: '4. Rolling Deploy lên AWS ECS Production',
      status:
        !unitTestPass || branch !== 'main'
          ? ('skipped' as const)
          : ('passed' as const),
      duration: !unitTestPass || branch !== 'main' ? '—' : '40s',
    },
  ];

  return (
    <SurfacePanel className="overflow-hidden">
      <LabHeader
        icon={<Terminal className="h-4 w-4" />}
        title={title}
        description={description}
        tag={`Run #${runCount}`}
      />
      <div className="p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              setBranch((b) => (b === 'main' ? 'feature/cart' : 'main'))
            }
            className="rounded-lg border border-slate-200 dark:border-[#262040] bg-slate-50 dark:bg-[#110D22] px-3 py-2 text-xs font-mono cursor-pointer"
          >
            Nhánh: <strong className="text-violet-500">{branch}</strong>
          </button>
          <button
            type="button"
            onClick={() => setUnitTestPass((v) => !v)}
            className="rounded-lg border border-slate-200 dark:border-[#262040] bg-slate-50 dark:bg-[#110D22] px-3 py-2 text-xs font-medium cursor-pointer"
          >
            Unit Test: {unitTestPass ? 'Pass' : 'Mô phỏng Fail'}
          </button>
          <button
            type="button"
            onClick={() => setDockerCache((v) => !v)}
            className="rounded-lg border border-slate-200 dark:border-[#262040] bg-slate-50 dark:bg-[#110D22] px-3 py-2 text-xs font-medium cursor-pointer"
          >
            Layer Cache: {dockerCache ? 'Bật' : 'Tắt'}
          </button>
          <ModernButton size="sm" onClick={() => setRunCount((c) => c + 1)}>
            <Play className="h-3.5 w-3.5" />
            <span>Chạy lại Workflow</span>
          </ModernButton>
        </div>

        <div className="space-y-2">
          {steps.map((step) => (
            <div
              key={step.name}
              className={cn(
                'flex items-center justify-between gap-3 rounded-lg border px-4 py-3 text-sm',
                step.status === 'passed'
                  ? 'border-emerald-500/30 bg-emerald-500/5'
                  : step.status === 'failed'
                    ? 'border-rose-500/45 bg-rose-500/10'
                    : 'border-slate-200 dark:border-[#211C38] opacity-55'
              )}
            >
              <div className="flex items-center gap-2.5">
                {step.status === 'passed' ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                ) : step.status === 'failed' ? (
                  <XCircle className="h-4 w-4 text-rose-500 shrink-0" />
                ) : (
                  <span className="h-4 w-4 rounded-full border border-slate-400 shrink-0" />
                )}
                <span className="font-medium text-slate-900 dark:text-slate-100">
                  {step.name}
                </span>
              </div>
              <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                {step.duration}
              </span>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400">
          {!unitTestPass
            ? 'Fail-Fast kích hoạt: pipeline dừng ngay ở bước Test để bảo vệ Production khỏi bản build lỗi.'
            : branch !== 'main'
              ? 'Pull Request trên nhánh feature chỉ chạy CI (Lint/Test/Build) và bỏ qua bước Deploy Production.'
              : 'Nhánh main đã qua toàn bộ kiểm định và kích hoạt Rolling Deploy không downtime lên ECS.'}
        </p>
      </div>
    </SurfacePanel>
  );
}

function AwsTopologyLab({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [cdnEnabled, setCdnEnabled] = useState(true);
  const [multiAz, setMultiAz] = useState(true);
  const [azADown, setAzADown] = useState(false);

  const systemHealthy = !azADown || multiAz;
  const latencyMs = cdnEnabled ? 28 : 195;

  return (
    <SurfacePanel className="overflow-hidden">
      <LabHeader
        icon={<Server className="h-4 w-4" />}
        title={title}
        description={description}
        tag="AWS VPC Sandbox"
      />
      <div className="p-5 space-y-4">
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setCdnEnabled((v) => !v)}
            className={cn(
              'rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer',
              cdnEnabled
                ? 'border-violet-500 bg-violet-500/15 text-violet-700 dark:text-violet-300'
                : 'border-slate-200 dark:border-[#262040] text-slate-600 dark:text-slate-400'
            )}
          >
            CloudFront CDN: {cdnEnabled ? 'Bật' : 'Tắt'}
          </button>
          <button
            type="button"
            onClick={() => setMultiAz((v) => !v)}
            className={cn(
              'rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer',
              multiAz
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-slate-200 dark:border-[#262040] text-slate-600 dark:text-slate-400'
            )}
          >
            Multi-AZ (ECS + RDS Standby): {multiAz ? 'Bật' : 'Tắt'}
          </button>
          <button
            type="button"
            onClick={() => setAzADown((v) => !v)}
            className={cn(
              'rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer',
              azADown
                ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                : 'border-slate-200 dark:border-[#262040] text-slate-600 dark:text-slate-400'
            )}
          >
            Sự cố sập AZ-1a: {azADown ? 'ĐANG SẬP' : 'Bình thường'}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono tabular-nums">
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Trạng thái dịch vụ</div>
            <div
              className={cn(
                'mt-1 text-sm font-bold',
                systemHealthy
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              )}
            >
              {systemHealthy ? 'HOẠT ĐỘNG ỔN ĐỊNH' : 'DOWNTIME (503)'}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Độ trễ tải tài nguyên tĩnh</div>
            <div className="mt-1 text-sm font-bold text-violet-600 dark:text-violet-400">
              {latencyMs} ms
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3.5">
            <div className="text-xs text-slate-500 dark:text-slate-400">Failover Database</div>
            <div className="mt-1 text-sm font-bold text-slate-900 dark:text-slate-100">
              {azADown
                ? multiAz
                  ? 'Tự chuyển sang AZ-1b'
                  : 'Mất kết nối RDS'
                : 'Primary AZ-1a'}
            </div>
          </div>
        </div>
      </div>
    </SurfacePanel>
  );
}

function AwsNetworkingLab({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [subnetPrefix, setSubnetPrefix] = useState(24);
  const [routeTableHasIgwOrNat, setRouteTableHasIgwOrNat] = useState(true);
  const [naclAllowsInbound443, setNaclAllowsInbound443] = useState(true);
  const [naclAllowsOutboundEphemeral, setNaclAllowsOutboundEphemeral] =
    useState(true);
  const [sgAllowsInbound443, setSgAllowsInbound443] = useState(true);

  const trace = computeAwsNetworkingPacketTrace({
    subnetPrefix,
    routeTableHasIgwOrNat,
    naclAllowsInbound443,
    naclAllowsOutboundEphemeral,
    sgAllowsInbound443,
  });

  const hops = [
    {
      id: 'route',
      label: '1. Route Table (0.0.0.0/0 → IGW)',
      passed: routeTableHasIgwOrNat,
    },
    {
      id: 'nacl-in',
      label: '2. NACL Inbound (Allow TCP 443)',
      passed: routeTableHasIgwOrNat && naclAllowsInbound443,
    },
    {
      id: 'sg-in',
      label: '3. Security Group Inbound (TCP 443)',
      passed:
        routeTableHasIgwOrNat && naclAllowsInbound443 && sgAllowsInbound443,
    },
    {
      id: 'sg-out',
      label: '4. SG Outbound (Tự động nhờ Stateful)',
      passed:
        routeTableHasIgwOrNat && naclAllowsInbound443 && sgAllowsInbound443,
    },
    {
      id: 'nacl-out',
      label: '5. NACL Outbound (Ephemeral 1024–65535)',
      passed: trace.roundTripSuccess,
    },
  ];

  return (
    <SurfacePanel className="overflow-hidden">
      <LabHeader
        icon={<Server className="h-4 w-4" />}
        title={title}
        description={description}
        tag="CIDR & Packet Tracer"
      />
      <div className="p-5 space-y-5">
        {/* Part 1: CIDR & 5 Reserved IPs Calculator */}
        <div className="rounded-xl border border-slate-200 dark:border-[#241E3D] bg-slate-50/70 dark:bg-[#0A0816] p-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="aws-cidr-slider"
              className="text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              Quy hoạch Subnet CIDR: <span className="font-mono text-violet-600 dark:text-violet-400">10.0.1.0/{trace.clampedPrefix}</span>
            </label>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              AWS luôn giữ lại 5 IP (.0, .1 Router, .2 DNS, .3 Dự phòng, Broadcast)
            </span>
          </div>

          <input
            id="aws-cidr-slider"
            type="range"
            min={16}
            max={28}
            step={1}
            value={subnetPrefix}
            onChange={(e) => setSubnetPrefix(Number(e.target.value))}
            className="w-full accent-violet-500 cursor-pointer"
          />

          <div className="grid grid-cols-3 gap-3 font-mono tabular-nums">
            <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] bg-white dark:bg-[#110D22] p-3">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                Tổng IP (2^{32 - trace.clampedPrefix})
              </div>
              <div className="mt-1 text-base font-bold text-slate-900 dark:text-slate-100">
                {trace.totalIps.toLocaleString('en-US')}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] bg-white dark:bg-[#110D22] p-3">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                AWS Reserved IPs
              </div>
              <div className="mt-1 text-base font-bold text-amber-500">
                -{trace.awsReservedIps} IP
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] bg-white dark:bg-[#110D22] p-3">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                IP khả dụng cho ENI/EC2
              </div>
              <div className="mt-1 text-base font-bold text-emerald-600 dark:text-emerald-400">
                {trace.usableHostIps.toLocaleString('en-US')}
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Bi-directional HTTPS Packet Tracer (Module 3 @ 42:46) */}
        <div className="space-y-3">
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
            Mô phỏng truy vết gói tin HTTPS khứ hồi (Tracing a Request Through Every Control):
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setRouteTableHasIgwOrNat((v) => !v)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors',
                routeTableHasIgwOrNat
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
              )}
            >
              Route 0.0.0.0/0 → IGW: {routeTableHasIgwOrNat ? 'Có' : 'Thiếu'}
            </button>

            <button
              type="button"
              onClick={() => setNaclAllowsInbound443((v) => !v)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors',
                naclAllowsInbound443
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
              )}
            >
              NACL Inbound 443: {naclAllowsInbound443 ? 'ALLOW' : 'DENY'}
            </button>

            <button
              type="button"
              onClick={() => setSgAllowsInbound443((v) => !v)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors',
                sgAllowsInbound443
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
              )}
            >
              SG Inbound 443 (Stateful): {sgAllowsInbound443 ? 'ALLOW' : 'DENY'}
            </button>

            <button
              type="button"
              onClick={() => setNaclAllowsOutboundEphemeral((v) => !v)}
              className={cn(
                'rounded-lg border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors',
                naclAllowsOutboundEphemeral
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
              )}
            >
              NACL Outbound Ephemeral (1024–65535):{' '}
              {naclAllowsOutboundEphemeral ? 'ALLOW' : 'DENY'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {hops.map((hop) => (
              <div
                key={hop.id}
                className={cn(
                  'rounded-lg border px-3 py-2.5 text-xs font-medium flex items-center justify-between gap-2',
                  hop.passed
                    ? 'border-emerald-500/35 bg-emerald-500/[0.06] text-emerald-800 dark:text-emerald-300'
                    : 'border-rose-500/35 bg-rose-500/[0.08] text-rose-800 dark:text-rose-300'
                )}
              >
                <span className="leading-snug">{hop.label}</span>
                {hop.passed ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                ) : (
                  <XCircle className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                )}
              </div>
            ))}
          </div>

          <div
            className={cn(
              'rounded-lg border px-4 py-3 text-xs leading-relaxed flex items-start justify-between gap-3',
              trace.roundTripSuccess
                ? 'border-emerald-500/35 bg-emerald-500/[0.06] text-slate-800 dark:text-slate-200'
                : 'border-rose-500/40 bg-rose-500/[0.08] text-slate-800 dark:text-slate-200'
            )}
          >
            <div>
              <span className="font-semibold">Chẩn đoán: </span>
              <span>{trace.diagnosis}</span>
            </div>
            <span
              className={cn(
                'font-mono text-[11px] font-bold px-2 py-0.5 rounded shrink-0',
                trace.flowLogAction === 'ACCEPT'
                  ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/20 text-rose-700 dark:text-rose-300'
              )}
            >
              Flow Log: {trace.flowLogAction}
            </span>
          </div>
        </div>
      </div>
    </SurfacePanel>
  );
}

function SystemDesignLab({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [dauK, setDauK] = useState(500);
  const [readRatio, setReadRatio] = useState(90);
  const [cacheHit, setCacheHit] = useState(85);

  const metrics = computeSystemDesignMetrics({
    dailyActiveUsers: dauK * 1000,
    requestsPerUserPerDay: 60,
    readRatioPercent: readRatio,
    cacheHitRatePercent: cacheHit,
    avgPayloadKb: 8,
  });

  return (
    <SurfacePanel className="overflow-hidden">
      <LabHeader
        icon={<Activity className="h-4 w-4" />}
        title={title}
        description={description}
        tag="Capacity Calculator"
      />
      <div className="p-5 space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="sd-dau"
              className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              <span>DAU (Người dùng/ngày)</span>
              <span className="font-mono tabular-nums text-violet-500">
                {dauK.toLocaleString('en-US')}K
              </span>
            </label>
            <input
              id="sd-dau"
              type="range"
              min={50}
              max={5000}
              step={50}
              value={dauK}
              onChange={(e) => setDauK(Number(e.target.value))}
              className="w-full accent-violet-500 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="sd-read"
              className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              <span>Tỉ lệ Đọc (Read %)</span>
              <span className="font-mono tabular-nums text-violet-500">
                {readRatio}%
              </span>
            </label>
            <input
              id="sd-read"
              type="range"
              min={50}
              max={98}
              step={2}
              value={readRatio}
              onChange={(e) => setReadRatio(Number(e.target.value))}
              className="w-full accent-violet-500 cursor-pointer"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="sd-cache"
              className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              <span>Redis Cache Hit Rate</span>
              <span className="font-mono tabular-nums text-emerald-500">
                {cacheHit}%
              </span>
            </label>
            <input
              id="sd-cache"
              type="range"
              min={0}
              max={98}
              step={2}
              value={cacheHit}
              onChange={(e) => setCacheHit(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums">
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Peak QPS (3x)</div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              {metrics.peakQps.toLocaleString('en-US')}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">DB QPS thực tế</div>
            <div
              className={cn(
                'mt-1 text-lg font-bold',
                metrics.needsShardingOrReadReplicas
                  ? 'text-amber-500'
                  : 'text-emerald-600 dark:text-emerald-400'
              )}
            >
              {metrics.totalDbQps.toLocaleString('en-US')}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Băng thông</div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              {metrics.bandwidthMbps} Mbps
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">App Instances</div>
            <div className="mt-1 text-lg font-bold text-violet-600 dark:text-violet-400">
              {metrics.recommendedAppServers} nodes
            </div>
          </div>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400">
          {metrics.needsShardingOrReadReplicas
            ? 'Cảnh báo tải DB > 4.000 QPS: nên tăng Cache Hit Rate, bổ sung Read Replicas hoặc tách hàng đợi ghi bất đồng bộ.'
            : 'Tải Database nằm trong ngưỡng an toàn của một cụm PostgreSQL Primary kết hợp Redis Cache.'}
        </p>
      </div>
    </SurfacePanel>
  );
}

function SystemDesignResilienceLab({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [failureRate, setFailureRate] = useState(70);
  const [hasTimeout, setHasTimeout] = useState(true);
  const [hasExponentialBackoffJitter, setHasExponentialBackoffJitter] =
    useState(true);
  const [hasCircuitBreaker, setHasCircuitBreaker] = useState(true);
  const [hasBulkheadIsolation, setHasBulkheadIsolation] = useState(true);

  const res = computeSystemDesignResilience({
    downstreamFailureRatePct: failureRate,
    hasTimeout,
    hasExponentialBackoffJitter,
    hasCircuitBreaker,
    hasBulkheadIsolation,
  });

  return (
    <SurfacePanel className="overflow-hidden">
      <LabHeader
        icon={<Activity className="h-4 w-4" />}
        title={title}
        description={description}
        tag="Resilience & Fault Isolation"
      />
      <div className="p-5 space-y-5">
        <div className="rounded-xl border border-slate-200 dark:border-[#241E3D] bg-slate-50/70 dark:bg-[#0A0816] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="sd-downstream-failure"
              className="text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              Tỉ lệ lỗi / treo của Payment Service (Downstream):{' '}
              <span className="font-mono text-rose-500">{failureRate}%</span>
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFailureRate(80);
                  setHasTimeout(false);
                  setHasExponentialBackoffJitter(false);
                  setHasCircuitBreaker(false);
                  setHasBulkheadIsolation(false);
                }}
                className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-2.5 py-1 text-[11px] font-semibold text-rose-700 dark:text-rose-300 cursor-pointer"
              >
                Mô phỏng: Sập dây chuyền (Tắt phòng vệ)
              </button>
              <button
                type="button"
                onClick={() => {
                  setFailureRate(80);
                  setHasTimeout(true);
                  setHasExponentialBackoffJitter(true);
                  setHasCircuitBreaker(true);
                  setHasBulkheadIsolation(true);
                }}
                className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 cursor-pointer"
              >
                Bật 4 lớp phòng vệ Senior
              </button>
            </div>
          </div>

          <input
            id="sd-downstream-failure"
            type="range"
            min={0}
            max={100}
            step={10}
            value={failureRate}
            onChange={(e) => setFailureRate(Number(e.target.value))}
            className="w-full accent-rose-500 cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setHasTimeout((v) => !v)}
            className={cn(
              'flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer',
              hasTimeout
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-300'
            )}
          >
            <span>1. Timeout (800ms thay vì treo 30s)</span>
            <span className="font-mono font-bold">
              {hasTimeout ? 'BẬT' : 'TẮT'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setHasExponentialBackoffJitter((v) => !v)}
            className={cn(
              'flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer',
              hasExponentialBackoffJitter
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-300'
            )}
          >
            <span>2. Retry Exponential Backoff + Jitter</span>
            <span className="font-mono font-bold">
              {hasExponentialBackoffJitter ? 'BẬT' : 'TẮT'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setHasCircuitBreaker((v) => !v)}
            className={cn(
              'flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer',
              hasCircuitBreaker
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-300'
            )}
          >
            <span>3. Circuit Breaker (Fast-Fail & Fallback)</span>
            <span className="font-mono font-bold">
              {hasCircuitBreaker ? 'BẬT' : 'TẮT'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setHasBulkheadIsolation((v) => !v)}
            className={cn(
              'flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer',
              hasBulkheadIsolation
                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-300'
            )}
          >
            <span>4. Bulkhead (Cô lập khoang Thread Pool)</span>
            <span className="font-mono font-bold">
              {hasBulkheadIsolation ? 'BẬT' : 'TẮT'}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums">
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Trạng thái Circuit Breaker
            </div>
            <div
              className={cn(
                'mt-1 text-base font-bold',
                res.circuitState === 'OPEN'
                  ? 'text-amber-500'
                  : res.circuitState === 'HALF_OPEN'
                  ? 'text-violet-500'
                  : 'text-emerald-600 dark:text-emerald-400'
              )}
            >
              {res.circuitState}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Độ trễ P99 phản hồi
            </div>
            <div
              className={cn(
                'mt-1 text-base font-bold',
                res.p99ResponseMs > 2000
                  ? 'text-rose-500'
                  : 'text-emerald-600 dark:text-emerald-400'
              )}
            >
              {res.p99ResponseMs.toLocaleString('en-US')} ms
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Thread Pool bị chiếm
            </div>
            <div
              className={cn(
                'mt-1 text-base font-bold',
                res.activeThreadsUsedPct >= 90
                  ? 'text-rose-500'
                  : 'text-slate-900 dark:text-slate-100'
              )}
            >
              {res.activeThreadsUsedPct}%
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              API Xem Sản phẩm (Catalog)
            </div>
            <div
              className={cn(
                'mt-1 text-sm font-bold',
                res.unrelatedCatalogHealthy
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-500'
              )}
            >
              {res.unrelatedCatalogHealthy ? 'SỐNG TỐT (200 OK)' : 'CHẾT CHÙM (503)'}
            </div>
          </div>
        </div>

        <div
          className={cn(
            'rounded-xl border px-4 py-3 text-xs leading-relaxed',
            res.statusLevel === 'healthy'
              ? 'border-emerald-500/35 bg-emerald-500/[0.06] text-slate-800 dark:text-slate-200'
              : res.statusLevel === 'degraded'
              ? 'border-amber-500/40 bg-amber-500/[0.08] text-slate-800 dark:text-slate-200'
              : 'border-rose-500/40 bg-rose-500/[0.08] text-slate-800 dark:text-slate-200'
          )}
        >
          <span className="font-semibold">Chẩn đoán kiến trúc: </span>
          <span>{res.diagnosis}</span>
        </div>
      </div>
    </SurfacePanel>
  );
}

type RerenderPattern = 'state-at-root' | 'push-state-down' | 'composition-children';

interface TreeNodeIdMap {
  AppShell: number;
  SearchInput: number;
  Sidebar: number;
  HeavyChart: number;
}

const RERENDER_PATTERNS: {
  id: RerenderPattern;
  label: string;
  renderedNodes: (keyof TreeNodeIdMap)[];
  wastedPerUpdate: number;
  explanation: string;
}[] = [
  {
    id: 'state-at-root',
    label: 'State ở Root (Chưa tối ưu)',
    renderedNodes: ['AppShell', 'SearchInput', 'Sidebar', 'HeavyChart'],
    wastedPerUpdate: 2,
    explanation:
      'State nằm ở AppShell khiến mỗi lần gõ ô tìm kiếm, React phải duyệt và re-render cả Sidebar lẫn HeavyChart dù props của chúng không đổi.',
  },
  {
    id: 'push-state-down',
    label: 'Đẩy State xuống nút lá',
    renderedNodes: ['SearchInput'],
    wastedPerUpdate: 0,
    explanation:
      'Tách state vào riêng SearchInput giúp giới hạn vùng re-render tại đúng nút lá — AppShell, Sidebar và HeavyChart hoàn toàn không bị đụng tới.',
  },
  {
    id: 'composition-children',
    label: 'Composition (props.children)',
    renderedNodes: ['AppShell', 'SearchInput'],
    wastedPerUpdate: 0,
    explanation:
      'Truyền Sidebar và HeavyChart qua children giúp tham chiếu React Element giữ nguyên giữa các lần render, tránh re-render thừa mà không cần bọc memo khắp nơi.',
  },
];

function ReactRerenderLab({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [pattern, setPattern] = useState<RerenderPattern>('state-at-root');
  const [counts, setCounts] = useState<TreeNodeIdMap>({
    AppShell: 1,
    SearchInput: 1,
    Sidebar: 1,
    HeavyChart: 1,
  });
  const [updates, setUpdates] = useState(0);
  const [wastedRenders, setWastedRenders] = useState(0);
  const [lastRendered, setLastRendered] = useState<(keyof TreeNodeIdMap)[]>([]);

  const activeConfig =
    RERENDER_PATTERNS.find((p) => p.id === pattern) ?? RERENDER_PATTERNS[0];

  const handleSelectPattern = (nextPattern: RerenderPattern) => {
    setPattern(nextPattern);
    setCounts({ AppShell: 1, SearchInput: 1, Sidebar: 1, HeavyChart: 1 });
    setUpdates(0);
    setWastedRenders(0);
    setLastRendered([]);
  };

  const handleTriggerUpdate = () => {
    const targets = activeConfig.renderedNodes;
    setCounts((prev) => ({
      AppShell: prev.AppShell + (targets.includes('AppShell') ? 1 : 0),
      SearchInput: prev.SearchInput + (targets.includes('SearchInput') ? 1 : 0),
      Sidebar: prev.Sidebar + (targets.includes('Sidebar') ? 1 : 0),
      HeavyChart: prev.HeavyChart + (targets.includes('HeavyChart') ? 1 : 0),
    }));
    setUpdates((u) => u + 1);
    setWastedRenders((w) => w + activeConfig.wastedPerUpdate);
    setLastRendered(targets);
  };

  const handleReset = () => {
    setCounts({ AppShell: 1, SearchInput: 1, Sidebar: 1, HeavyChart: 1 });
    setUpdates(0);
    setWastedRenders(0);
    setLastRendered([]);
  };

  const nodes: {
    id: keyof TreeNodeIdMap;
    role: string;
    cost: string;
    heavy?: boolean;
  }[] = [
    { id: 'AppShell', role: 'Khung trang (Root Layout)', cost: '0.4ms' },
    { id: 'SearchInput', role: 'Ô nhập liệu đang thay đổi', cost: '0.3ms' },
    { id: 'Sidebar', role: 'Menu điều hướng tĩnh', cost: '3.2ms', heavy: true },
    {
      id: 'HeavyChart',
      role: 'Biểu đồ 2.000 điểm dữ liệu',
      cost: '18.5ms',
      heavy: true,
    },
  ];

  return (
    <SurfacePanel className="overflow-hidden">
      <LabHeader
        icon={<GitBranch className="h-4 w-4" />}
        title={title}
        description={description}
        tag="Component Tree Profiler"
      />
      <div className="p-5 space-y-5">
        <div className="flex flex-wrap gap-2">
          {RERENDER_PATTERNS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectPattern(item.id)}
              className={cn(
                'rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer transition-colors',
                pattern === item.id
                  ? 'border-violet-500 bg-violet-500/15 text-violet-700 dark:text-violet-300'
                  : 'border-slate-200 dark:border-[#262040] bg-slate-50 dark:bg-[#110D22] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-[#362E59]'
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ModernButton size="sm" onClick={handleTriggerUpdate}>
            <Play className="h-3.5 w-3.5" />
            <span>Cập nhật Input State (+1)</span>
          </ModernButton>
          <ModernButton size="sm" variant="secondary" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </ModernButton>
          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
            Lần gõ: <strong className="text-slate-900 dark:text-slate-100">{updates}</strong> ·
            Re-render thừa:{' '}
            <strong
              className={cn(
                wastedRenders > 0
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              )}
            >
              {wastedRenders}
            </strong>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {nodes.map((node) => {
            const didRender = updates > 0 && lastRendered.includes(node.id);
            const isWasted = didRender && Boolean(node.heavy);
            const isSkipped = updates > 0 && !didRender;

            return (
              <div
                key={node.id}
                className={cn(
                  'rounded-lg border p-3.5 transition-colors',
                  isWasted
                    ? 'border-rose-500/50 bg-rose-500/8'
                    : didRender
                      ? 'border-violet-500/50 bg-violet-500/8'
                      : isSkipped
                        ? 'border-emerald-500/35 bg-emerald-500/5'
                        : 'border-slate-200 dark:border-[#241E3D] bg-slate-50 dark:bg-[#0A0816]'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {`<${node.id} />`}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                    Render: {counts[node.id]} lần
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-600 dark:text-slate-400">
                    {node.role}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                    {node.cost}
                  </span>
                </div>
                <div className="mt-2 font-mono text-[11px]">
                  {updates === 0 ? (
                    <span className="text-slate-500 dark:text-slate-400">
                      Trạng thái: Mount ban đầu
                    </span>
                  ) : isWasted ? (
                    <span className="text-rose-600 dark:text-rose-400 font-semibold">
                      Re-render thừa (tốn CPU)
                    </span>
                  ) : didRender ? (
                    <span className="text-violet-600 dark:text-violet-400 font-semibold">
                      Re-render cần thiết
                    </span>
                  ) : (
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      Skipped (giữ nguyên DOM)
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          {activeConfig.explanation}
        </p>
      </div>
    </SurfacePanel>
  );
}

function ReactStateLab({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [count, setCount] = useState(0);
  const [renderCount, setRenderCount] = useState(1);
  const [lastMode, setLastMode] = useState<'idle' | 'snapshot' | 'functional'>(
    'idle'
  );
  const [queueLines, setQueueLines] = useState<string[]>([
    'Nhấn 1 trong 2 nút phía trên để quan sát hàng đợi cập nhật State trong React 19.',
  ]);

  const runSnapshotTriple = () => {
    const current = count;
    const next = current + 1;
    setCount(next);
    setRenderCount((r) => r + 1);
    setLastMode('snapshot');
    setQueueLines([
      `1. setCount(${current} + 1)  // Đưa giá trị cố định ${next} vào queue`,
      `2. setCount(${current} + 1)  // Snapshot cũ: vẫn đưa ${next} vào queue`,
      `3. setCount(${current} + 1)  // Snapshot cũ: ghi đè lại bằng ${next}`,
      `=> Automatic Batching commit 1 lần: count = ${next} (chỉ tăng +1)`,
    ]);
  };

  const runFunctionalTriple = () => {
    const current = count;
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setRenderCount((r) => r + 1);
    setLastMode('functional');
    setQueueLines([
      `1. setCount(c => c + 1)  // Nhận ${current} -> trả về ${current + 1}`,
      `2. setCount(c => c + 1)  // Nhận ${current + 1} -> trả về ${current + 2}`,
      `3. setCount(c => c + 1)  // Nhận ${current + 2} -> trả về ${current + 3}`,
      `=> Automatic Batching commit 1 lần: count = ${current + 3} (tăng đủ +3)`,
    ]);
  };

  const handleReset = () => {
    setCount(0);
    setRenderCount(1);
    setLastMode('idle');
    setQueueLines([
      'Đã reset count = 0. Hãy thử lại cả hai kiểu gọi setState liên tiếp.',
    ]);
  };

  return (
    <SurfacePanel className="overflow-hidden">
      <LabHeader
        icon={<Cpu className="h-4 w-4" />}
        title={title}
        description={description}
        tag="State Queue & Batching"
      />
      <div className="p-5 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono tabular-nums">
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] bg-slate-50 dark:bg-[#0A0816] p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Giá trị state hiện tại (count)
            </div>
            <div className="mt-1 text-3xl font-bold text-violet-600 dark:text-violet-400">
              {count}
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] bg-slate-50 dark:bg-[#0A0816] p-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Số lần React Commit Render
            </div>
            <div className="mt-1 text-3xl font-bold text-emerald-600 dark:text-emerald-400">
              {renderCount}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <ModernButton size="sm" variant="secondary" onClick={runSnapshotTriple}>
            <Play className="h-3.5 w-3.5 text-amber-500" />
            <span>Chạy setCount(count + 1) × 3</span>
          </ModernButton>
          <ModernButton size="sm" onClick={runFunctionalTriple}>
            <Play className="h-3.5 w-3.5" />
            <span>Chạy setCount(c =&gt; c + 1) × 3</span>
          </ModernButton>
          <ModernButton size="sm" variant="ghost" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </ModernButton>
        </div>

        <pre
          className={cn(
            'rounded-lg border p-4 text-xs font-mono overflow-x-auto leading-relaxed',
            lastMode === 'snapshot'
              ? 'border-amber-500/40 bg-slate-950 text-amber-200'
              : lastMode === 'functional'
                ? 'border-emerald-500/40 bg-slate-950 text-emerald-200'
                : 'border-slate-200 dark:border-[#241E3D] bg-slate-950 text-slate-300'
          )}
        >
          {queueLines.join('\n')}
        </pre>
      </div>
    </SurfacePanel>
  );
}

function NextjsRscLab({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const [clientLeafOnly, setClientLeafOnly] = useState(false);
  const [parallelFetch, setParallelFetch] = useState(false);
  const [streamingSuspense, setStreamingSuspense] = useState(false);

  const metrics = computeNextjsRscMetrics({
    clientLeafOnly,
    parallelFetch,
    streamingSuspense,
  });

  const ratingColor =
    metrics.rating === 'Tối ưu (Good)'
      ? 'text-emerald-600 dark:text-emerald-400 border-emerald-500/35 bg-emerald-500/8'
      : metrics.rating === 'Trung bình (Needs Improvement)'
        ? 'text-amber-600 dark:text-amber-400 border-amber-500/35 bg-amber-500/8'
        : 'text-rose-600 dark:text-rose-400 border-rose-500/35 bg-rose-500/8';

  return (
    <SurfacePanel className="overflow-hidden">
      <LabHeader
        icon={<Layers className="h-4 w-4" />}
        title={title}
        description={description}
        tag="Next.js App Router Lab"
      />
      <div className="p-5 space-y-5">
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setClientLeafOnly((v) => !v)}
            className={cn(
              'rounded-lg border px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors',
              clientLeafOnly
                ? 'border-violet-500 bg-violet-500/15 text-violet-700 dark:text-violet-300'
                : 'border-slate-200 dark:border-[#262040] bg-slate-50 dark:bg-[#110D22] text-slate-700 dark:text-slate-300'
            )}
          >
            Đặt &apos;use client&apos; ở nút lá: {clientLeafOnly ? 'Bật' : 'Tắt (Cả Page)'}
          </button>
          <button
            type="button"
            onClick={() => setParallelFetch((v) => !v)}
            className={cn(
              'rounded-lg border px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors',
              parallelFetch
                ? 'border-emerald-500/45 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                : 'border-slate-200 dark:border-[#262040] bg-slate-50 dark:bg-[#110D22] text-slate-700 dark:text-slate-300'
            )}
          >
            Fetch song song Promise.all: {parallelFetch ? 'Bật' : 'Tắt (Waterfall)'}
          </button>
          <button
            type="button"
            onClick={() => setStreamingSuspense((v) => !v)}
            className={cn(
              'rounded-lg border px-3.5 py-2 text-xs font-medium cursor-pointer transition-colors',
              streamingSuspense
                ? 'border-cyan-500/45 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                : 'border-slate-200 dark:border-[#262040] bg-slate-50 dark:bg-[#110D22] text-slate-700 dark:text-slate-300'
            )}
          >
            Bật Streaming &lt;Suspense&gt;: {streamingSuspense ? 'Bật' : 'Tắt'}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono tabular-nums">
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Client JS Bundle
            </div>
            <div className="mt-1 text-lg font-bold text-violet-600 dark:text-violet-400">
              {metrics.clientBundleKb} KB
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              Server Data Fetch
            </div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              {metrics.fetchTimeMs} ms
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              TTFB
            </div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              {metrics.ttfbMs} ms
            </div>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-[#241E3D] p-3">
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              LCP ước tính
            </div>
            <div className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
              {metrics.lcpMs} ms
            </div>
          </div>
        </div>

        <div
          className={cn(
            'rounded-lg border px-4 py-3 text-xs font-medium flex flex-wrap items-center justify-between gap-2',
            ratingColor
          )}
        >
          <span>Đánh giá Core Web Vitals: {metrics.rating}</span>
          <span className="font-mono tabular-nums">
            {clientLeafOnly && parallelFetch && streamingSuspense
              ? 'Đạt chuẩn Production Enterprise (giảm 73% JS gửi về trình duyệt)'
              : 'Hãy bật đủ 3 kỹ thuật trên để đạt mức Tối ưu (Good).'}
          </span>
        </div>
      </div>
    </SurfacePanel>
  );
}
