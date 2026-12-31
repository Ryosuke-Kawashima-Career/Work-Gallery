import React, { useEffect } from 'react';
import {
  Briefcase,
  Building2,
  Compass,
  Heart,
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import {
  BuilderTeam,
  FilterCategory,
  OrganizerEvent,
  Project,
  ProjectCategory,
} from '../types/project';
import { CraftyLogo } from './CraftyLogo';
import { NavSection } from './Navbar';

export type DiscoveryMode = 'all' | 'liked';

const TRACK_CATEGORIES: ProjectCategory[] = [
  'AI Agents',
  'Hackathon Winners',
  'Developer Tools',
  'Fun & Games',
];

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  activeSection: NavSection;
  discoveryMode: DiscoveryMode;
  selectedHackathon: string | null;
  selectedCategory: FilterCategory;
  openToHireOnly: boolean;
  recruiterMode: boolean;
  pendingReviewCount: number;
  openToHireBuilderCount: number;
  contactedCount: number;
  publishedProjects: Project[];
  upvotedIds: string[];
  events: OrganizerEvent[];
  teams: BuilderTeam[];
  activeTeamId: string | null;
  onSelectDiscoveryMode: (mode: DiscoveryMode) => void;
  onSelectHackathon: (eventName: string | null) => void;
  onSelectCategory: (category: FilterCategory) => void;
  onClearFilters: () => void;
  onToggleOpenToHireOnly: () => void;
  onToggleRecruiterMode: () => void;
  onNavigateExplore: () => void;
  onNavigateBuilders: () => void;
  onNavigateTeams: () => void;
  onNavigateTeam: (teamId: string) => void;
  onNavigateOrganizers: () => void;
}

function getTeamMonogram(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export const Sidebar: React.FC<SidebarProps> = ({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  activeSection,
  discoveryMode,
  selectedHackathon,
  selectedCategory,
  openToHireOnly,
  recruiterMode,
  pendingReviewCount,
  openToHireBuilderCount,
  contactedCount,
  publishedProjects,
  upvotedIds,
  events,
  teams,
  activeTeamId,
  onSelectDiscoveryMode,
  onSelectHackathon,
  onSelectCategory,
  onClearFilters,
  onToggleOpenToHireOnly,
  onToggleRecruiterMode,
  onNavigateExplore,
  onNavigateBuilders,
  onNavigateTeams,
  onNavigateTeam,
  onNavigateOrganizers,
}) => {
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen, onCloseMobile]);

  const galleryBuilds = publishedProjects.filter((p) => !p.isPastArchive);
  const likedCount = publishedProjects.filter((p) => upvotedIds.includes(p.id)).length;
  const hasActiveTrackOrEvent = selectedCategory !== 'All' || Boolean(selectedHackathon);

  const countForHackathon = (eventName: string) =>
    publishedProjects.filter(
      (p) => p.hackathon.toLowerCase() === eventName.toLowerCase()
    ).length;

  const countForTrack = (category: ProjectCategory) =>
    galleryBuilds.filter((p) => p.category === category).length;

  const renderDiscoveryContent = (isCompactRail: boolean, closeOnAction: boolean) => {
    const wrap = (fn: () => void) => () => {
      fn();
      if (closeOnAction) onCloseMobile();
    };

    if (isCompactRail) {
      return (
        <div className="flex flex-1 flex-col items-center gap-2 py-4 px-2 overflow-y-auto">
          <button
            type="button"
            onClick={wrap(() => onSelectDiscoveryMode('all'))}
            title={`All Builds (${galleryBuilds.length})`}
            aria-label="All Builds"
            className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors cursor-pointer ${
              activeSection === 'explore' && discoveryMode === 'all' && !selectedHackathon
                ? 'bg-[#EFEFEF] text-[#262626]'
                : 'text-[#737373] hover:bg-[#FAFAFA] hover:text-[#262626]'
            }`}
          >
            <Compass className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={wrap(() => onSelectDiscoveryMode('liked'))}
            title={`Liked Builds (${likedCount})`}
            aria-label="Liked Builds"
            className={`relative flex h-10 w-10 items-center justify-center rounded-lg transition-colors cursor-pointer ${
              activeSection === 'explore' && discoveryMode === 'liked'
                ? 'bg-[#FFF0F1] text-[#FF3040]'
                : 'text-[#737373] hover:bg-[#FAFAFA] hover:text-[#262626]'
            }`}
          >
            <Heart className="h-5 w-5" />
            {likedCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 rounded-full bg-[#262626] px-1 text-[9px] font-bold text-white tabular-nums">
                {likedCount}
              </span>
            )}
          </button>

          <div className="my-1 h-px w-8 bg-[#EFEFEF]" />

          <button
            type="button"
            onClick={wrap(onNavigateOrganizers)}
            title="Hackathons & Events"
            aria-label="Hackathons and Events"
            className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors cursor-pointer ${
              Boolean(selectedHackathon)
                ? 'bg-[#DD2A7B]/10 text-[#C13584]'
                : 'text-[#737373] hover:bg-[#FAFAFA] hover:text-[#262626]'
            }`}
          >
            <Trophy className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={wrap(() =>
              onSelectCategory(selectedCategory === 'All' ? 'AI Agents' : 'All')
            )}
            title="Filter Tracks"
            aria-label="Filter Tracks"
            className={`flex h-10 w-10 items-center justify-center rounded-lg transition-colors cursor-pointer ${
              selectedCategory !== 'All'
                ? 'bg-[#EFEFEF] text-[#262626]'
                : 'text-[#737373] hover:bg-[#FAFAFA] hover:text-[#262626]'
            }`}
          >
            <Layers className="h-5 w-5" />
          </button>

          <div className="my-1 h-px w-8 bg-[#EFEFEF]" />

          {teams.slice(0, 4).map((team) => (
            <button
              key={team.id}
              type="button"
              onClick={wrap(() => onNavigateTeam(team.id))}
              title={team.name}
              aria-label={`Open ${team.name}`}
              className={`flex h-9 w-9 items-center justify-center rounded-lg text-[11px] font-bold text-white transition-transform hover:scale-105 cursor-pointer ${
                team.accentColor
              } ${
                activeSection === 'team' && activeTeamId === team.id
                  ? 'ring-2 ring-[#262626] ring-offset-2'
                  : ''
              }`}
            >
              {getTeamMonogram(team.name)}
            </button>
          ))}
        </div>
      );
    }

    return (
      <div className="flex flex-1 flex-col overflow-y-auto px-3.5 py-4 space-y-6">
        {/* Discover */}
        <div className="space-y-1">
          <div className="px-2 pb-1 text-[11px] font-semibold tracking-wide text-[#8E8E8E]">
            Discover
          </div>
          <button
            type="button"
            onClick={wrap(() => onSelectDiscoveryMode('all'))}
            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
              activeSection === 'explore' &&
              discoveryMode === 'all' &&
              !selectedHackathon &&
              selectedCategory === 'All'
                ? 'bg-[#EFEFEF] font-semibold text-[#262626]'
                : 'text-[#555555] hover:bg-[#FAFAFA] hover:text-[#262626]'
            }`}
          >
            <span className="inline-flex items-center gap-2.5 truncate">
              <Compass className="h-4 w-4 shrink-0 text-[#737373]" aria-hidden="true" />
              <span className="truncate">All Builds</span>
            </span>
            <span className="font-mono text-xs text-[#8E8E8E] tabular-nums">
              {galleryBuilds.length}
            </span>
          </button>

          <button
            type="button"
            onClick={wrap(() => onSelectDiscoveryMode('liked'))}
            className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
              activeSection === 'explore' && discoveryMode === 'liked'
                ? 'bg-[#FFF0F1] font-semibold text-[#FF3040]'
                : 'text-[#555555] hover:bg-[#FAFAFA] hover:text-[#262626]'
            }`}
          >
            <span className="inline-flex items-center gap-2.5 truncate">
              <Heart
                className={`h-4 w-4 shrink-0 ${
                  activeSection === 'explore' && discoveryMode === 'liked'
                    ? 'fill-[#FF3040] text-[#FF3040]'
                    : 'text-[#737373]'
                }`}
                aria-hidden="true"
              />
              <span className="truncate">Liked Builds</span>
            </span>
            <span className="font-mono text-xs text-[#8E8E8E] tabular-nums">
              {likedCount}
            </span>
          </button>
        </div>

        {/* Hackathons */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-2 pb-1">
            <span className="text-[11px] font-semibold tracking-wide text-[#8E8E8E]">
              Hackathons
            </span>
            <button
              type="button"
              onClick={wrap(onNavigateOrganizers)}
              className="text-[11px] font-semibold text-[#0095F6] hover:text-[#1877F2] cursor-pointer"
            >
              Manage
            </button>
          </div>
          {events.slice(0, 4).map((evt) => {
            const isSelected =
              activeSection === 'explore' &&
              selectedHackathon?.toLowerCase() === evt.name.toLowerCase();
            const count = countForHackathon(evt.name);
            return (
              <button
                key={evt.id}
                type="button"
                onClick={wrap(() => onSelectHackathon(isSelected ? null : evt.name))}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#EFEFEF] font-semibold text-[#262626]'
                    : 'text-[#555555] hover:bg-[#FAFAFA] hover:text-[#262626]'
                }`}
              >
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-medium text-[#262626]">
                    {evt.name}
                  </div>
                  <div className="text-[11px] text-[#8E8E8E]">
                    {evt.submissionsOpen ? 'Open' : 'Closed'}
                  </div>
                </div>
                <span className="font-mono text-xs text-[#8E8E8E] tabular-nums shrink-0">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tracks */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-2 pb-1">
            <span className="text-[11px] font-semibold tracking-wide text-[#8E8E8E]">
              Tracks
            </span>
            {hasActiveTrackOrEvent && (
              <button
                type="button"
                onClick={wrap(onClearFilters)}
                className="text-[11px] font-semibold text-[#C13584] hover:text-[#DD2A7B] cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
          {TRACK_CATEGORIES.map((category) => {
            const isSelected =
              activeSection === 'explore' && selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={wrap(() =>
                  onSelectCategory(isSelected ? 'All' : category)
                )}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-[13px] transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#EFEFEF] font-semibold text-[#262626]'
                    : 'text-[#555555] hover:bg-[#FAFAFA] hover:text-[#262626]'
                }`}
              >
                <span className="truncate">{category}</span>
                <span className="font-mono text-xs text-[#8E8E8E] tabular-nums">
                  {countForTrack(category)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Clubs & Teams */}
        <div className="space-y-1">
          <div className="flex items-center justify-between px-2 pb-1">
            <span className="text-[11px] font-semibold tracking-wide text-[#8E8E8E]">
              Active Clubs &amp; Teams
            </span>
            <button
              type="button"
              onClick={wrap(onNavigateTeams)}
              className="text-[11px] font-semibold text-[#0095F6] hover:text-[#1877F2] cursor-pointer"
            >
              All
            </button>
          </div>
          {teams.slice(0, 4).map((team) => {
            const isSelected = activeSection === 'team' && activeTeamId === team.id;
            return (
              <button
                key={team.id}
                type="button"
                onClick={wrap(() => onNavigateTeam(team.id))}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#EFEFEF] font-semibold text-[#262626]'
                    : 'text-[#555555] hover:bg-[#FAFAFA] hover:text-[#262626]'
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px] font-bold text-white ${team.accentColor}`}
                  aria-hidden="true"
                >
                  {getTeamMonogram(team.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[13px] font-medium text-[#262626]">
                    {team.name}
                  </div>
                  <div className="truncate text-[10.5px] text-[#8E8E8E]">
                    {team.type}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop Collapsible Left Discovery Sidebar (>= lg) */}
      <aside
        aria-label="Discovery sidebar"
        className={`hidden lg:flex sticky top-0 h-screen shrink-0 flex-col border-r border-[#DBDBDB] bg-white transition-[width] duration-200 ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        {/* Sidebar Header: Brand Lockup + Collapse Toggle */}
        <div
          className={`flex h-16 shrink-0 items-center border-b border-[#DBDBDB] ${
            collapsed ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          <a
            href="#explore"
            onClick={(e) => {
              e.preventDefault();
              onNavigateExplore();
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B] rounded-lg"
          >
            <CraftyLogo compact={collapsed} size="sm" />
          </a>

          {!collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              title="Collapse sidebar"
              aria-label="Collapse discovery sidebar"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#737373] hover:bg-[#EFEFEF] hover:text-[#262626] transition-colors cursor-pointer"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          )}
        </div>

        {collapsed && (
          <div className="flex justify-center border-b border-[#EFEFEF] py-2">
            <button
              type="button"
              onClick={onToggleCollapse}
              title="Expand sidebar"
              aria-label="Expand discovery sidebar"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#737373] hover:bg-[#EFEFEF] hover:text-[#262626] transition-colors cursor-pointer"
            >
              <PanelLeftOpen className="h-4 w-4" />
            </button>
          </div>
        )}

        {renderDiscoveryContent(collapsed, false)}

        {/* Conditional Recruiter Filter Footer (ONLY when Recruiter Mode is ON) */}
        {recruiterMode && (
          <div className="shrink-0 border-t border-[#DBDBDB] bg-gradient-to-r from-[#FFF8EE] via-[#FFF2F7] to-[#F7F2FF] p-3">
            {collapsed ? (
              <button
                type="button"
                onClick={onToggleOpenToHireOnly}
                title={`Filter Open to Hire Only (${openToHireBuilderCount} open · ${contactedCount} contacted)`}
                aria-label="Toggle Open to Hire Only"
                className={`mx-auto flex h-10 w-10 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                  openToHireOnly
                    ? 'bg-[#0095F6] text-white'
                    : 'border border-[#DBDBDB] bg-white text-[#C13584]'
                }`}
              >
                <Briefcase className="h-4 w-4" />
              </button>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[#262626] tabular-nums">
                  <span className="font-semibold">
                    {openToHireBuilderCount} open · {contactedCount} contacted
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onToggleOpenToHireOnly}
                  aria-pressed={openToHireOnly}
                  className={`flex h-8.5 w-full items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    openToHireOnly
                      ? 'bg-[#0095F6] text-white hover:bg-[#1877F2]'
                      : 'border border-[#DBDBDB] bg-white text-[#262626] hover:border-[#0095F6]/50 hover:text-[#0095F6]'
                  }`}
                >
                  <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {openToHireOnly ? 'Showing Open to Hire Only' : 'Filter Open to Hire Only'}
                  </span>
                </button>
              </div>
            )}
          </div>
        )}
      </aside>

      {/* Mobile / Tablet Slide-Over Drawer (< lg) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-black/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation and discovery filters"
          onClick={onCloseMobile}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-[290px] max-w-[85vw] flex-col bg-white shadow-2xl border-r border-[#DBDBDB]"
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#DBDBDB] px-4">
              <CraftyLogo size="sm" />
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#737373] hover:bg-[#EFEFEF] hover:text-[#262626] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Primary Navigation + Recruiter Mode inside Mobile Drawer */}
            <div className="border-b border-[#EFEFEF] px-3.5 py-3 space-y-1">
              <button
                type="button"
                onClick={() => {
                  onNavigateExplore();
                  onCloseMobile();
                }}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-semibold cursor-pointer ${
                  activeSection === 'explore' || activeSection === 'project'
                    ? 'bg-[#EFEFEF] text-[#262626]'
                    : 'text-[#555555] hover:bg-[#FAFAFA]'
                }`}
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Explore</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigateBuilders();
                  onCloseMobile();
                }}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-semibold cursor-pointer ${
                  activeSection === 'builders' || activeSection === 'profile'
                    ? 'bg-[#EFEFEF] text-[#262626]'
                    : 'text-[#555555] hover:bg-[#FAFAFA]'
                }`}
              >
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Builders</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigateTeams();
                  onCloseMobile();
                }}
                className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-semibold cursor-pointer ${
                  activeSection === 'teams' || activeSection === 'team'
                    ? 'bg-[#EFEFEF] text-[#262626]'
                    : 'text-[#555555] hover:bg-[#FAFAFA]'
                }`}
              >
                <Building2 className="h-4 w-4" aria-hidden="true" />
                <span>Teams &amp; Clubs</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onNavigateOrganizers();
                  onCloseMobile();
                }}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-sm font-semibold cursor-pointer ${
                  activeSection === 'organizers'
                    ? 'bg-[#EFEFEF] text-[#262626]'
                    : 'text-[#555555] hover:bg-[#FAFAFA]'
                }`}
              >
                <span className="inline-flex items-center gap-2.5">
                  <Trophy className="h-4 w-4" aria-hidden="true" />
                  <span>Organizers</span>
                </span>
                {pendingReviewCount > 0 && (
                  <span className="font-mono text-xs text-[#C25500] tabular-nums">
                    {pendingReviewCount}
                  </span>
                )}
              </button>

              <div className="pt-2">
                <button
                  type="button"
                  role="switch"
                  aria-checked={recruiterMode}
                  onClick={onToggleRecruiterMode}
                  className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                    recruiterMode
                      ? 'border-[#DD2A7B]/40 bg-[#FFF5F8] text-[#C13584]'
                      : 'border-[#DBDBDB] bg-white text-[#262626]'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Recruiter Mode</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`relative inline-flex h-4 w-7 items-center rounded-full ${
                      recruiterMode ? 'ig-gradient-cta' : 'bg-[#DBDBDB]'
                    }`}
                  >
                    <span
                      className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                        recruiterMode ? 'translate-x-3.5' : 'translate-x-0.5'
                      }`}
                    />
                  </span>
                </button>
              </div>
            </div>

            {renderDiscoveryContent(false, true)}
          </div>
        </div>
      )}
    </>
  );
};
