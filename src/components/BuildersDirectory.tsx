import React from 'react';
import { ArrowLeft, ArrowRight, Briefcase, Heart, Layers } from 'lucide-react';
import { BuilderProfile, Project } from '../types/project';
import { ProjectBanner } from './ProjectBanner';

interface BuildersDirectoryProps {
  builders: BuilderProfile[];
  projects: Project[];
  recruiterMode: boolean;
  searchQuery: string;
  onSelectBuilder: (builderId: string) => void;
  onBackToExplore: () => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const BuildersDirectory: React.FC<BuildersDirectoryProps> = ({
  builders,
  projects,
  recruiterMode,
  searchQuery,
  onSelectBuilder,
  onBackToExplore,
}) => {
  const query = searchQuery.trim().toLowerCase();

  const enrichedBuilders = builders
    .map((builder) => {
      const works = projects
        .filter((p) => p.builderId === builder.id)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      const totalLikes = works.reduce((sum, p) => sum + p.upvotes, 0);
      return { builder, works, totalLikes };
    })
    .filter(({ builder, works }) => {
      if (!query) return true;
      const haystack = [
        builder.name,
        builder.handle,
        builder.role,
        builder.bio,
        ...works.flatMap((w) => [w.title, w.hackathon, ...w.techStack]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    })
    .sort((a, b) => {
      if (recruiterMode && a.builder.openToHire !== b.builder.openToHire) {
        return a.builder.openToHire ? -1 : 1;
      }
      return b.works.length - a.works.length || b.totalLikes - a.totalLikes;
    });

  return (
    <div className="space-y-7">
      <div className="flex flex-col gap-4 border-b border-[#DBDBDB] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onBackToExplore}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0095F6] hover:text-[#1877F2] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Explore Gallery</span>
          </button>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#262626]">
            Builder Pages <span className="ig-gradient-text">&amp; Archives</span>
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#555555]">
            Every student and indie maker gets a permanent portfolio page on Crafty to archive
            their past hackathon builds, weekend prototypes, and live demos.
          </p>
        </div>

        <div className="text-sm text-[#737373] tabular-nums shrink-0">
          <strong className="font-bold text-[#262626]">{enrichedBuilders.length}</strong>{' '}
          {enrichedBuilders.length === 1 ? 'builder' : 'builders'}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {enrichedBuilders.map(({ builder, works, totalLikes }) => {
          const isHighlight = recruiterMode && builder.openToHire;
          const isDimmed = recruiterMode && !builder.openToHire;

          return (
            <article
              key={builder.id}
              onClick={() => onSelectBuilder(builder.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectBuilder(builder.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open ${builder.name}'s builder page`}
              className={`group flex flex-col overflow-hidden rounded-xl bg-white p-5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B] ${
                isHighlight
                  ? 'border border-[#DD2A7B]/70 ring-2 ring-[#DD2A7B]/20 shadow-md hover:-translate-y-0.5'
                  : 'border border-[#DBDBDB] hover:-translate-y-0.5 hover:border-[#BDBDBD] hover:shadow-md'
              } ${isDimmed ? 'opacity-55 hover:opacity-100' : ''}`}
            >
              {/* Header: Avatar + Name + Open to Hire */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`shrink-0 rounded-full p-[2.5px] ${
                      builder.openToHire ? 'ig-story-ring' : 'bg-[#DBDBDB]'
                    }`}
                  >
                    <div className="rounded-full bg-white p-[2px]">
                      <div
                        className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white ${builder.avatarColor}`}
                        aria-hidden="true"
                      >
                        {getInitials(builder.name)}
                      </div>
                    </div>
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-base font-bold text-[#262626] group-hover:text-[#C13584] truncate transition-colors">
                      {builder.name}
                    </h2>
                    <div className="font-mono text-xs text-[#737373] truncate">
                      @{builder.handle}
                    </div>
                    <div className="text-xs text-[#8E8E8E] truncate mt-0.5">
                      {builder.role}
                    </div>
                  </div>
                </div>

                {builder.openToHire && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[10.5px] font-semibold text-emerald-700 whitespace-nowrap shrink-0">
                    <Briefcase className="h-2.5 w-2.5" aria-hidden="true" />
                    <span>Open to Hire</span>
                  </span>
                )}
              </div>

              {/* Bio */}
              <p className="mt-3.5 text-sm text-[#555555] leading-relaxed line-clamp-2">
                {builder.bio}
              </p>

              {/* Mini Preview Grid of Stored Past Works */}
              <div className="mt-4 grid grid-cols-3 gap-1.5">
                {works.slice(0, 3).map((work) => (
                  <div
                    key={work.id}
                    className="overflow-hidden rounded-md border border-[#EFEFEF]"
                    title={work.title}
                  >
                    <ProjectBanner
                      variant={work.bannerVariant}
                      title={work.title}
                      techStack={work.techStack}
                      className="!p-1.5 scale-100"
                    />
                  </div>
                ))}
                {works.length < 3 &&
                  Array.from({ length: 3 - works.length }).map((_, i) => (
                    <div
                      key={`slot-${i}`}
                      className="aspect-video rounded-md border border-dashed border-[#E5E5E5] bg-[#FAFAFA]"
                    />
                  ))}
              </div>

              {/* Footer Stats + CTA */}
              <div className="mt-auto pt-4">
                <div className="flex items-center justify-between border-t border-[#EFEFEF] pt-3 text-xs">
                  <div className="flex items-center gap-3 text-[#737373] tabular-nums">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#262626]">
                      <Layers className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
                      {works.length} {works.length === 1 ? 'build' : 'builds'}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Heart className="h-3.5 w-3.5 text-[#FF3040]" aria-hidden="true" />
                      {totalLikes}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 font-semibold text-[#0095F6] group-hover:translate-x-0.5 transition-transform">
                    <span>Open Page</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
