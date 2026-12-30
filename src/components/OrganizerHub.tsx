import React, { useMemo, useState } from 'react';
import {
  Award,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Github,
  Heart,
  LayoutList,
  MapPin,
  MessageSquare,
  Pin,
  Plus,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { EventSubmissionStatus, OrganizerEvent, Project } from '../types/project';
import { ProjectBanner } from './ProjectBanner';
import { ProjectCard } from './ProjectCard';

type ManagementFilter = 'all' | 'pending' | 'published' | 'winners' | 'hidden';
type WorkspaceMode = 'manage' | 'showcase';

const AWARD_OPTIONS = [
  '',
  '1st Place Overall',
  '2nd Place Overall',
  'Best AI Agent',
  'Best Multimodal AI',
  'Best Design & UX',
  'Best Campus Utility',
  "People's Choice",
];

interface OrganizerHubProps {
  events: OrganizerEvent[];
  projects: Project[];
  upvotedIds: string[];
  recruiterMode: boolean;
  onUpdateProjectStatus: (projectId: string, status: EventSubmissionStatus) => void;
  onAssignAward: (projectId: string, awardLabel: string) => void;
  onTogglePinInEvent: (projectId: string) => void;
  onSaveOrganizerNote: (projectId: string, note: string) => void;
  onToggleEventIntake: (eventId: string) => void;
  onCreateEvent: (event: Omit<OrganizerEvent, 'id' | 'inviteSlug'>) => void;
  onOpenSubmitForEvent: (eventName: string) => void;
  onSelectProject: (project: Project) => void;
  onSelectBuilder: (builderId: string) => void;
  onToggleUpvote: (projectId: string) => void;
  onCopyInviteLink: (event: OrganizerEvent) => void;
}

export const OrganizerHub: React.FC<OrganizerHubProps> = ({
  events,
  projects,
  upvotedIds,
  recruiterMode,
  onUpdateProjectStatus,
  onAssignAward,
  onTogglePinInEvent,
  onSaveOrganizerNote,
  onToggleEventIntake,
  onCreateEvent,
  onOpenSubmitForEvent,
  onSelectProject,
  onSelectBuilder,
  onToggleUpvote,
  onCopyInviteLink,
}) => {
  const [selectedEventId, setSelectedEventId] = useState<string>(events[0]?.id ?? '');
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>('manage');
  const [statusFilter, setStatusFilter] = useState<ManagementFilter>('all');

  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [newEventName, setNewEventName] = useState('');
  const [newHostOrg, setNewHostOrg] = useState('');
  const [newDates, setNewDates] = useState('Jan 16–18, 2027');
  const [newLocation, setNewLocation] = useState('Campus / Hybrid');
  const [newPrizePool, setNewPrizePool] = useState('$10,000');

  const activeEvent = useMemo(
    () => events.find((e) => e.id === selectedEventId) ?? events[0],
    [events, selectedEventId]
  );

  const eventProjects = useMemo(() => {
    if (!activeEvent) return [];
    return projects
      .filter((p) => p.hackathon.toLowerCase() === activeEvent.name.toLowerCase())
      .sort((a, b) => {
        if (Boolean(a.pinnedInEvent) !== Boolean(b.pinnedInEvent)) {
          return a.pinnedInEvent ? -1 : 1;
        }
        const statusRank = (s?: EventSubmissionStatus) =>
          s === 'pending' ? 0 : s === 'hidden' ? 2 : 1;
        if (workspaceMode === 'manage' && statusRank(a.eventStatus) !== statusRank(b.eventStatus)) {
          return statusRank(a.eventStatus) - statusRank(b.eventStatus);
        }
        return b.upvotes - a.upvotes;
      });
  }, [projects, activeEvent, workspaceMode]);

  const counts = useMemo(() => {
    const pending = eventProjects.filter((p) => p.eventStatus === 'pending').length;
    const hidden = eventProjects.filter((p) => p.eventStatus === 'hidden').length;
    const published = eventProjects.filter(
      (p) => !p.eventStatus || p.eventStatus === 'published'
    ).length;
    const winners = eventProjects.filter((p) => Boolean(p.awardLabel) || p.isWinner).length;
    const openToHire = new Set(
      eventProjects.filter((p) => p.openToHire).map((p) => p.builderId)
    ).size;
    return { total: eventProjects.length, pending, published, winners, hidden, openToHire };
  }, [eventProjects]);

  const filteredSubmissions = useMemo(() => {
    return eventProjects.filter((project) => {
      const status: EventSubmissionStatus = project.eventStatus ?? 'published';
      if (statusFilter === 'pending') return status === 'pending';
      if (statusFilter === 'published') return status === 'published';
      if (statusFilter === 'hidden') return status === 'hidden';
      if (statusFilter === 'winners') return Boolean(project.awardLabel) || Boolean(project.isWinner);
      return true;
    });
  }, [eventProjects, statusFilter]);

  const publishedShowcaseProjects = useMemo(
    () => eventProjects.filter((p) => !p.eventStatus || p.eventStatus === 'published'),
    [eventProjects]
  );

  const handleCreateEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventName.trim() || !newHostOrg.trim()) return;
    onCreateEvent({
      name: newEventName.trim(),
      hostOrg: newHostOrg.trim(),
      dates: newDates.trim() || 'Upcoming Weekend',
      location: newLocation.trim() || 'Hybrid',
      prizePool: newPrizePool.trim() || '$5,000',
      submissionsOpen: true,
      tracks: ['AI Agents', 'Developer Tools', 'Fun & Games'],
    });
    const createdId = newEventName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    setSelectedEventId(createdId);
    setNewEventName('');
    setNewHostOrg('');
    setShowCreateEvent(false);
  };

  if (!activeEvent) return null;

  return (
    <div className="space-y-7">
      {/* Top Page Intro + Event Switcher */}
      <section className="flex flex-col gap-5 border-b border-[#DBDBDB] pb-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-1.5">
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#262626]">
              Event Organizer <span className="ig-gradient-text">Console</span>
            </h1>
            <p className="max-w-2xl text-sm sm:text-base text-[#555555]">
              Demo how hackathon teams review incoming builds, approve them to the live gallery,
              crown track winners, and share a curated talent showcase with sponsors and recruiters.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowCreateEvent((prev) => !prev)}
            className="inline-flex h-9.5 items-center gap-1.5 self-start md:self-auto rounded-lg border border-[#DBDBDB] bg-white px-3.5 text-sm font-semibold text-[#262626] transition-colors hover:bg-[#EFEFEF] whitespace-nowrap cursor-pointer"
          >
            <Plus className="h-4 w-4 text-[#DD2A7B]" aria-hidden="true" />
            <span>Create Event</span>
          </button>
        </div>

        {/* Inline Create Event Form */}
        {showCreateEvent && (
          <form
            onSubmit={handleCreateEventSubmit}
            className="rounded-xl border border-[#DD2A7B]/30 bg-white p-5 space-y-4 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[#262626]">
                Spin up a new hackathon showcase
              </h2>
              <button
                type="button"
                onClick={() => setShowCreateEvent(false)}
                className="text-xs font-semibold text-[#737373] hover:text-[#262626] cursor-pointer"
              >
                Cancel
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <input
                type="text"
                required
                value={newEventName}
                onChange={(e) => setNewEventName(e.target.value)}
                placeholder="Event Name (e.g. PennApps '27) *"
                className="lg:col-span-2 h-9.5 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                required
                value={newHostOrg}
                onChange={(e) => setNewHostOrg(e.target.value)}
                placeholder="Host Org *"
                className="h-9.5 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={newDates}
                onChange={(e) => setNewDates(e.target.value)}
                placeholder="Dates"
                className="h-9.5 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:bg-white focus:outline-none"
              />
              <input
                type="text"
                value={newPrizePool}
                onChange={(e) => setNewPrizePool(e.target.value)}
                placeholder="Prize Pool"
                className="h-9.5 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:bg-white focus:outline-none"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="ig-gradient-cta inline-flex h-9.5 items-center gap-1.5 rounded-lg px-4 text-sm font-semibold text-white cursor-pointer"
              >
                <span>Create Event Space</span>
              </button>
            </div>
          </form>
        )}

        {/* Event Selector Bar */}
        <div className="flex flex-wrap items-center gap-2">
          {events.map((evt) => {
            const isActive = evt.id === activeEvent.id;
            const pendingCount = projects.filter(
              (p) =>
                p.hackathon.toLowerCase() === evt.name.toLowerCase() &&
                p.eventStatus === 'pending'
            ).length;

            return (
              <button
                key={evt.id}
                type="button"
                onClick={() => {
                  setSelectedEventId(evt.id);
                  setStatusFilter('all');
                }}
                className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#262626] text-white'
                    : 'border border-[#DBDBDB] bg-white text-[#262626] hover:bg-[#EFEFEF]'
                }`}
              >
                <span>{evt.name}</span>
                {pendingCount > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums ${
                      isActive ? 'bg-[#FA7E1E] text-white' : 'bg-[#FFF0E5] text-[#C25500]'
                    }`}
                  >
                    {pendingCount} pending
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Event Command Header Card */}
      <section className="rounded-2xl border border-[#DBDBDB] bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="font-display text-2xl font-extrabold text-[#262626]">
                {activeEvent.name}
              </h2>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  activeEvent.submissionsOpen
                    ? 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                    : 'bg-[#EFEFEF] text-[#737373]'
                }`}
              >
                {activeEvent.submissionsOpen ? 'Intake Open' : 'Intake Closed'}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#737373]">
              <span className="font-semibold text-[#262626]">{activeEvent.hostOrg}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {activeEvent.dates}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {activeEvent.location}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#C13584]">
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                {activeEvent.prizePool} prizes
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleEventIntake(activeEvent.id)}
              className="inline-flex h-9.5 items-center gap-1.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-xs font-semibold text-[#262626] hover:bg-[#FAFAFA] whitespace-nowrap cursor-pointer"
            >
              <span>
                {activeEvent.submissionsOpen ? 'Close Submissions' : 'Reopen Submissions'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onCopyInviteLink(activeEvent)}
              className="inline-flex h-9.5 items-center gap-1.5 rounded-lg border border-[#DBDBDB] bg-[#EFEFEF] px-3 text-xs font-semibold text-[#262626] hover:bg-[#E2E2E2] whitespace-nowrap cursor-pointer"
            >
              <Copy className="h-3.5 w-3.5 text-[#555555]" aria-hidden="true" />
              <span>Copy Submit Link</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenSubmitForEvent(activeEvent.name)}
              className="ig-gradient-cta inline-flex h-9.5 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add Build to Event</span>
            </button>
          </div>
        </div>

        {/* 4-Column Event KPI Strip */}
        <div className="grid grid-cols-2 gap-3 border-t border-[#EFEFEF] pt-5 sm:grid-cols-4">
          <div className="rounded-xl border border-[#EFEFEF] bg-[#FAFAFA] px-4 py-3">
            <div className="text-xs font-medium text-[#737373]">Total Submissions</div>
            <div className="mt-1 font-display text-2xl font-extrabold text-[#262626] tabular-nums">
              {counts.total}
            </div>
          </div>
          <div className="rounded-xl border border-[#EFEFEF] bg-[#FAFAFA] px-4 py-3">
            <div className="text-xs font-medium text-[#737373]">Pending Review</div>
            <div className="mt-1 font-display text-2xl font-extrabold text-[#FA7E1E] tabular-nums">
              {counts.pending}
            </div>
          </div>
          <div className="rounded-xl border border-[#EFEFEF] bg-[#FAFAFA] px-4 py-3">
            <div className="text-xs font-medium text-[#737373]">Published Live</div>
            <div className="mt-1 font-display text-2xl font-extrabold text-emerald-700 tabular-nums">
              {counts.published}
            </div>
          </div>
          <div className="rounded-xl border border-[#EFEFEF] bg-[#FAFAFA] px-4 py-3">
            <div className="text-xs font-medium text-[#737373]">Winners Awarded</div>
            <div className="mt-1 font-display text-2xl font-extrabold text-[#C13584] tabular-nums">
              {counts.winners}
            </div>
          </div>
        </div>
      </section>

      {/* Workspace Mode Switcher: Manage Queue vs Public Showcase Preview */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex rounded-xl border border-[#DBDBDB] bg-white p-1 self-start">
          <button
            type="button"
            onClick={() => setWorkspaceMode('manage')}
            className={`inline-flex h-9 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-all cursor-pointer ${
              workspaceMode === 'manage'
                ? 'bg-[#262626] text-white'
                : 'text-[#737373] hover:text-[#262626]'
            }`}
          >
            <LayoutList className="h-4 w-4" aria-hidden="true" />
            <span>Manage Submissions</span>
          </button>
          <button
            type="button"
            onClick={() => setWorkspaceMode('showcase')}
            className={`inline-flex h-9 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-all cursor-pointer ${
              workspaceMode === 'showcase'
                ? 'bg-[#262626] text-white'
                : 'text-[#737373] hover:text-[#262626]'
            }`}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Public Event Showcase ({publishedShowcaseProjects.length})</span>
          </button>
        </div>

        {workspaceMode === 'manage' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: `All (${counts.total})` },
                { id: 'pending', label: `Pending (${counts.pending})` },
                { id: 'published', label: `Published (${counts.published})` },
                { id: 'winners', label: `Winners (${counts.winners})` },
                { id: 'hidden', label: `Hidden (${counts.hidden})` },
              ] as { id: ManagementFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`h-8.5 rounded-lg px-3 text-xs font-semibold transition-colors tabular-nums cursor-pointer ${
                  statusFilter === tab.id
                    ? 'bg-[#DD2A7B]/12 text-[#C13584] border border-[#DD2A7B]/30'
                    : 'bg-[#EFEFEF] text-[#555555] hover:bg-[#E2E2E2]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* MODE 1: Submission Moderation & Judging Queue */}
      {workspaceMode === 'manage' ? (
        filteredSubmissions.length > 0 ? (
          <div className="space-y-4">
            {filteredSubmissions.map((project) => {
              const status: EventSubmissionStatus = project.eventStatus ?? 'published';
              const isEditingNote = editingNoteId === project.id;

              return (
                <article
                  key={project.id}
                  className={`rounded-2xl border bg-white p-4 sm:p-5 transition-all ${
                    status === 'pending'
                      ? 'border-[#FA7E1E]/50 ring-1 ring-[#FA7E1E]/15'
                      : 'border-[#DBDBDB]'
                  }`}
                >
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    {/* Thumbnail Preview */}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="lg:col-span-3 overflow-hidden rounded-xl border border-[#EFEFEF] text-left cursor-pointer group"
                    >
                      <div className="transition-transform duration-200 group-hover:scale-[1.02]">
                        <ProjectBanner
                          variant={project.bannerVariant}
                          title={project.title}
                          techStack={project.techStack}
                        />
                      </div>
                    </button>

                    {/* Project & Builder Details */}
                    <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          {/* Explicit Status Label + Icon */}
                          {status === 'pending' && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-[#FFF4E5] border border-[#FA7E1E]/30 px-2 py-0.5 text-[11px] font-semibold text-[#C25500]">
                              <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>Pending Review</span>
                            </span>
                          )}
                          {status === 'published' && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                              <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>Published Live</span>
                            </span>
                          )}
                          {status === 'hidden' && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-[#EFEFEF] px-2 py-0.5 text-[11px] font-semibold text-[#737373]">
                              <EyeOff className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>Hidden from Gallery</span>
                            </span>
                          )}

                          {project.awardLabel && (
                            <span className="ig-gradient-cta inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold text-white">
                              <Award className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>{project.awardLabel}</span>
                            </span>
                          )}

                          {project.pinnedInEvent && (
                            <span className="inline-flex items-center gap-1 rounded-md bg-[#0095F6]/10 px-2 py-0.5 text-[11px] font-semibold text-[#0095F6]">
                              <Pin className="h-3 w-3 shrink-0" aria-hidden="true" />
                              <span>Pinned</span>
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="mt-2 block text-left font-display text-lg font-bold text-[#262626] hover:text-[#C13584] cursor-pointer"
                        >
                          {project.title}
                        </button>
                        <p className="mt-0.5 text-sm text-[#555555] line-clamp-2">
                          {project.pitch}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                        <button
                          type="button"
                          onClick={() => onSelectBuilder(project.builderId)}
                          className="font-semibold text-[#262626] hover:text-[#0095F6] cursor-pointer"
                        >
                          {project.builderName}
                        </button>
                        <span className="text-[#DBDBDB]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#737373]">{project.category}</span>
                        <span className="text-[#DBDBDB]" aria-hidden="true">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#262626] tabular-nums">
                          <Heart className="h-3 w-3 text-[#FF3040]" aria-hidden="true" />
                          {project.upvotes}
                        </span>
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#0095F6] hover:underline"
                        >
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          <span>Demo</span>
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#555555] hover:text-[#262626]"
                        >
                          <Github className="h-3 w-3" aria-hidden="true" />
                          <span>Repo</span>
                        </a>
                      </div>
                    </div>

                    {/* Organizer Controls Column */}
                    <div className="lg:col-span-4 flex flex-col justify-between gap-3 border-t border-[#EFEFEF] pt-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
                      <div className="space-y-2.5">
                        {/* Primary Publish / Unpublish Action */}
                        <div className="flex flex-wrap items-center gap-2">
                          {status !== 'published' ? (
                            <button
                              type="button"
                              onClick={() => onUpdateProjectStatus(project.id, 'published')}
                              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0095F6] px-3 text-xs font-semibold text-white hover:bg-[#1877F2] whitespace-nowrap cursor-pointer"
                            >
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Approve &amp; Publish</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onUpdateProjectStatus(project.id, 'hidden')}
                              className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-xs font-semibold text-[#555555] hover:bg-[#FAFAFA] hover:text-[#262626] whitespace-nowrap cursor-pointer"
                            >
                              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Hide from Gallery</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => onTogglePinInEvent(project.id)}
                            aria-pressed={Boolean(project.pinnedInEvent)}
                            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                              project.pinnedInEvent
                                ? 'border-[#0095F6]/40 bg-[#0095F6]/10 text-[#0095F6]'
                                : 'border-[#DBDBDB] bg-white text-[#555555] hover:bg-[#FAFAFA]'
                            }`}
                          >
                            <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{project.pinnedInEvent ? 'Pinned' : 'Pin'}</span>
                          </button>
                        </div>

                        {/* Prize / Award Selector */}
                        <div className="flex items-center gap-2">
                          <label
                            htmlFor={`award-${project.id}`}
                            className="text-xs font-semibold text-[#737373] whitespace-nowrap"
                          >
                            Prize Badge:
                          </label>
                          <select
                            id={`award-${project.id}`}
                            value={project.awardLabel || ''}
                            onChange={(e) => onAssignAward(project.id, e.target.value)}
                            className="h-8.5 flex-1 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-2.5 text-xs font-semibold text-[#262626] focus:border-[#DD2A7B] focus:bg-white focus:outline-none cursor-pointer"
                          >
                            <option value="">No award assigned</option>
                            {AWARD_OPTIONS.filter(Boolean).map((award) => (
                              <option key={award} value={award}>
                                {award}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Judge / Organizer Note */}
                      <div className="rounded-lg bg-[#FAFAFA] border border-[#EFEFEF] p-2.5 text-xs">
                        {isEditingNote ? (
                          <div className="space-y-2">
                            <textarea
                              rows={2}
                              value={noteDraft}
                              onChange={(e) => setNoteDraft(e.target.value)}
                              placeholder="Add judge feedback or verification notes..."
                              className="w-full rounded-md border border-[#DBDBDB] bg-white p-2 text-xs text-[#262626] focus:border-[#DD2A7B] focus:outline-none"
                            />
                            <div className="flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => setEditingNoteId(null)}
                                className="text-[11px] font-semibold text-[#737373] hover:text-[#262626] cursor-pointer"
                              >
                                Cancel
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  onSaveOrganizerNote(project.id, noteDraft.trim());
                                  setEditingNoteId(null);
                                }}
                                className="rounded-md bg-[#262626] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-black cursor-pointer"
                              >
                                Save Note
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-start gap-1.5 text-[#555555]">
                              <MessageSquare
                                className="mt-0.5 h-3.5 w-3.5 text-[#8E8E8E] shrink-0"
                                aria-hidden="true"
                              />
                              <span className="leading-snug">
                                {project.organizerNote || 'No judge note added yet.'}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingNoteId(project.id);
                                setNoteDraft(project.organizerNote || '');
                              }}
                              className="text-[11px] font-semibold text-[#0095F6] hover:underline shrink-0 cursor-pointer"
                            >
                              Edit
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#DBDBDB] bg-white p-12 text-center">
            <Eye className="mx-auto h-8 w-8 text-[#8E8E8E]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-[#262626]">
              No builds in this filter
            </h3>
            <p className="mt-1 text-sm text-[#737373]">
              Switch status tabs or click &ldquo;Add Build to Event&rdquo; to submit a prototype to{' '}
              {activeEvent.name}.
            </p>
          </div>
        )
      ) : (
        /* MODE 2: Public Event Showcase Preview (What Sponsors & Recruiters See) */
        <div className="space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-[#DD2A7B]/25 bg-gradient-to-r from-[#FFF8EE] via-[#FFF2F7] to-[#F7F2FF] px-5 py-4">
            <div className="space-y-0.5">
              <div className="text-sm font-bold text-[#262626]">
                Public Showcase Preview — {activeEvent.name}
              </div>
              <p className="text-xs text-[#555555]">
                Only approved &amp; published builds appear here. Pinned winners sit at the top for
                sponsors, judges, and tech recruiters.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg bg-white border border-[#DBDBDB] px-3 py-2 text-xs font-semibold text-[#262626] shrink-0">
              <Briefcase className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              <span className="tabular-nums">
                {counts.openToHire} {counts.openToHire === 1 ? 'participant' : 'participants'} Open
                to Hire
              </span>
            </div>
          </div>

          {publishedShowcaseProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {publishedShowcaseProjects.map((project) => (
                <div key={project.id} className="relative">
                  {project.awardLabel && (
                    <div className="mb-2 inline-flex items-center gap-1.5 rounded-md bg-[#262626] px-2.5 py-1 text-[11px] font-semibold text-white">
                      <Trophy className="h-3 w-3 text-[#FEDA75]" aria-hidden="true" />
                      <span>{project.awardLabel}</span>
                    </div>
                  )}
                  <ProjectCard
                    project={project}
                    isUpvoted={upvotedIds.includes(project.id)}
                    recruiterMode={recruiterMode}
                    onToggleUpvote={onToggleUpvote}
                    onSelect={onSelectProject}
                    onSelectBuilder={onSelectBuilder}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#DBDBDB] bg-white p-12 text-center">
              <p className="text-sm text-[#737373]">
                No builds have been published to {activeEvent.name}&apos;s public showcase yet.
                Approve submissions in Manage Submissions to preview them here.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
