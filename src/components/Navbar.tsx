import React from 'react';
import { Briefcase, Menu, Plus, Search, X } from 'lucide-react';
import { CraftyLogo } from './CraftyLogo';

export type NavSection =
  | 'explore'
  | 'builders'
  | 'profile'
  | 'teams'
  | 'team'
  | 'organizers'
  | 'project';

interface NavbarProps {
  activeSection: NavSection;
  pendingReviewCount: number;
  onNavigateExplore: () => void;
  onNavigateBuilders: () => void;
  onNavigateTeams: () => void;
  onNavigateOrganizers: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  recruiterMode: boolean;
  onToggleRecruiterMode: () => void;
  onOpenSubmitModal: () => void;
  onOpenMobileMenu: () => void;
  openToHireCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  pendingReviewCount,
  onNavigateExplore,
  onNavigateBuilders,
  onNavigateTeams,
  onNavigateOrganizers,
  searchQuery,
  onSearchChange,
  recruiterMode,
  onToggleRecruiterMode,
  onOpenSubmitModal,
  onOpenMobileMenu,
  openToHireCount,
}) => {
  const navItems = [
    {
      id: 'explore',
      label: 'Explore',
      isActive: activeSection === 'explore' || activeSection === 'project',
      onClick: onNavigateExplore,
    },
    {
      id: 'builders',
      label: 'Builders',
      isActive: activeSection === 'builders' || activeSection === 'profile',
      onClick: onNavigateBuilders,
    },
    {
      id: 'teams',
      label: 'Teams & Clubs',
      isActive: activeSection === 'teams' || activeSection === 'team',
      onClick: onNavigateTeams,
    },
    {
      id: 'organizers',
      label: 'Organizers',
      isActive: activeSection === 'organizers',
      onClick: onNavigateOrganizers,
      count: pendingReviewCount > 0 ? pendingReviewCount : undefined,
    },
  ];

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-[#DBDBDB] bg-white/95 backdrop-blur-md">
      {/* Desktop 3-Zone Top Bar (>= lg) */}
      <div className="hidden lg:flex h-full items-center justify-between gap-3 xl:gap-6 px-4 xl:px-8">
        {/* Zone 1 (Left): Single-line Primary Navigation Tabs with active bottom indicator */}
        <nav
          aria-label="Primary navigation"
          className="flex h-full items-center gap-3.5 xl:gap-6 shrink-0"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              aria-current={item.isActive ? 'page' : undefined}
              className={`relative flex h-full items-center gap-1.5 text-[13px] xl:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none ${
                item.isActive
                  ? 'text-[#262626]'
                  : 'text-[#737373] hover:text-[#262626]'
              }`}
            >
              <span>{item.label}</span>
              {item.count !== undefined && (
                <span className="font-mono text-[11px] font-semibold text-[#C25500] tabular-nums">
                  {item.count}
                </span>
              )}
              {item.isActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-[#262626] rounded-full"
                />
              )}
            </button>
          ))}
        </nav>

        {/* Zone 2 (Center): Global Search Input */}
        <div className="flex-1 max-w-xl min-w-[110px] xl:min-w-[200px]">
          <div className="relative w-full">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8E8E]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search builds, builders, clubs, tech stack, or hackathons..."
              aria-label="Search builds, builders, clubs, tech stack, or hackathons"
              className="h-9.5 w-full rounded-lg border border-transparent bg-[#EFEFEF] pl-9 pr-8 text-[13px] xl:text-sm text-[#262626] placeholder:text-[#8E8E8E] transition-colors hover:bg-[#E8E8E8] focus:border-[#DBDBDB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full bg-[#C7C7C7] p-0.5 text-white hover:bg-[#8E8E8E] transition-colors cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>

        {/* Zone 3 (Right): Compact Recruiter Mode Toggle + Primary Submit Build CTA */}
        <div className="flex items-center gap-2 xl:gap-3 shrink-0">
          <button
            type="button"
            role="switch"
            aria-checked={recruiterMode}
            onClick={onToggleRecruiterMode}
            title="Highlight builders open to internships and full-time roles"
            className={`inline-flex h-9.5 items-center gap-1.5 xl:gap-2 rounded-lg border px-2.5 xl:px-3 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B] focus-visible:ring-offset-1 ${
              recruiterMode
                ? 'border-[#DD2A7B]/40 bg-gradient-to-r from-[#FFF5F8] to-[#F8F3FF] text-[#C13584]'
                : 'border-[#DBDBDB] bg-white text-[#262626] hover:bg-[#FAFAFA]'
            }`}
          >
            <Briefcase
              className={`h-3.5 w-3.5 shrink-0 ${
                recruiterMode ? 'text-[#DD2A7B]' : 'text-[#737373]'
              }`}
              aria-hidden="true"
            />
            <span className="hidden xl:inline">Recruiter Mode</span>
            <span className="xl:hidden">Recruiter</span>
            <span
              aria-hidden="true"
              className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                recruiterMode ? 'ig-gradient-cta' : 'bg-[#DBDBDB]'
              }`}
            >
              <span
                className={`inline-block h-3 w-3 transform rounded-full bg-white shadow-xs transition-transform ${
                  recruiterMode ? 'translate-x-3.5' : 'translate-x-0.5'
                }`}
              />
            </span>
            <span className="sr-only">({openToHireCount} builders open to hire)</span>
          </button>

          <button
            type="button"
            onClick={onOpenSubmitModal}
            className="ig-gradient-cta inline-flex h-9.5 items-center gap-1.5 rounded-lg px-3 xl:px-4 text-[13px] xl:text-sm font-semibold text-white shadow-xs transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B] focus-visible:ring-offset-1"
          >
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden xl:inline">Submit Build</span>
            <span className="xl:hidden">Submit</span>
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Compact Single-Row Top Bar (< lg) */}
      <div className="flex lg:hidden h-full items-center gap-2.5 px-3 sm:px-5">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation and filters menu"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DBDBDB] bg-white text-[#262626] hover:bg-[#EFEFEF] cursor-pointer"
        >
          <Menu className="h-5 w-5" />
        </button>

        <a
          href="#explore"
          onClick={(e) => {
            e.preventDefault();
            onNavigateExplore();
          }}
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B] rounded-lg"
        >
          <CraftyLogo size="sm" />
        </a>

        <div className="relative flex-1 min-w-0">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#8E8E8E]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search..."
            aria-label="Search builds, builders, or clubs"
            className="h-9.5 w-full rounded-lg border border-transparent bg-[#EFEFEF] pl-8.5 pr-7 text-sm text-[#262626] placeholder:text-[#8E8E8E] focus:border-[#DBDBDB] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-[#C7C7C7] p-0.5 text-white"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onOpenSubmitModal}
          className="ig-gradient-cta inline-flex h-9.5 items-center gap-1 rounded-lg px-3 text-xs sm:text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Submit Build</span>
          <span className="sm:hidden">Submit</span>
        </button>
      </div>
    </header>
  );
};
