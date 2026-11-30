'use client';

import React, { useState } from 'react';
import { cn } from '@/lib/utils';

export interface TocHeading {
  id: string;
  title: string;
}

export function SectionMinimap({
  headings,
  activeId,
  onJump,
}: {
  headings: TocHeading[];
  activeId: string;
  onJump: (id: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  if (headings.length === 0) return null;

  return (
    <aside
      aria-label="Mục lục bài học"
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 items-center"
    >
      {/* Expanded floating drawer on hover */}
      {expanded && (
        <div className="mr-3 w-64 max-h-[65vh] overflow-y-auto rounded-xl border border-slate-200 dark:border-[#241E3D] bg-white/95 dark:bg-[#0E0B1C]/95 backdrop-blur-md p-3 space-y-1 shadow-lg">
          <div className="px-2 pb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Mục lục bài học
          </div>
          {headings.map((h) => {
            const isActive = h.id === activeId;
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => onJump(h.id)}
                className={cn(
                  'w-full text-left rounded-md px-2.5 py-1.5 text-xs transition-colors cursor-pointer line-clamp-2',
                  isActive
                    ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300 font-medium'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-white/5'
                )}
              >
                {h.title}
              </button>
            );
          })}
        </div>
      )}

      {/* Sydexa-style vertical tick scrubber */}
      <div className="flex flex-col items-end gap-2 py-2">
        {headings.map((h) => {
          const isActive = h.id === activeId;
          return (
            <button
              key={h.id}
              type="button"
              onClick={() => onJump(h.id)}
              aria-label={`Đi tới mục: ${h.title}`}
              title={h.title}
              className="group py-0.5 pl-3 flex items-center justify-end cursor-pointer"
            >
              <span
                className={cn(
                  'block h-[2px] rounded-full transition-all duration-200',
                  isActive
                    ? 'w-7 bg-violet-500'
                    : 'w-3.5 bg-slate-300 dark:bg-[#2F2752] group-hover:w-5 group-hover:bg-violet-400'
                )}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
