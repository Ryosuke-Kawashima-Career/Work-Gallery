import React from 'react';
import { ArrowUpDown, Briefcase, Check, X } from 'lucide-react';
import { CATEGORIES } from '../data/mockProjects';
import { FilterCategory, SortOption } from '../types/project';
import { DiscoveryMode } from './Sidebar';

interface FilterBarProps {
  selectedCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
  openToHireOnly: boolean;
  onToggleOpenToHireOnly: () => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  recruiterMode: boolean;
  visibleCount: number;
  openToHireCount: number;
  activeHackathon?: string | null;
  discoveryMode?: DiscoveryMode;
  onClearSidebarFilters?: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategory,
  onSelectCategory,
  openToHireOnly,
  onToggleOpenToHireOnly,
  sortBy,
  onSortChange,
  recruiterMode,
  visibleCount,
  openToHireCount,
  activeHackathon,
  discoveryMode = 'all',
  onClearSidebarFilters,
}) => {
  const hasSidebarFilter = Boolean(activeHackathon) || discoveryMode === 'liked';
  return (
    <section aria-label="Gallery filters" className="space-y-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Instagram Explore-Style Category Pills */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`h-9.5 rounded-lg px-4 text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B] ${
                  isActive
                    ? 'bg-[#262626] text-white'
                    : 'bg-[#EFEFEF] text-[#262626] hover:bg-[#E2E2E2]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Right Filter Controls: Open to Hire Toggle + Sort */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            aria-pressed={openToHireOnly}
            onClick={onToggleOpenToHireOnly}
            className={`inline-flex h-9.5 items-center gap-2 rounded-lg border px-4 text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0095F6] ${
              openToHireOnly
                ? 'border-[#0095F6] bg-[#0095F6] text-white'
                : 'border-[#DBDBDB] bg-white text-[#262626] hover:border-[#0095F6]/50 hover:text-[#0095F6]'
            }`}
          >
            {openToHireOnly ? (
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Briefcase className="h-3.5 w-3.5 shrink-0 text-[#0095F6]" aria-hidden="true" />
            )}
            <span>Open to Hire Only</span>
          </button>

          <div className="relative inline-flex items-center">
            <ArrowUpDown
              className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#737373]"
              aria-hidden="true"
            />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              aria-label="Sort projects"
              className="h-9.5 appearance-none rounded-lg border border-[#DBDBDB] bg-white pl-8 pr-8 text-sm font-medium text-[#262626] transition-colors hover:border-[#A8A8A8] focus:border-[#DD2A7B] focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20 cursor-pointer"
            >
              <option value="trending">Trending</option>
              <option value="most-upvoted">Most Liked</option>
              <option value="newest">Newest Shipped</option>
            </select>
            <svg
              className="pointer-events-none absolute right-3 h-3.5 w-3.5 text-[#737373]"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Contextual Recruiter Mode Strip */}
      {recruiterMode && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-[#DD2A7B]/25 bg-gradient-to-r from-[#FFF8EE] via-[#FFF2F7] to-[#F7F2FF] px-4 py-3 text-sm text-[#262626]">
          <div className="flex items-center gap-2.5">
            <span className="ig-gradient flex h-6 w-6 items-center justify-center rounded-full text-white shrink-0">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <p>
              <span className="font-semibold">Recruiter Mode active.</span>{' '}
              <span className="text-[#555555]">
                Highlighting{' '}
                <span className="font-semibold text-[#C13584] tabular-nums">
                  {openToHireCount}
                </span>{' '}
                {openToHireCount === 1 ? 'builder' : 'builders'} open to internships and full-time
                roles. Click any card to request contact directly.
              </span>
            </p>
          </div>
          {!openToHireOnly && (
            <button
              type="button"
              onClick={onToggleOpenToHireOnly}
              className="self-start sm:self-auto text-xs font-semibold text-[#0095F6] hover:text-[#1877F2] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Show Open to Hire only
            </button>
          )}
        </div>
      )}

      {/* Subtle Gallery Results & Active Context Line */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#737373]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="tabular-nums">
            Showing <strong className="font-semibold text-[#262626]">{visibleCount}</strong>{' '}
            {visibleCount === 1 ? 'build' : 'builds'}
          </span>
          {discoveryMode === 'liked' && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#FF3040]">Liked Builds</span>
            </>
          )}
          {activeHackathon && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#C13584]">{activeHackathon}</span>
            </>
          )}
          {hasSidebarFilter && onClearSidebarFilters && (
            <button
              type="button"
              onClick={onClearSidebarFilters}
              className="inline-flex items-center gap-1 ml-1 font-semibold text-[#0095F6] hover:text-[#1877F2] cursor-pointer"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
        <span className="hidden sm:inline">
          Open any build for Product Studio, feedback, build log, and recruiter contact
        </span>
      </div>
    </section>
  );
};
