import React from 'react';
import { ChevronRight } from 'lucide-react';
import { BuilderProfile, Project } from '../types/project';

interface BuilderStoryStripProps {
  builders: BuilderProfile[];
  projects: Project[];
  recruiterMode: boolean;
  onSelectBuilder: (builderId: string) => void;
  onViewAllBuilders: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const BuilderStoryStrip: React.FC<BuilderStoryStripProps> = ({
  builders,
  projects,
  recruiterMode,
  onSelectBuilder,
  onViewAllBuilders,
}) => {
  const buildCounts = new Map<string, number>();
  projects.forEach((p) => {
    buildCounts.set(p.builderId, (buildCounts.get(p.builderId) || 0) + 1);
  });

  const sortedBuilders = [...builders].sort((a, b) => {
    if (recruiterMode && a.openToHire !== b.openToHire) {
      return a.openToHire ? -1 : 1;
    }
    return (buildCounts.get(b.id) || 0) - (buildCounts.get(a.id) || 0);
  });

  return (
    <section
      aria-label="Builder profiles"
      className="rounded-xl border border-[#DBDBDB] bg-white px-4 py-4 sm:px-5"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#737373]">
          <span className="text-[#262626]">Builder Pages</span>
          <span aria-hidden="true">·</span>
          <span>Tap a builder to view their stored past works</span>
        </div>
        <button
          type="button"
          onClick={onViewAllBuilders}
          className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#0095F6] hover:text-[#1877F2] whitespace-nowrap cursor-pointer"
        >
          <span>All Builders</span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex items-start gap-5 overflow-x-auto pb-1">
        {sortedBuilders.map((builder) => {
          const count = buildCounts.get(builder.id) || 0;
          const isDimmed = recruiterMode && !builder.openToHire;

          return (
            <button
              key={builder.id}
              type="button"
              onClick={() => onSelectBuilder(builder.id)}
              className={`group flex w-[76px] shrink-0 flex-col items-center gap-1.5 text-center transition-opacity cursor-pointer focus-visible:outline-none ${
                isDimmed ? 'opacity-45 hover:opacity-100' : ''
              }`}
            >
              <div className="relative">
                <div
                  className={`rounded-full p-[2.5px] transition-transform duration-200 group-hover:scale-105 ${
                    builder.openToHire ? 'ig-story-ring' : 'bg-[#DBDBDB]'
                  }`}
                >
                  <div className="rounded-full bg-white p-[2.5px]">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-full text-sm font-bold text-white ${builder.avatarColor}`}
                      aria-hidden="true"
                    >
                      {getInitials(builder.name)}
                    </div>
                  </div>
                </div>
                <span
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-white bg-[#262626] px-1.5 py-[1px] font-mono text-[9.5px] font-semibold text-white tabular-nums shadow-xs whitespace-nowrap"
                  title={`${count} builds stored`}
                >
                  {count} {count === 1 ? 'build' : 'builds'}
                </span>
              </div>

              <div className="mt-1 w-full">
                <div className="text-xs font-semibold text-[#262626] group-hover:text-[#C13584] truncate transition-colors">
                  {builder.name.split(' ')[0]}
                </div>
                <div className="text-[10.5px] text-[#8E8E8E] truncate">
                  {builder.openToHire ? 'Open to Hire' : `@${builder.handle.split('.')[0]}`}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
