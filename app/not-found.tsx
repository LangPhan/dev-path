import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';
import { SurfacePanel } from '@/components/ui/avara-primitives';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-5 py-20">
      <SurfacePanel className="p-8 text-center space-y-5">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/15 text-violet-500 font-mono text-lg font-bold">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Không tìm thấy bài học hoặc đường dẫn này
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Bài học bạn đang tìm có thể đã được chuyển sang chặng mới trong lộ trình Fullstack 6 chặng.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/courses/react-nextjs/lessons/react-about-and-nextjs"
            className="inline-flex items-center gap-2 rounded-lg h-10 px-4 text-sm font-medium bg-violet-600 text-white hover:bg-violet-500 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Về bài học đầu tiên</span>
          </Link>
          <Link
            href="/roadmap"
            className="inline-flex items-center gap-2 rounded-lg h-10 px-4 text-sm font-medium bg-slate-100 text-slate-900 border border-slate-200 hover:bg-slate-200/80 dark:bg-[#141026] dark:text-slate-100 dark:border-[#251F3E] transition-colors"
          >
            <Compass className="h-4 w-4" />
            <span>Xem toàn bộ lộ trình</span>
          </Link>
        </div>
      </SurfacePanel>
    </div>
  );
}
