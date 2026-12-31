import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BellRing,
  ClipboardList,
  ExternalLink,
  Flame,
  FileText,
  Grid3X3,
  Link2,
  MessageSquare,
  Plus,
  Send,
  Share2,
  Users,
} from 'lucide-react';
import {
  ActivityReport,
  ActivityReportType,
  BuilderProfile,
  BuilderTeam,
  Project,
} from '../types/project';
import { ProjectCard } from './ProjectCard';

type TeamHubTab = 'products' | 'reports' | 'members';

const REPORT_TYPES: ActivityReportType[] = [
  'Demo Day',
  'Workshop',
  'Sprint Recap',
  'Hackathon Win',
  'Community Meetup',
];

interface TeamHubPageProps {
  team: BuilderTeam;
  allProjects: Project[];
  builders: BuilderProfile[];
  reports: ActivityReport[];
  upvotedIds: string[];
  recruiterMode: boolean;
  onBackToTeams: () => void;
  onToggleFollowTeam: (teamId: string) => void;
  onShareTeam: (team: BuilderTeam) => void;
  onCopySemesterDigest: (team: BuilderTeam, builds: Project[], reports: ActivityReport[]) => void;
  onSelectProject: (project: Project) => void;
  onSelectBuilder: (builderId: string) => void;
  onToggleUpvote: (projectId: string) => void;
  onOpenSubmitForTeam: (team: BuilderTeam) => void;
  onLinkExistingProject: (projectId: string, teamId: string) => void;
  onPublishActivityReport: (payload: {
    teamId: string;
    type: ActivityReportType;
    title: string;
    termOrDate: string;
    summary: string;
    impactMetric: string;
    linkedProjectId?: string;
  }) => void;
  onToggleReportCheer: (reportId: string) => void;
  onAddReportComment: (
    reportId: string,
    payload: { authorName: string; text: string }
  ) => void;
  onAddMember: (
    teamId: string,
    payload: { name: string; role: string; builderId?: string }
  ) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const TeamHubPage: React.FC<TeamHubPageProps> = ({
  team,
  allProjects,
  builders,
  reports,
  upvotedIds,
  recruiterMode,
  onBackToTeams,
  onToggleFollowTeam,
  onShareTeam,
  onCopySemesterDigest,
  onSelectProject,
  onSelectBuilder,
  onToggleUpvote,
  onOpenSubmitForTeam,
  onLinkExistingProject,
  onPublishActivityReport,
  onToggleReportCheer,
  onAddReportComment,
  onAddMember,
}) => {
  const [activeTab, setActiveTab] = useState<TeamHubTab>('products');

  // Link existing build picker
  const [selectedLinkProjectId, setSelectedLinkProjectId] = useState('');

  // Activity Report Form
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportType, setReportType] = useState<ActivityReportType>('Demo Day');
  const [reportTitle, setReportTitle] = useState('');
  const [reportDate, setReportDate] = useState('Winter 2026 · Dec 30');
  const [reportMetric, setReportMetric] = useState('');
  const [reportSummary, setReportSummary] = useState('');
  const [reportLinkedProjectId, setReportLinkedProjectId] = useState('');

  // Report comments state
  const [openCommentsForId, setOpenCommentsForId] = useState<string | null>(null);
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentText, setCommentText] = useState('');

  // Add Member Form
  const [memberName, setMemberName] = useState('');
  const [memberRole, setMemberRole] = useState('');
  const [selectedBuilderId, setSelectedBuilderId] = useState('');

  const teamProjects = useMemo(
    () =>
      allProjects
        .filter((p) => p.teamId === team.id)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [allProjects, team.id]
  );

  const linkableProjects = useMemo(
    () => allProjects.filter((p) => p.teamId !== team.id),
    [allProjects, team.id]
  );

  const teamReports = useMemo(
    () => reports.filter((r) => r.teamId === team.id),
    [reports, team.id]
  );

  const handleLinkSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLinkProjectId) return;
    onLinkExistingProject(selectedLinkProjectId, team.id);
    setSelectedLinkProjectId('');
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTitle.trim() || !reportSummary.trim()) return;
    onPublishActivityReport({
      teamId: team.id,
      type: reportType,
      title: reportTitle.trim(),
      termOrDate: reportDate.trim() || 'Dec 2026',
      summary: reportSummary.trim(),
      impactMetric: reportMetric.trim() || 'Active community session',
      linkedProjectId: reportLinkedProjectId || undefined,
    });
    setReportTitle('');
    setReportMetric('');
    setReportSummary('');
    setReportLinkedProjectId('');
    setShowReportForm(false);
  };

  const handleCommentSubmit = (e: React.FormEvent, reportId: string) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddReportComment(reportId, {
      authorName: commentAuthor.trim() || 'Crafty Member',
      text: commentText.trim(),
    });
    setCommentText('');
  };

  const handleAddMemberSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const matchedBuilder = builders.find((b) => b.id === selectedBuilderId);
    const finalName = memberName.trim() || matchedBuilder?.name || '';
    if (!finalName) return;
    onAddMember(team.id, {
      name: finalName,
      role: memberRole.trim() || 'Core Builder',
      builderId: matchedBuilder?.id,
    });
    setMemberName('');
    setMemberRole('');
    setSelectedBuilderId('');
  };

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToTeams}
          className="inline-flex h-9.5 items-center gap-1.5 rounded-lg border border-[#DBDBDB] bg-white px-3.5 text-sm font-semibold text-[#262626] hover:bg-[#EFEFEF] whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All Teams &amp; Clubs</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onShareTeam(team)}
            className="inline-flex h-9.5 items-center gap-1.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-xs font-semibold text-[#262626] hover:bg-[#EFEFEF] whitespace-nowrap cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
            <span>Share Hub</span>
          </button>

          <button
            type="button"
            onClick={() => onCopySemesterDigest(team, teamProjects, teamReports)}
            className="inline-flex h-9.5 items-center gap-1.5 rounded-lg border border-[#DBDBDB] bg-[#EFEFEF] px-3 text-xs font-semibold text-[#262626] hover:bg-[#E2E2E2] whitespace-nowrap cursor-pointer"
          >
            <ClipboardList className="h-3.5 w-3.5 text-[#555555]" aria-hidden="true" />
            <span>Copy Semester Digest</span>
          </button>
        </div>
      </div>

      {/* Team / Club Profile Header */}
      <section className="rounded-2xl border border-[#DBDBDB] bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
          <div
            className={`flex h-20 w-20 sm:h-24 sm:w-24 shrink-0 items-center justify-center rounded-2xl text-2xl sm:text-3xl font-extrabold text-white shadow-xs ${team.accentColor}`}
            aria-hidden="true"
          >
            {getInitials(team.name)}
          </div>

          <div className="flex-1 min-w-0 space-y-3.5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#262626]">
                    {team.name}
                  </h1>
                  <span className="font-mono text-sm text-[#737373]">@{team.handle}</span>
                </div>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#737373]">
                  <span className="font-semibold text-[#C13584]">{team.type}</span>
                  <span aria-hidden="true">·</span>
                  <span>{team.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{team.founded}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleFollowTeam(team.id)}
                  aria-pressed={Boolean(team.followingByMe)}
                  className={`inline-flex h-9.5 items-center gap-1.5 rounded-lg border px-4 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                    team.followingByMe
                      ? 'border-[#0095F6] bg-[#0095F6] text-white'
                      : 'border-[#DBDBDB] bg-white text-[#262626] hover:border-[#0095F6]/50 hover:text-[#0095F6]'
                  }`}
                >
                  {team.followingByMe ? (
                    <BellRing className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Bell className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {team.followingByMe ? 'Following' : 'Follow'} ({team.followersCount})
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenSubmitForTeam(team)}
                  className="ig-gradient-cta inline-flex h-9.5 items-center gap-1.5 rounded-lg px-4 text-xs sm:text-sm font-semibold text-white whitespace-nowrap cursor-pointer"
                >
                  <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Submit Team Build</span>
                </button>
              </div>
            </div>

            <p className="max-w-3xl text-sm sm:text-[15px] leading-relaxed text-[#555555]">
              {team.description}
            </p>

            {/* Quiet Unboxed Stats + Focus Areas */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-[#737373] tabular-nums">
              <span>
                <strong className="font-bold text-[#262626]">{teamProjects.length}</strong>{' '}
                products
              </span>
              <span>
                <strong className="font-bold text-[#262626]">{teamReports.length}</strong>{' '}
                activity reports
              </span>
              <span>
                <strong className="font-bold text-[#262626]">{team.members.length}</strong>{' '}
                members
              </span>
              <span className="hidden sm:inline text-[#DBDBDB]" aria-hidden="true">
                |
              </span>
              <div className="flex flex-wrap items-center gap-x-2 text-xs font-mono text-[#00376B]">
                {team.focusAreas.map((area, idx) => (
                  <React.Fragment key={area}>
                    {idx > 0 && (
                      <span className="text-[#DBDBDB]" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <span>{area}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hub Tabs */}
      <div className="border-t border-[#DBDBDB]">
        <div
          role="tablist"
          aria-label="Team hub sections"
          className="flex items-center justify-center gap-8 sm:gap-12"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'products'}
            onClick={() => setActiveTab('products')}
            className={`inline-flex items-center gap-2 border-t-2 pt-3.5 pb-1 text-xs sm:text-sm font-semibold transition-colors -mt-px whitespace-nowrap cursor-pointer ${
              activeTab === 'products'
                ? 'border-[#262626] text-[#262626]'
                : 'border-transparent text-[#8E8E8E] hover:text-[#262626]'
            }`}
          >
            <Grid3X3 className="h-4 w-4" aria-hidden="true" />
            <span>Products ({teamProjects.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'reports'}
            onClick={() => setActiveTab('reports')}
            className={`inline-flex items-center gap-2 border-t-2 pt-3.5 pb-1 text-xs sm:text-sm font-semibold transition-colors -mt-px whitespace-nowrap cursor-pointer ${
              activeTab === 'reports'
                ? 'border-[#262626] text-[#262626]'
                : 'border-transparent text-[#8E8E8E] hover:text-[#262626]'
            }`}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Activity Reports ({teamReports.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'members'}
            onClick={() => setActiveTab('members')}
            className={`inline-flex items-center gap-2 border-t-2 pt-3.5 pb-1 text-xs sm:text-sm font-semibold transition-colors -mt-px whitespace-nowrap cursor-pointer ${
              activeTab === 'members'
                ? 'border-[#262626] text-[#262626]'
                : 'border-transparent text-[#8E8E8E] hover:text-[#262626]'
            }`}
          >
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>Members ({team.members.length})</span>
          </button>
        </div>
      </div>

      {/* TAB 1: Products */}
      {activeTab === 'products' && (
        <section className="space-y-5">
          {/* Link Existing Build or Submit New Build Bar */}
          <div className="flex flex-col gap-3 rounded-xl border border-[#DBDBDB] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <form
              onSubmit={handleLinkSubmit}
              className="flex flex-1 flex-wrap items-center gap-2"
            >
              <Link2 className="h-4 w-4 text-[#737373] shrink-0" aria-hidden="true" />
              <select
                value={selectedLinkProjectId}
                onChange={(e) => setSelectedLinkProjectId(e.target.value)}
                aria-label="Link an existing gallery build to this team"
                className="h-9.5 flex-1 min-w-[200px] max-w-sm rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-xs sm:text-sm text-[#262626] focus:border-[#0095F6] focus:bg-white focus:outline-none"
              >
                <option value="">Link an existing gallery build...</option>
                {linkableProjects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} — by {p.builderName}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                disabled={!selectedLinkProjectId}
                className="inline-flex h-9.5 items-center rounded-lg bg-[#262626] px-3.5 text-xs font-semibold text-white hover:bg-black disabled:opacity-40 whitespace-nowrap cursor-pointer"
              >
                Link Build
              </button>
            </form>

            <button
              type="button"
              onClick={() => onOpenSubmitForTeam(team)}
              className="inline-flex h-9.5 items-center justify-center gap-1.5 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3.5 text-xs font-semibold text-[#262626] hover:bg-[#EFEFEF] whitespace-nowrap cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5 text-[#DD2A7B]" aria-hidden="true" />
              <span>Submit New Build for {team.name}</span>
            </button>
          </div>

          {teamProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {teamProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  isUpvoted={upvotedIds.includes(project.id)}
                  recruiterMode={recruiterMode}
                  onToggleUpvote={onToggleUpvote}
                  onSelect={onSelectProject}
                  onSelectBuilder={onSelectBuilder}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#DBDBDB] bg-white p-12 text-center">
              <p className="text-sm text-[#737373]">
                No builds affiliated yet. Link an existing build above or submit a new team build.
              </p>
            </div>
          )}
        </section>
      )}

      {/* TAB 2: Activity Reports */}
      {activeTab === 'reports' && (
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#555555]">
              Structured updates for demo days, workshops, sprint recaps, and hackathon milestones.
            </p>
            <button
              type="button"
              onClick={() => setShowReportForm((prev) => !prev)}
              className="ig-gradient-cta inline-flex h-9.5 items-center gap-1.5 rounded-lg px-4 text-xs sm:text-sm font-semibold text-white whitespace-nowrap cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Publish Activity Report</span>
            </button>
          </div>

          {showReportForm && (
            <form
              onSubmit={handleReportSubmit}
              className="rounded-2xl border border-[#DD2A7B]/30 bg-white p-5 space-y-3.5"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-[#262626]">
                  New Activity Report — {team.name}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowReportForm(false)}
                  className="text-xs font-semibold text-[#737373] hover:text-[#262626] cursor-pointer"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value as ActivityReportType)}
                  className="h-9.5 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626]"
                >
                  {REPORT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={reportDate}
                  onChange={(e) => setReportDate(e.target.value)}
                  placeholder="Term / Date (e.g. Fall 2026 · Dec 20)"
                  className="h-9.5 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626]"
                />
                <select
                  value={reportLinkedProjectId}
                  onChange={(e) => setReportLinkedProjectId(e.target.value)}
                  aria-label="Optional linked product"
                  className="h-9.5 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626]"
                >
                  <option value="">Link a team product (optional)</option>
                  {teamProjects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={reportTitle}
                  onChange={(e) => setReportTitle(e.target.value)}
                  placeholder="Report Headline *"
                  className="h-9.5 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626]"
                />
                <input
                  type="text"
                  value={reportMetric}
                  onChange={(e) => setReportMetric(e.target.value)}
                  placeholder="Attendance or impact (e.g. 120 attendees · 16 demos)"
                  className="h-9.5 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm text-[#262626]"
                />
              </div>

              <textarea
                rows={3}
                required
                value={reportSummary}
                onChange={(e) => setReportSummary(e.target.value)}
                placeholder="Summarize what the club or team accomplished, shipped, or learned..."
                className="w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] p-3 text-sm text-[#262626]"
              />

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="ig-gradient-cta inline-flex h-9.5 items-center rounded-lg px-4 text-xs font-semibold text-white cursor-pointer"
                >
                  Publish Report
                </button>
              </div>
            </form>
          )}

          {teamReports.length > 0 ? (
            <div className="space-y-4">
              {teamReports.map((report) => {
                const linkedProject = report.linkedProjectId
                  ? allProjects.find((p) => p.id === report.linkedProjectId)
                  : undefined;
                const isCommentsOpen = openCommentsForId === report.id;

                return (
                  <article
                    key={report.id}
                    className="rounded-2xl border border-[#DBDBDB] bg-white p-5 sm:p-6 space-y-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-semibold text-[#C13584]">{report.type}</span>
                        <span className="text-[#DBDBDB]" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono text-[#737373]">{report.termOrDate}</span>
                        <span className="text-[#DBDBDB]" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-semibold text-[#262626]">
                          {report.impactMetric}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#262626]">
                      {report.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#555555]">
                      {report.summary}
                    </p>

                    {linkedProject && (
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#EFEFEF] bg-[#FAFAFA] px-3.5 py-2.5 text-xs">
                        <div className="min-w-0">
                          <span className="text-[#8E8E8E]">Featured build: </span>
                          <span className="font-bold text-[#262626]">{linkedProject.title}</span>
                          <span className="text-[#737373]"> — {linkedProject.pitch}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectProject(linkedProject)}
                          className="inline-flex items-center gap-1 font-semibold text-[#0095F6] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Open Product Studio</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>
                    )}

                    {/* Cheer & Comment Bar */}
                    <div className="flex flex-wrap items-center gap-4 border-t border-[#EFEFEF] pt-3 text-xs">
                      <button
                        type="button"
                        onClick={() => onToggleReportCheer(report.id)}
                        aria-pressed={Boolean(report.cheeredByMe)}
                        className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 font-semibold tabular-nums transition-colors cursor-pointer ${
                          report.cheeredByMe
                            ? 'border-[#FA7E1E]/40 bg-[#FFF7EE] text-[#C25500]'
                            : 'border-[#DBDBDB] bg-white text-[#555555] hover:text-[#262626]'
                        }`}
                      >
                        <Flame
                          className={`h-3.5 w-3.5 ${
                            report.cheeredByMe ? 'text-[#FA7E1E]' : 'text-[#8E8E8E]'
                          }`}
                        />
                        <span>Cheer · {report.cheers}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setOpenCommentsForId(isCommentsOpen ? null : report.id)
                        }
                        className="inline-flex items-center gap-1.5 font-semibold text-[#737373] hover:text-[#262626] tabular-nums cursor-pointer"
                      >
                        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {report.comments.length}{' '}
                          {report.comments.length === 1 ? 'comment' : 'comments'}
                        </span>
                      </button>
                    </div>

                    {/* Expandable Comments */}
                    {(isCommentsOpen || report.comments.length > 0) && (
                      <div className="space-y-3 border-t border-[#EFEFEF] pt-3">
                        {report.comments.map((c) => (
                          <div key={c.id} className="text-sm">
                            <span className="font-bold text-[#262626] mr-2">
                              {c.authorName}
                            </span>
                            <span className="text-[#555555]">{c.text}</span>
                            <span className="ml-2 text-xs text-[#8E8E8E]">{c.createdAt}</span>
                          </div>
                        ))}

                        {isCommentsOpen && (
                          <form
                            onSubmit={(e) => handleCommentSubmit(e, report.id)}
                            className="flex flex-col gap-2 sm:flex-row sm:items-center pt-1"
                          >
                            <input
                              type="text"
                              value={commentAuthor}
                              onChange={(e) => setCommentAuthor(e.target.value)}
                              placeholder="Your name"
                              className="h-9 sm:w-36 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-2.5 text-xs"
                            />
                            <input
                              type="text"
                              value={commentText}
                              onChange={(e) => setCommentText(e.target.value)}
                              placeholder="Write a comment or shoutout..."
                              className="h-9 flex-1 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-xs text-[#262626] focus:border-[#0095F6] focus:bg-white focus:outline-none"
                            />
                            <button
                              type="submit"
                              className="inline-flex h-9 items-center justify-center gap-1 rounded-lg bg-[#262626] px-3.5 text-xs font-semibold text-white hover:bg-black cursor-pointer"
                            >
                              <Send className="h-3 w-3" aria-hidden="true" />
                              <span>Post</span>
                            </button>
                          </form>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#DBDBDB] bg-white p-12 text-center">
              <p className="text-sm text-[#737373]">
                No activity reports published yet. Share your latest demo day, workshop, or sprint!
              </p>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: Members Roster */}
      {activeTab === 'members' && (
        <section className="space-y-5">
          <form
            onSubmit={handleAddMemberSubmit}
            className="rounded-xl border border-[#DBDBDB] bg-white p-4 space-y-3"
          >
            <div className="text-xs font-semibold text-[#262626]">
              Add a Member to {team.name}
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
              <input
                type="text"
                value={memberName}
                onChange={(e) => setMemberName(e.target.value)}
                placeholder="Member Name"
                className="sm:col-span-4 h-9.5 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm"
              />
              <input
                type="text"
                value={memberRole}
                onChange={(e) => setMemberRole(e.target.value)}
                placeholder="Role (e.g. Design Lead, Hardware)"
                className="sm:col-span-3 h-9.5 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-sm"
              />
              <select
                value={selectedBuilderId}
                onChange={(e) => {
                  setSelectedBuilderId(e.target.value);
                  const found = builders.find((b) => b.id === e.target.value);
                  if (found && !memberName) setMemberName(found.name);
                }}
                aria-label="Link to Crafty builder profile"
                className="sm:col-span-3 h-9.5 rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-2.5 text-xs text-[#262626]"
              >
                <option value="">Link Crafty builder (optional)</option>
                {builders.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name} (@{b.handle})
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="sm:col-span-2 inline-flex h-9.5 items-center justify-center gap-1 rounded-lg bg-[#262626] px-3 text-xs font-semibold text-white hover:bg-black whitespace-nowrap cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add</span>
              </button>
            </div>
          </form>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {team.members.map((member) => {
              const matchedBuilder = member.builderId
                ? builders.find((b) => b.id === member.builderId)
                : builders.find((b) => b.name.toLowerCase() === member.name.toLowerCase());

              return (
                <div
                  key={member.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-[#DBDBDB] bg-white p-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`shrink-0 rounded-full ${
                        matchedBuilder?.openToHire
                          ? 'ig-story-ring p-[2px]'
                          : 'p-[2px] bg-[#DBDBDB]'
                      }`}
                    >
                      <div className="rounded-full bg-white p-[1.5px]">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white ${member.avatarColor}`}
                        >
                          {getInitials(member.name)}
                        </div>
                      </div>
                    </div>

                    <div className="min-w-0">
                      <div className="font-display text-sm font-bold text-[#262626] truncate">
                        {member.name}
                      </div>
                      <div className="text-xs text-[#737373] truncate">{member.role}</div>
                    </div>
                  </div>

                  {matchedBuilder && (
                    <button
                      type="button"
                      onClick={() => onSelectBuilder(matchedBuilder.id)}
                      className="text-xs font-semibold text-[#0095F6] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Profile →
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
