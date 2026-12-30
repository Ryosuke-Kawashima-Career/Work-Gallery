import React from 'react';
import { Briefcase, Plus, Search, X } from 'lucide-react';

export type NavSection = 'explore' | 'builders' | 'profile' | 'organizers';

interface NavbarProps {
  activeSection: NavSection;
  onNavigateExplore: () => void;
  onNavigateBuilders: () => void;
  onNavigateOrganizers: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  recruiterMode: boolean;
  onToggleRecruiterMode: () => void;
  onOpenSubmitModal: () => void;
  openToHireCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigateExplore,
  onNavigateBuilders,
  onNavigateOrganizers,
  searchQuery,
  onSearchChange,
  recruiterMode,
  onToggleRecruiterMode,
  onOpenSubmitModal,
  openToHireCount,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-[#DBDBDB] bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4 lg:gap-6">
          {/* Brand Logo + Tagline */}
          <div className="flex items-center gap-6 shrink-0">
            <a
              href="#explore"
              onClick={(e) => {
                e.preventDefault();
                onNavigateExplore();
              }}
              className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B] rounded-lg"
            >
              <div className="ig-gradient flex h-9 w-9 items-center justify-center rounded-[11px] text-white shadow-xs">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-logo text-[29px] leading-[0.95] tracking-normal text-[#262626] whitespace-nowrap">
                  Crafty
                </span>
                <span className="hidden xl:inline-block text-[11px] font-medium text-[#737373] mt-0.5 whitespace-nowrap">
                  Shipped by vibe. Discovered by teams.
                </span>
              </div>
            </a>

            {/* Clean Navigation Links */}
            <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-5">
              <button
                type="button"
                onClick={onNavigateExplore}
                className={`text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeSection === 'explore'
                    ? 'text-[#262626]'
                    : 'text-[#8E8E8E] hover:text-[#262626]'
                }`}
              >
                Explore
              </button>
              <button
                type="button"
                onClick={onNavigateBuilders}
                className={`text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeSection === 'builders' || activeSection === 'profile'
                    ? 'text-[#262626]'
                    : 'text-[#8E8E8E] hover:text-[#262626]'
                }`}
              >
                Builders
              </button>
              <button
                type="button"
                onClick={onNavigateOrganizers}
                className={`text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  activeSection === 'organizers'
                    ? 'text-[#262626]'
                    : 'text-[#8E8E8E] hover:text-[#262626]'
                }`}
              >
                Organizers
              </button>
            </nav>
          </div>

          {/* Instagram-style Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md">
            <div className="relative w-full">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8E8E]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search projects, builders, tech stack, or hackathons..."
                aria-label="Search projects and builders"
                className="h-9.5 w-full rounded-lg border border-transparent bg-[#EFEFEF] pl-10 pr-9 text-sm text-[#262626] placeholder:text-[#8E8E8E] transition-colors hover:bg-[#E8E8E8] focus:border-[#DBDBDB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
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

          {/* Right Actions: Recruiter Mode + Submit Build */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              role="switch"
              aria-checked={recruiterMode}
              onClick={onToggleRecruiterMode}
              title="Highlight builders open to internships and full-time roles"
              className={`inline-flex h-9.5 items-center gap-2 rounded-lg border px-2.5 sm:px-3 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B] focus-visible:ring-offset-1 ${
                recruiterMode
                  ? 'border-[#DD2A7B]/40 bg-gradient-to-r from-[#FFF5F8] to-[#F8F3FF] text-[#C13584]'
                  : 'border-[#DBDBDB] bg-white text-[#262626] hover:bg-[#FAFAFA]'
              }`}
            >
              <Briefcase
                className={`h-4 w-4 shrink-0 ${
                  recruiterMode ? 'text-[#DD2A7B]' : 'text-[#737373]'
                }`}
                aria-hidden="true"
              />
              <span className="hidden lg:inline">Recruiter Mode</span>
              <span className="lg:hidden">Recruiter</span>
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
              <span className="sr-only">
                ({openToHireCount} builders open to hire)
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenSubmitModal}
              className="ig-gradient-cta inline-flex h-9.5 items-center gap-1.5 rounded-lg px-3 sm:px-4 text-xs sm:text-sm font-semibold text-white shadow-xs transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B] focus-visible:ring-offset-1"
            >
              <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Submit Build</span>
            </button>
          </div>
        </div>

        {/* Mobile Nav & Search Row */}
        <div className="flex items-center gap-2 pb-3 md:hidden">
          <div className="flex sm:hidden items-center rounded-lg bg-[#EFEFEF] p-0.5 shrink-0">
            <button
              type="button"
              onClick={onNavigateExplore}
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                activeSection === 'explore' ? 'bg-white text-[#262626] shadow-xs' : 'text-[#737373]'
              }`}
            >
              Explore
            </button>
            <button
              type="button"
              onClick={onNavigateBuilders}
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                activeSection === 'builders' || activeSection === 'profile'
                  ? 'bg-white text-[#262626] shadow-xs'
                  : 'text-[#737373]'
              }`}
            >
              Builders
            </button>
            <button
              type="button"
              onClick={onNavigateOrganizers}
              className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                activeSection === 'organizers'
                  ? 'bg-white text-[#262626] shadow-xs'
                  : 'text-[#737373]'
              }`}
            >
              Events
            </button>
          </div>

          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8E8E8E]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search builds or builders..."
              aria-label="Search projects"
              className="h-9.5 w-full rounded-lg border border-transparent bg-[#EFEFEF] pl-9 pr-8 text-sm text-[#262626] placeholder:text-[#8E8E8E] focus:border-[#DBDBDB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#DD2A7B]/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full bg-[#C7C7C7] p-0.5 text-white"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
