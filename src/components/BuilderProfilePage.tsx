import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Github,
  Globe,
  Grid3X3,
  Heart,
  Mail,
  MapPin,
  Plus,
  Send,
  Share2,
  Users,
} from 'lucide-react';
import { BuilderProfile, Project, RecruiterInquiry } from '../types/project';
import { ProjectBanner } from './ProjectBanner';
import { ProjectCard } from './ProjectCard';

type ProfileTab = 'grid' | 'timeline' | 'winners';

interface BuilderProfilePageProps {
  builder: BuilderProfile;
  builderProjects: Project[];
  upvotedIds: string[];
  recruiterMode: boolean;
  existingInquiry?: RecruiterInquiry;
  onBackToExplore: () => void;
  onViewAllBuilders: () => void;
  onToggleUpvote: (projectId: string) => void;
  onSelectProject: (project: Project) => void;
  onAddPastBuild: (builder: BuilderProfile) => void;
  onShareProfile: (builder: BuilderProfile) => void;
  onSubmitRecruiterInquiry: (
    inquiry: Omit<RecruiterInquiry, 'id' | 'submittedAt'>
  ) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const BuilderProfilePage: React.FC<BuilderProfilePageProps> = ({
  builder,
  builderProjects,
  upvotedIds,
  recruiterMode,
  existingInquiry,
  onBackToExplore,
  onViewAllBuilders,
  onToggleUpvote,
  onSelectProject,
  onAddPastBuild,
  onShareProfile,
  onSubmitRecruiterInquiry,
}) => {
  const [activeTab, setActiveTab] = useState<ProfileTab>('grid');
  const [showContactForm, setShowContactForm] = useState(false);
  const [recruiterName, setRecruiterName] = useState('');
  const [company, setCompany] = useState('');
  const [roleTitle, setRoleTitle] = useState('Summer Internship / New Grad SWE');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(
    `Hi ${builder.name.split(' ')[0]}, I explored your past builds on Crafty and would love to connect about engineering roles on our team.`
  );
  const [formError, setFormError] = useState('');

  const sortedProjects = useMemo(
    () =>
      [...builderProjects].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      ),
    [builderProjects]
  );

  const winnerProjects = useMemo(
    () => sortedProjects.filter((p) => p.isWinner || p.category === 'Hackathon Winners'),
    [sortedProjects]
  );

  const totalLikes = useMemo(
    () => sortedProjects.reduce((sum, p) => sum + p.upvotes, 0),
    [sortedProjects]
  );

  const uniqueHackathons = useMemo(() => {
    const set = new Set(sortedProjects.map((p) => p.hackathon));
    return set.size;
  }, [sortedProjects]);

  const topStack = useMemo(() => {
    const counts = new Map<string, number>();
    sortedProjects.forEach((p) => {
      p.techStack.forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1));
    });
    return [...counts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 7)
      .map(([tag]) => tag);
  }, [sortedProjects]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recruiterName.trim() || !company.trim() || !email.trim()) {
      setFormError('Please fill in your name, company, and work email.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    setFormError('');
    onSubmitRecruiterInquiry({
      projectId: sortedProjects[0]?.id ?? `profile-${builder.id}`,
      builderId: builder.id,
      builderName: builder.name,
      recruiterName: recruiterName.trim(),
      company: company.trim(),
      roleTitle: roleTitle.trim() || 'Engineering Role',
      email: email.trim(),
      message: message.trim(),
    });
    setShowContactForm(false);
  };

  return (
    <div className="space-y-7">
      {/* Breadcrumb Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackToExplore}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-sm font-semibold text-[#262626] transition-colors hover:bg-[#EFEFEF] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Explore</span>
          </button>

          <button
            type="button"
            onClick={onViewAllBuilders}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-[#737373] transition-colors hover:bg-[#EFEFEF] hover:text-[#262626] cursor-pointer"
          >
            <Users className="h-4 w-4" aria-hidden="true" />
            <span>All Builders</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onShareProfile(builder)}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-xs font-semibold text-[#262626] transition-colors hover:bg-[#EFEFEF] cursor-pointer"
        >
          <Share2 className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
          <span>Copy Profile Link</span>
        </button>
      </div>

      {/* Instagram-Style Builder Profile Header */}
      <section className="rounded-2xl border border-[#DBDBDB] bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
          {/* Avatar with Instagram Story Ring */}
          <div className="flex items-center gap-5 md:block shrink-0">
            <div
              className={`inline-block rounded-full p-[3.5px] ${
                builder.openToHire ? 'ig-story-ring' : 'bg-[#DBDBDB]'
              }`}
            >
              <div className="rounded-full bg-white p-[3.5px]">
                <div
                  className={`flex h-20 w-20 sm:h-28 sm:w-28 items-center justify-center rounded-full text-2xl sm:text-3xl font-extrabold text-white ${builder.avatarColor}`}
                  aria-hidden="true"
                >
                  {getInitials(builder.name)}
                </div>
              </div>
            </div>

            {/* Mobile Quick Stats beside avatar */}
            <div className="grid grid-cols-3 gap-4 md:hidden flex-1 text-center">
              <div>
                <div className="font-display text-lg font-bold text-[#262626] tabular-nums">
                  {sortedProjects.length}
                </div>
                <div className="text-xs text-[#737373]">builds</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-[#262626] tabular-nums">
                  {totalLikes}
                </div>
                <div className="text-xs text-[#737373]">likes</div>
              </div>
              <div>
                <div className="font-display text-lg font-bold text-[#262626] tabular-nums">
                  {uniqueHackathons}
                </div>
                <div className="text-xs text-[#737373]">events</div>
              </div>
            </div>
          </div>

          {/* Profile Info & Actions */}
          <div className="flex-1 min-w-0 space-y-4">
            {/* Row 1: Handle / Name + Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#262626]">
                  {builder.name}
                </h1>
                <span className="font-mono text-sm text-[#737373]">@{builder.handle}</span>
                {builder.openToHire && (
                  <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                    Open to Hire
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onAddPastBuild(builder)}
                  className="ig-gradient-cta inline-flex h-9.5 items-center gap-1.5 rounded-lg px-3.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition-all active:scale-[0.98] whitespace-nowrap cursor-pointer"
                >
                  <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Add Past Build</span>
                </button>

                {!existingInquiry && (
                  <button
                    type="button"
                    onClick={() => setShowContactForm((prev) => !prev)}
                    className="inline-flex h-9.5 items-center gap-1.5 rounded-lg bg-[#0095F6] px-3.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#1877F2] whitespace-nowrap cursor-pointer"
                  >
                    <Briefcase className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Request Contact</span>
                  </button>
                )}
              </div>
            </div>

            {/* Row 2: Desktop Instagram Stats */}
            <div className="hidden md:flex items-center gap-8 text-[15px] text-[#262626]">
              <span className="tabular-nums">
                <strong className="font-bold">{sortedProjects.length}</strong>{' '}
                <span className="text-[#555555]">
                  {sortedProjects.length === 1 ? 'build stored' : 'builds stored'}
                </span>
              </span>
              <span className="tabular-nums">
                <strong className="font-bold">{totalLikes}</strong>{' '}
                <span className="text-[#555555]">total likes</span>
              </span>
              <span className="tabular-nums">
                <strong className="font-bold">{uniqueHackathons}</strong>{' '}
                <span className="text-[#555555]">
                  {uniqueHackathons === 1 ? 'hackathon' : 'hackathons & sprints'}
                </span>
              </span>
            </div>

            {/* Row 3: Role, Location & Bio */}
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-[#262626]">
                <span>{builder.role}</span>
                <span className="text-[#DBDBDB]" aria-hidden="true">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 font-normal text-[#737373]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {builder.location}
                </span>
                <span className="text-[#DBDBDB]" aria-hidden="true">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 font-normal text-[#737373]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Building since {builder.joinedDate}
                </span>
              </div>
              <p className="max-w-2xl text-sm leading-relaxed text-[#555555]">
                {builder.bio}
              </p>
            </div>

            {/* Row 4: Links + Core Stack */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs">
              <a
                href={builder.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#00376B] hover:text-[#0095F6]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              {builder.websiteUrl && (
                <a
                  href={builder.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#00376B] hover:text-[#0095F6]"
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{builder.websiteUrl.replace(/^https?:\/\//, '')}</span>
                </a>
              )}
              <span className="text-[#DBDBDB]" aria-hidden="true">
                |
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {topStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-[#EFEFEF] px-2 py-0.5 font-mono text-[11px] font-medium text-[#262626]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Inline Recruiter Contact Sent Banner */}
        {existingInquiry && (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 text-emerald-600 shrink-0"
              aria-hidden="true"
            />
            <div>
              <div className="font-semibold text-[#262626]">
                Recruiter contact request sent to {builder.name}
              </div>
              <p className="text-[#555555] mt-0.5">
                Sent on behalf of <strong>{existingInquiry.recruiterName}</strong> (
                {existingInquiry.company}) for <strong>{existingInquiry.roleTitle}</strong>.
              </p>
            </div>
          </div>
        )}

        {/* Inline Recruiter Contact Form */}
        {showContactForm && !existingInquiry && (
          <form
            onSubmit={handleContactSubmit}
            className="mt-6 space-y-3.5 rounded-xl border border-[#DBDBDB] bg-[#FAFAFA] p-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#262626]">
                <Mail className="h-4 w-4 text-[#0095F6]" aria-hidden="true" />
                <span>Request contact with {builder.name}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowContactForm(false)}
                className="text-xs font-semibold text-[#737373] hover:text-[#262626] cursor-pointer"
              >
                Cancel
              </button>
            </div>

            {formError && (
              <p className="rounded-lg bg-[#FFF0F1] border border-[#FF3040]/30 px-3 py-2 text-xs font-medium text-[#D62976]">
                {formError}
              </p>
            )}

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={recruiterName}
                onChange={(e) => setRecruiterName(e.target.value)}
                placeholder="Your Name *"
                aria-label="Recruiter Name"
                className="h-9.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-sm text-[#262626] focus:border-[#0095F6] focus:outline-none focus:ring-2 focus:ring-[#0095F6]/20"
              />
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company *"
                aria-label="Company"
                className="h-9.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-sm text-[#262626] focus:border-[#0095F6] focus:outline-none focus:ring-2 focus:ring-[#0095F6]/20"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work Email *"
                aria-label="Work Email"
                className="h-9.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-sm text-[#262626] focus:border-[#0095F6] focus:outline-none focus:ring-2 focus:ring-[#0095F6]/20"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
              <input
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="Role / Opportunity"
                aria-label="Role or Opportunity"
                className="sm:col-span-5 h-9.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-sm text-[#262626] focus:border-[#0095F6] focus:outline-none focus:ring-2 focus:ring-[#0095F6]/20"
              />
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Short intro note"
                aria-label="Intro message"
                className="sm:col-span-7 h-9.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-sm text-[#262626] focus:border-[#0095F6] focus:outline-none focus:ring-2 focus:ring-[#0095F6]/20"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex h-9.5 items-center gap-2 rounded-lg bg-[#0095F6] px-4 text-sm font-semibold text-white hover:bg-[#1877F2] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send Intro Request</span>
              </button>
            </div>
          </form>
        )}
      </section>

      {/* Classic Instagram Profile Underline Tabs */}
      <div className="border-t border-[#DBDBDB]">
        <div
          role="tablist"
          aria-label="Builder work views"
          className="flex items-center justify-center gap-8 sm:gap-12"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'grid'}
            onClick={() => setActiveTab('grid')}
            className={`inline-flex items-center gap-2 border-t-2 pt-3.5 pb-1 text-xs sm:text-sm font-semibold transition-colors -mt-px cursor-pointer ${
              activeTab === 'grid'
                ? 'border-[#262626] text-[#262626]'
                : 'border-transparent text-[#8E8E8E] hover:text-[#262626]'
            }`}
          >
            <Grid3X3 className="h-4 w-4" aria-hidden="true" />
            <span>All Builds ({sortedProjects.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'timeline'}
            onClick={() => setActiveTab('timeline')}
            className={`inline-flex items-center gap-2 border-t-2 pt-3.5 pb-1 text-xs sm:text-sm font-semibold transition-colors -mt-px cursor-pointer ${
              activeTab === 'timeline'
                ? 'border-[#262626] text-[#262626]'
                : 'border-transparent text-[#8E8E8E] hover:text-[#262626]'
            }`}
          >
            <Clock className="h-4 w-4" aria-hidden="true" />
            <span>Past Works Timeline</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'winners'}
            onClick={() => setActiveTab('winners')}
            className={`inline-flex items-center gap-2 border-t-2 pt-3.5 pb-1 text-xs sm:text-sm font-semibold transition-colors -mt-px cursor-pointer ${
              activeTab === 'winners'
                ? 'border-[#262626] text-[#262626]'
                : 'border-transparent text-[#8E8E8E] hover:text-[#262626]'
            }`}
          >
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>Winners ({winnerProjects.length})</span>
          </button>
        </div>
      </div>

      {/* Tab Content: Grid View */}
      {activeTab === 'grid' && (
        <section
          aria-label="Stored builds grid"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {sortedProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              isUpvoted={upvotedIds.includes(project.id)}
              recruiterMode={recruiterMode}
              onToggleUpvote={onToggleUpvote}
              onSelect={onSelectProject}
            />
          ))}

          {/* Add Past Build Slot Card */}
          <button
            type="button"
            onClick={() => onAddPastBuild(builder)}
            className="group flex min-h-[300px] flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-[#DBDBDB] bg-white/70 p-6 text-center transition-all hover:border-[#DD2A7B]/60 hover:bg-white cursor-pointer"
          >
            <span className="ig-gradient flex h-12 w-12 items-center justify-center rounded-full text-white shadow-xs transition-transform group-hover:scale-105">
              <Plus className="h-6 w-6" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <div className="font-display text-base font-bold text-[#262626]">
                Store another past build
              </div>
              <p className="max-w-[230px] text-xs text-[#737373]">
                Archive a hackathon entry, class prototype, or weekend app directly onto{' '}
                {builder.name.split(' ')[0]}&apos;s page.
              </p>
            </div>
          </button>
        </section>
      )}

      {/* Tab Content: Chronological Past Works Timeline */}
      {activeTab === 'timeline' && (
        <section aria-label="Past works timeline" className="space-y-4">
          {sortedProjects.map((project) => {
            const isUpvoted = upvotedIds.includes(project.id);
            const dateLabel =
              project.shippedLabel ||
              new Date(project.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                year: 'numeric',
              });

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group grid grid-cols-1 gap-5 rounded-xl border border-[#DBDBDB] bg-white p-4 sm:p-5 md:grid-cols-12 transition-all hover:border-[#BDBDBD] hover:shadow-sm cursor-pointer"
              >
                <div className="md:col-span-4 overflow-hidden rounded-lg border border-[#EFEFEF]">
                  <ProjectBanner
                    variant={project.bannerVariant}
                    title={project.title}
                    techStack={project.techStack}
                  />
                </div>

                <div className="md:col-span-8 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-mono font-semibold text-[#262626]">
                          {dateLabel}
                        </span>
                        <span className="text-[#DBDBDB]" aria-hidden="true">
                          ·
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#DD2A7B]/10 px-2 py-0.5 font-semibold text-[#C13584]">
                          {project.isWinner && (
                            <Award className="h-3 w-3 shrink-0" aria-hidden="true" />
                          )}
                          {project.hackathon}
                        </span>
                        <span className="text-[#DBDBDB]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#737373]">{project.category}</span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleUpvote(project.id);
                        }}
                        aria-pressed={isUpvoted}
                        className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                          isUpvoted
                            ? 'border-[#FF3040]/30 bg-[#FFF0F1] text-[#FF3040]'
                            : 'border-[#DBDBDB] bg-white text-[#262626] hover:border-[#FF3040]/40'
                        }`}
                      >
                        <Heart
                          className={`h-3.5 w-3.5 ${
                            isUpvoted ? 'fill-[#FF3040] text-[#FF3040]' : ''
                          }`}
                          aria-hidden="true"
                        />
                        <span>{project.upvotes}</span>
                      </button>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-[#262626] group-hover:text-[#C13584] transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#555555] leading-relaxed">
                      {project.problemSolved}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFEFEF] pt-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-[#EFEFEF] px-2 py-0.5 font-mono text-[11px] font-medium text-[#00376B]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#0095F6] px-3 text-xs font-semibold text-white hover:bg-[#1877F2]"
                      >
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        <span>Demo</span>
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#DBDBDB] bg-white px-3 text-xs font-semibold text-[#262626] hover:bg-[#FAFAFA]"
                      >
                        <Github className="h-3 w-3" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Tab Content: Winners */}
      {activeTab === 'winners' &&
        (winnerProjects.length > 0 ? (
          <section
            aria-label="Award winning builds"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {winnerProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isUpvoted={upvotedIds.includes(project.id)}
                recruiterMode={recruiterMode}
                onToggleUpvote={onToggleUpvote}
                onSelect={onSelectProject}
              />
            ))}
          </section>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#DBDBDB] bg-white p-12 text-center">
            <Award className="mx-auto h-8 w-8 text-[#8E8E8E]" aria-hidden="true" />
            <h3 className="mt-3 font-display text-base font-bold text-[#262626]">
              No hackathon winner badges yet
            </h3>
            <p className="mt-1 text-sm text-[#737373]">
              Check the All Builds or Timeline tab to explore {builder.name.split(' ')[0]}&apos;s
              stored prototypes.
            </p>
          </div>
        ))}
    </div>
  );
};
