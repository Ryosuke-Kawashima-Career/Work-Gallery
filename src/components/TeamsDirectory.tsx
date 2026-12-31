import React, { useMemo, useState } from 'react';
import { ArrowRight, Building2, Plus, Users } from 'lucide-react';
import { ActivityReport, BuilderTeam, Project, TeamType } from '../types/project';
import { ProjectBanner } from './ProjectBanner';

type DirectoryFilter = 'All' | TeamType;

interface TeamsDirectoryProps {
  teams: BuilderTeam[];
  projects: Project[];
  reports: ActivityReport[];
  searchQuery: string;
  onSelectTeam: (teamId: string) => void;
  onRegisterTeam: (payload: {
    name: string;
    type: TeamType;
    location: string;
    tagline: string;
    leadName: string;
    focusAreas: string[];
  }) => void;
}

function getTeamMonogram(name: string): string {
  const words = name.trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

export const TeamsDirectory: React.FC<TeamsDirectoryProps> = ({
  teams,
  projects,
  reports,
  searchQuery,
  onSelectTeam,
  onRegisterTeam,
}) => {
  const [filter, setFilter] = useState<DirectoryFilter>('All');
  const [showRegister, setShowRegister] = useState(false);

  const [name, setName] = useState('');
  const [type, setType] = useState<TeamType>('University Club');
  const [location, setLocation] = useState('');
  const [tagline, setTagline] = useState('');
  const [leadName, setLeadName] = useState('');
  const [focusInput, setFocusInput] = useState('AI Agents, Hackathons, Open Source');

  const filteredTeams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return teams
      .filter((team) => {
        if (filter !== 'All' && team.type !== filter) return false;
        if (!q) return true;
        const teamBuilds = projects.filter((p) => p.teamId === team.id);
        const haystack = [
          team.name,
          team.handle,
          team.type,
          team.location,
          team.tagline,
          ...team.focusAreas,
          ...teamBuilds.map((b) => b.title),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      })
      .map((team) => {
        const teamBuilds = projects.filter((p) => p.teamId === team.id);
        const teamReports = reports.filter((r) => r.teamId === team.id);
        return { team, teamBuilds, teamReports };
      });
  }, [teams, projects, reports, filter, searchQuery]);

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !tagline.trim()) return;
    const focusAreas = focusInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    onRegisterTeam({
      name: name.trim(),
      type,
      location: location.trim() || 'Campus / Remote',
      tagline: tagline.trim(),
      leadName: leadName.trim() || 'Team Lead',
      focusAreas: focusAreas.length > 0 ? focusAreas : ['Prototyping', 'Hackathons'],
    });
    setName('');
    setLocation('');
    setTagline('');
    setLeadName('');
    setShowRegister(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 border-b border-[#DBDBDB] pb-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1.5">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#262626]">
            Teams &amp; <span className="ig-gradient-text">University Clubs</span>
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-[#555555]">
            Discover student coding clubs and indie builder squads reporting their shipped
            prototypes, demo days, workshops, and semester recaps in one public hub.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowRegister((prev) => !prev)}
          className="ig-gradient-cta inline-flex h-10 items-center gap-1.5 self-start md:self-auto rounded-lg px-4 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Register Club / Team</span>
        </button>
      </section>

      {/* Inline Register New Club / Team Form */}
      {showRegister && (
        <form
          onSubmit={handleRegisterSubmit}
          className="rounded-2xl border border-[#DD2A7B]/30 bg-white p-5 sm:p-6 space-y-4 shadow-xs"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-base font-bold text-[#262626]">
              Register a University Club or Indie Builder Team
            </h2>
            <button
              type="button"
              onClick={() => setShowRegister(false)}
              className="text-xs font-semibold text-[#737373] hover:text-[#262626] cursor-pointer"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Club or Team Name *"
              className="h-10 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:bg-white focus:outline-none"
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value as TeamType)}
              aria-label="Organization type"
              className="h-10 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:bg-white focus:outline-none"
            >
              <option value="University Club">University Club</option>
              <option value="Builder Team">Builder Team</option>
            </select>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Campus or City (e.g. Waterloo)"
              className="h-10 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              required
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="1-line mission / tagline *"
              className="sm:col-span-2 h-10 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:bg-white focus:outline-none"
            />
            <input
              type="text"
              value={leadName}
              onChange={(e) => setLeadName(e.target.value)}
              placeholder="Lead / President Name"
              className="h-10 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="text"
              value={focusInput}
              onChange={(e) => setFocusInput(e.target.value)}
              placeholder="Focus areas (comma-separated)"
              className="h-10 flex-1 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:bg-white focus:outline-none"
            />
            <button
              type="submit"
              className="ig-gradient-cta inline-flex h-10 items-center justify-center rounded-lg px-5 text-sm font-semibold text-white whitespace-nowrap cursor-pointer"
            >
              Create Club / Team Hub
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Filter clubs and teams" className="flex flex-wrap gap-2">
          {(['All', 'University Club', 'Builder Team'] as DirectoryFilter[]).map((tab) => {
            const label =
              tab === 'All'
                ? 'All'
                : tab === 'University Club'
                ? 'University Clubs'
                : 'Builder Teams';
            const isActive = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setFilter(tab)}
                className={`h-9.5 rounded-lg px-4 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#262626] text-white'
                    : 'bg-[#EFEFEF] text-[#262626] hover:bg-[#E2E2E2]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-[#737373] tabular-nums">
          Showing <strong className="font-semibold text-[#262626]">{filteredTeams.length}</strong>{' '}
          {filteredTeams.length === 1 ? 'hub' : 'hubs'}
        </span>
      </div>

      {/* 3-Column Clubs & Teams Grid */}
      {filteredTeams.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTeams.map(({ team, teamBuilds, teamReports }) => (
            <article
              key={team.id}
              onClick={() => onSelectTeam(team.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTeam(team.id);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open ${team.name} hub`}
              className="group flex flex-col rounded-xl border border-[#DBDBDB] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#BDBDBD] hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DD2A7B]"
            >
              <div className="flex items-start gap-3.5">
                <span
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white shadow-xs ${team.accentColor}`}
                  aria-hidden="true"
                >
                  {getTeamMonogram(team.name)}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-lg font-bold text-[#262626] group-hover:text-[#C13584] truncate transition-colors">
                    {team.name}
                  </h2>
                  <div className="text-xs text-[#737373] truncate">
                    {team.type} · {team.location}
                  </div>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[#555555] line-clamp-2">
                {team.tagline}
              </p>

              {/* Focus areas as clean unboxed typography */}
              <div className="mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs font-mono text-[#00376B]">
                {team.focusAreas.slice(0, 3).map((area, i) => (
                  <React.Fragment key={area}>
                    {i > 0 && (
                      <span className="text-[#DBDBDB]" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span>{area}</span>
                  </React.Fragment>
                ))}
              </div>

              {/* Miniature Preview Strip of Team Builds */}
              <div className="mt-4 grid grid-cols-3 gap-1.5">
                {teamBuilds.slice(0, 3).map((build) => (
                  <div
                    key={build.id}
                    className="overflow-hidden rounded-md border border-[#EFEFEF]"
                    title={build.title}
                  >
                    <ProjectBanner
                      variant={build.bannerVariant}
                      title={build.title}
                      techStack={build.techStack}
                      className="!p-1.5"
                    />
                  </div>
                ))}
                {teamBuilds.length < 3 &&
                  Array.from({ length: 3 - teamBuilds.length }).map((_, i) => (
                    <div
                      key={`empty-${i}`}
                      className="aspect-video rounded-md border border-dashed border-[#E5E5E5] bg-[#FAFAFA]"
                    />
                  ))}
              </div>

              {/* Footer Stats */}
              <div className="mt-auto pt-4">
                <div className="flex items-center justify-between border-t border-[#EFEFEF] pt-3 text-xs">
                  <div className="flex items-center gap-2 text-[#737373] tabular-nums">
                    <span className="font-semibold text-[#262626]">
                      {teamBuilds.length} {teamBuilds.length === 1 ? 'build' : 'builds'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {teamReports.length} {teamReports.length === 1 ? 'report' : 'reports'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Users className="h-3 w-3" aria-hidden="true" />
                      {team.members.length}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 font-semibold text-[#0095F6] group-hover:translate-x-0.5 transition-transform">
                    <span>Open Hub</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#DBDBDB] bg-white p-12 text-center">
          <Building2 className="mx-auto h-8 w-8 text-[#8E8E8E]" aria-hidden="true" />
          <h3 className="mt-3 font-display text-base font-bold text-[#262626]">
            No clubs or teams match your filter
          </h3>
          <p className="mt-1 text-sm text-[#737373]">
            Register your university club or builder team to start tracking builds and activities.
          </p>
        </div>
      )}
    </div>
  );
};
