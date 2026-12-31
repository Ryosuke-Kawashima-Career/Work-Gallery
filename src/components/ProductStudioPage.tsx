import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  Bell,
  BellRing,
  Briefcase,
  Building2,
  CheckCircle2,
  Coffee,
  CornerDownRight,
  ExternalLink,
  Flame,
  Github,
  Heart,
  Lightbulb,
  ListChecks,
  Mail,
  MessageSquare,
  Plus,
  Rocket,
  ScrollText,
  Send,
  Share2,
  Sparkles,
  ThumbsUp,
} from 'lucide-react';
import {
  BuilderTeam,
  CommentKind,
  Project,
  ProjectEngagement,
  ReactionKey,
  RecruiterInquiry,
  WishlistStatus,
} from '../types/project';
import { ProjectBanner } from './ProjectBanner';

type StudioPerspective = 'audience' | 'builder';
type StudioTab = 'discussion' | 'wishlist' | 'buildlog';

const TIP_OPTIONS = [
  { amount: 3, label: '$3', caption: 'Espresso' },
  { amount: 10, label: '$10', caption: 'Hackathon Pizza' },
  { amount: 25, label: '$25', caption: 'API Credits' },
];

const REACTIONS: {
  key: ReactionKey;
  label: string;
  Icon: React.FC<{ className?: string }>;
}[] = [
  { key: 'shipV2', label: 'Ship v2', Icon: Rocket },
  { key: 'wouldUse', label: "I'd Use This", Icon: ThumbsUp },
  { key: 'cleverIdea', label: 'Clever Idea', Icon: Lightbulb },
  { key: 'cleanCraft', label: 'Clean Craft', Icon: Sparkles },
];

const WISHLIST_STATUSES: WishlistStatus[] = ['Requested', 'Building Next', 'Shipped'];

interface ProductStudioPageProps {
  project: Project;
  team?: BuilderTeam;
  engagement: ProjectEngagement;
  isUpvoted: boolean;
  existingInquiry?: RecruiterInquiry;
  tippedAmount: number;
  onBack: () => void;
  onToggleUpvote: (id: string) => void;
  onToggleFollow: (projectId: string) => void;
  onToggleReaction: (projectId: string, key: ReactionKey) => void;
  onAddComment: (
    projectId: string,
    payload: { authorName: string; kind: CommentKind; text: string }
  ) => void;
  onAddReply: (
    projectId: string,
    commentId: string,
    payload: { authorName: string; isBuilder: boolean; text: string }
  ) => void;
  onToggleCommentLike: (projectId: string, commentId: string) => void;
  onToggleBuilderAppreciate: (projectId: string, commentId: string) => void;
  onAddWishlistItem: (
    projectId: string,
    payload: {
      title: string;
      detail: string;
      authorName: string;
      status: WishlistStatus;
    }
  ) => void;
  onToggleWishlistVote: (projectId: string, itemId: string) => void;
  onUpdateWishlistStatus: (
    projectId: string,
    itemId: string,
    status: WishlistStatus
  ) => void;
  onAddBuildLog: (
    projectId: string,
    payload: { version: string; title: string; summary: string; nextGoal: string }
  ) => void;
  onToggleBuildLogCheer: (projectId: string, logId: string) => void;
  onSendTip: (projectId: string, amount: number, builderName: string) => void;
  onShareProject: (project: Project) => void;
  onViewBuilderProfile: (builderId: string) => void;
  onViewTeamHub: (teamId: string) => void;
  onSubmitRecruiterInquiry: (
    inquiry: Omit<RecruiterInquiry, 'id' | 'submittedAt'>
  ) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const ProductStudioPage: React.FC<ProductStudioPageProps> = ({
  project,
  team,
  engagement,
  isUpvoted,
  existingInquiry,
  tippedAmount,
  onBack,
  onToggleUpvote,
  onToggleFollow,
  onToggleReaction,
  onAddComment,
  onAddReply,
  onToggleCommentLike,
  onToggleBuilderAppreciate,
  onAddWishlistItem,
  onToggleWishlistVote,
  onUpdateWishlistStatus,
  onAddBuildLog,
  onToggleBuildLogCheer,
  onSendTip,
  onShareProject,
  onViewBuilderProfile,
  onViewTeamHub,
  onSubmitRecruiterInquiry,
}) => {
  const [perspective, setPerspective] = useState<StudioPerspective>('audience');
  const [activeTab, setActiveTab] = useState<StudioTab>('discussion');

  // Tip UI
  const [showTipPanel, setShowTipPanel] = useState(false);
  const [selectedTip, setSelectedTip] = useState<number>(10);
  const [justTipped, setJustTipped] = useState(false);

  // Recruiter Contact Form
  const [showContactForm, setShowContactForm] = useState(false);
  const [recruiterName, setRecruiterName] = useState('');
  const [company, setCompany] = useState('');
  const [roleTitle, setRoleTitle] = useState('Summer Internship / New Grad SWE');
  const [email, setEmail] = useState('');
  const [recruiterMsg, setRecruiterMsg] = useState('');
  const [contactError, setContactError] = useState('');

  // Discussion Form
  const [commentAuthor, setCommentAuthor] = useState('');
  const [commentKind, setCommentKind] = useState<CommentKind>('Cheer');
  const [commentText, setCommentText] = useState('');
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyAuthor, setReplyAuthor] = useState('');
  const [replyText, setReplyText] = useState('');

  // Wishlist Form
  const [wishTitle, setWishTitle] = useState('');
  const [wishDetail, setWishDetail] = useState('');
  const [wishAuthor, setWishAuthor] = useState('');
  const [wishInitialStatus, setWishInitialStatus] = useState<WishlistStatus>('Building Next');

  // Build Log Form (Builder Studio)
  const [logVersion, setLogVersion] = useState('v0.5');
  const [logTitle, setLogTitle] = useState('');
  const [logSummary, setLogSummary] = useState('');
  const [logNextGoal, setLogNextGoal] = useState('');

  useEffect(() => {
    setShowTipPanel(false);
    setJustTipped(false);
    setShowContactForm(false);
    setContactError('');
    setRecruiterMsg(
      `Hi ${project.builderName.split(' ')[0]}, I explored ${project.title} on Crafty and would love to chat about engineering roles on our team.`
    );
  }, [project.id, project.builderName, project.title]);

  const handleConfirmTip = () => {
    onSendTip(project.id, selectedTip, project.builderName);
    setJustTipped(true);
    setShowTipPanel(false);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recruiterName.trim() || !company.trim() || !email.trim()) {
      setContactError('Please enter your name, company, and work email.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setContactError('Please enter a valid work email address.');
      return;
    }
    setContactError('');
    onSubmitRecruiterInquiry({
      projectId: project.id,
      builderId: project.builderId,
      builderName: project.builderName,
      recruiterName: recruiterName.trim(),
      company: company.trim(),
      roleTitle: roleTitle.trim() || 'Engineering Role',
      email: email.trim(),
      message: recruiterMsg.trim(),
    });
    setShowContactForm(false);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    const author =
      perspective === 'builder'
        ? project.builderName
        : commentAuthor.trim() || 'Fellow Builder';
    onAddComment(project.id, {
      authorName: author,
      kind: commentKind,
      text: commentText.trim(),
    });
    setCommentText('');
  };

  const handleReplySubmit = (e: React.FormEvent, commentId: string) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    const isBuilder = perspective === 'builder';
    const author = isBuilder
      ? project.builderName
      : replyAuthor.trim() || 'Community Member';
    onAddReply(project.id, commentId, {
      authorName: author,
      isBuilder,
      text: replyText.trim(),
    });
    setReplyText('');
    setReplyingToId(null);
  };

  const handleWishlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishTitle.trim()) return;
    const isBuilder = perspective === 'builder';
    onAddWishlistItem(project.id, {
      title: wishTitle.trim(),
      detail: wishDetail.trim() || 'Suggested via Crafty Product Studio.',
      authorName: isBuilder ? project.builderName : wishAuthor.trim() || 'Supporter',
      status: isBuilder ? wishInitialStatus : 'Requested',
    });
    setWishTitle('');
    setWishDetail('');
  };

  const handleBuildLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logTitle.trim() || !logSummary.trim()) return;
    onAddBuildLog(project.id, {
      version: logVersion.trim() || 'v0.5',
      title: logTitle.trim(),
      summary: logSummary.trim(),
      nextGoal: logNextGoal.trim() || 'Gather feedback from followers for the next release.',
    });
    setLogTitle('');
    setLogSummary('');
    setLogNextGoal('');
  };

  const sortedWishlist = [...engagement.wishlist].sort((a, b) => {
    const rank = { 'Building Next': 0, Requested: 1, Shipped: 2 };
    if (rank[a.status] !== rank[b.status]) return rank[a.status] - rank[b.status];
    return b.votes - a.votes;
  });

  return (
    <div className="space-y-6">
      {/* Top Studio Bar: Back + Perspective Switcher + Share */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-9.5 items-center gap-1.5 rounded-lg border border-[#DBDBDB] bg-white px-3.5 text-sm font-semibold text-[#262626] transition-colors hover:bg-[#EFEFEF] whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Explore</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Audience / Builder Studio Perspective Toggle */}
          <div
            role="group"
            aria-label="Product Studio perspective"
            className="inline-flex items-center rounded-lg border border-[#DBDBDB] bg-white p-0.5"
          >
            <button
              type="button"
              onClick={() => setPerspective('audience')}
              aria-pressed={perspective === 'audience'}
              className={`h-8 rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                perspective === 'audience'
                  ? 'bg-[#262626] text-white'
                  : 'text-[#737373] hover:text-[#262626]'
              }`}
            >
              Audience
            </button>
            <button
              type="button"
              onClick={() => setPerspective('builder')}
              aria-pressed={perspective === 'builder'}
              className={`h-8 rounded-md px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                perspective === 'builder'
                  ? 'ig-gradient-cta text-white'
                  : 'text-[#737373] hover:text-[#262626]'
              }`}
            >
              Builder Studio
            </button>
          </div>

          <button
            type="button"
            onClick={() => onShareProject(project)}
            className="inline-flex h-9.5 items-center gap-1.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-xs font-semibold text-[#262626] transition-colors hover:bg-[#EFEFEF] whitespace-nowrap cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
            <span>Share Link</span>
          </button>
        </div>
      </div>

      {/* Perspective Context Banner (only when Builder Studio mode is active) */}
      {perspective === 'builder' && (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-[#DD2A7B]/25 bg-gradient-to-r from-[#FFF8EE] via-[#FFF2F7] to-[#F7F2FF] px-4 py-3 text-xs sm:text-sm text-[#262626]">
          <p>
            <strong className="font-semibold">Builder Studio active.</strong>{' '}
            <span className="text-[#555555]">
              You can thank supporters in Discussion, move Feature Wishlist items across roadmap
              statuses, and publish new versioned Build Logs.
            </span>
          </p>
          <button
            type="button"
            onClick={() => setPerspective('audience')}
            className="self-start sm:self-auto text-xs font-semibold text-[#0095F6] hover:text-[#1877F2] whitespace-nowrap cursor-pointer"
          >
            Switch to Audience
          </button>
        </div>
      )}

      {/* Main Split Layout: Primary Story + Studio Tabs (Left 8 cols) & Builder / Recruiter Sidebar (Right 4 cols) */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12 items-start">
        {/* Left Main Column */}
        <div className="xl:col-span-8 space-y-6">
          {/* Hero Showcase Card */}
          <section className="overflow-hidden rounded-2xl border border-[#DBDBDB] bg-white">
            <div className="border-b border-[#EFEFEF]">
              <ProjectBanner
                variant={project.bannerVariant}
                title={project.title}
                techStack={project.techStack}
              />
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              {/* Quiet Unboxed Metadata Row */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#737373]">
                <span className="font-semibold text-[#C13584]">{project.hackathon}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
                {project.shippedLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{project.shippedLabel}</span>
                  </>
                )}
                {project.awardLabel && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#262626]">{project.awardLabel}</span>
                  </>
                )}
                {team && (
                  <>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() => onViewTeamHub(team.id)}
                      className="inline-flex items-center gap-1 font-semibold text-[#0095F6] hover:underline cursor-pointer"
                    >
                      <Building2 className="h-3 w-3" aria-hidden="true" />
                      <span>{team.name}</span>
                    </button>
                  </>
                )}
              </div>

              {/* Title, Pitch & Upvote */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#262626] text-balance">
                    {project.title}
                  </h1>
                  <p className="text-[15px] sm:text-base text-[#555555] leading-relaxed">
                    {project.pitch}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleUpvote(project.id)}
                  aria-pressed={isUpvoted}
                  className={`inline-flex h-11 min-w-[82px] items-center justify-center gap-2 rounded-lg border px-4 text-sm font-bold tabular-nums transition-all shrink-0 cursor-pointer ${
                    isUpvoted
                      ? 'border-[#FF3040]/30 bg-[#FFF0F1] text-[#FF3040]'
                      : 'border-[#DBDBDB] bg-white text-[#262626] hover:border-[#FF3040]/40 hover:bg-[#FFF5F6] hover:text-[#FF3040]'
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isUpvoted ? 'fill-[#FF3040] text-[#FF3040]' : ''}`}
                    aria-hidden="true"
                  />
                  <span>{project.upvotes}</span>
                </button>
              </div>

              {/* Primary Action Row */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ig-gradient-cta inline-flex h-10 items-center gap-2 rounded-lg px-4.5 text-sm font-semibold text-white shadow-xs transition-all whitespace-nowrap"
                >
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Launch Live Demo</span>
                </a>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#DBDBDB] bg-[#EFEFEF] px-4 text-sm font-semibold text-[#262626] transition-colors hover:bg-[#E2E2E2] whitespace-nowrap"
                >
                  <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>View GitHub Repo</span>
                </a>

                <button
                  type="button"
                  onClick={() => onToggleFollow(project.id)}
                  aria-pressed={Boolean(engagement.followingByMe)}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-4 text-sm font-semibold transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                    engagement.followingByMe
                      ? 'border-[#0095F6] bg-[#0095F6] text-white'
                      : 'border-[#DBDBDB] bg-white text-[#262626] hover:border-[#0095F6]/50 hover:text-[#0095F6]'
                  }`}
                >
                  {engagement.followingByMe ? (
                    <BellRing className="h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <Bell className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>
                    {engagement.followingByMe ? 'Following' : 'Follow Updates'} (
                    {engagement.followersCount})
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowTipPanel((prev) => !prev);
                    setJustTipped(false);
                  }}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-lg border px-3.5 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    showTipPanel || tippedAmount > 0
                      ? 'border-[#FA7E1E]/40 bg-[#FFF7EE] text-[#C25500]'
                      : 'border-[#DBDBDB] bg-white text-[#262626] hover:border-[#FA7E1E]/40 hover:bg-[#FFF7EE]'
                  }`}
                >
                  <Coffee className="h-4 w-4 text-[#FA7E1E] shrink-0" aria-hidden="true" />
                  <span>
                    {tippedAmount > 0 ? `Supported ($${tippedAmount})` : 'Tip Builder'}
                  </span>
                </button>
              </div>

              {/* Inline Tip Drawer */}
              {showTipPanel && (
                <div className="rounded-xl border border-[#FA7E1E]/30 bg-[#FFF9F2] p-4 space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-[#262626]">
                      Fuel {project.builderName.split(' ')[0]}&apos;s next build iteration
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowTipPanel(false)}
                      className="text-xs font-semibold text-[#737373] hover:text-[#262626] cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    {TIP_OPTIONS.map((opt) => (
                      <button
                        key={opt.amount}
                        type="button"
                        onClick={() => setSelectedTip(opt.amount)}
                        className={`rounded-lg border px-3 py-2 text-left transition-all cursor-pointer ${
                          selectedTip === opt.amount
                            ? 'border-[#DD2A7B] bg-white ring-1 ring-[#DD2A7B]/30'
                            : 'border-[#DBDBDB] bg-white/80 hover:bg-white'
                        }`}
                      >
                        <div className="font-display text-base font-bold text-[#262626] tabular-nums">
                          {opt.label}
                        </div>
                        <div className="text-xs text-[#737373]">{opt.caption}</div>
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleConfirmTip}
                      className="ig-gradient-cta inline-flex h-9 items-center rounded-lg px-4 text-xs font-semibold text-white cursor-pointer"
                    >
                      Send ${selectedTip} Tip
                    </button>
                  </div>
                </div>
              )}

              {justTipped && (
                <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-sm font-medium text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  <span>Tip recorded! Thanks for cheering {project.builderName} on.</span>
                </div>
              )}

              {/* 4 One-Tap Encouragement Reactions */}
              <div className="border-t border-[#EFEFEF] pt-5 space-y-2.5">
                <div className="flex items-center justify-between text-xs text-[#737373]">
                  <span className="font-semibold text-[#262626]">
                    Send one-tap encouragement
                  </span>
                  <span>Helps keep builders motivated to ship v2</span>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {REACTIONS.map(({ key, label, Icon }) => {
                    const active = engagement.myReactions.includes(key);
                    const count = engagement.reactions[key] || 0;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => onToggleReaction(project.id, key)}
                        aria-pressed={active}
                        className={`flex h-10 items-center justify-between gap-2 rounded-lg border px-3 text-xs font-semibold transition-all cursor-pointer ${
                          active
                            ? 'border-[#DD2A7B]/45 bg-[#FFF5F8] text-[#C13584]'
                            : 'border-[#DBDBDB] bg-[#FAFAFA] text-[#262626] hover:bg-white hover:border-[#BDBDBD]'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <Icon
                            className={`h-3.5 w-3.5 shrink-0 ${
                              active ? 'text-[#DD2A7B]' : 'text-[#737373]'
                            }`}
                          />
                          <span className="truncate">{label}</span>
                        </span>
                        <span className="font-mono tabular-nums">{count}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Problem Solved & Stack */}
              <div className="border-t border-[#EFEFEF] pt-5 space-y-4">
                <div className="space-y-1.5">
                  <h2 className="font-display text-base font-bold text-[#262626]">
                    Problem Solved
                  </h2>
                  <p className="text-[15px] leading-relaxed text-[#555555]">
                    {project.problemSolved}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#737373]">
                  <span className="font-semibold text-[#262626]">Tech &amp; AI Stack:</span>
                  {project.techStack.map((tech, idx) => (
                    <React.Fragment key={tech}>
                      {idx > 0 && <span aria-hidden="true">·</span>}
                      <span className="font-mono text-[#00376B]">{tech}</span>
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Interactive 3-Tab Studio Workspace */}
          <section className="rounded-2xl border border-[#DBDBDB] bg-white overflow-hidden">
            {/* Tabs Header */}
            <div
              role="tablist"
              aria-label="Product Studio interaction tabs"
              className="flex border-b border-[#DBDBDB] bg-[#FAFAFA] px-4 sm:px-6 overflow-x-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'discussion'}
                onClick={() => setActiveTab('discussion')}
                className={`relative inline-flex items-center gap-2 px-4 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'discussion'
                    ? 'text-[#262626]'
                    : 'text-[#737373] hover:text-[#262626]'
                }`}
              >
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>Discussion &amp; Cheers</span>
                <span className="font-mono text-xs text-[#8E8E8E] tabular-nums">
                  {engagement.comments.length}
                </span>
                {activeTab === 'discussion' && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#262626]" />
                )}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'wishlist'}
                onClick={() => setActiveTab('wishlist')}
                className={`relative inline-flex items-center gap-2 px-4 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'wishlist'
                    ? 'text-[#262626]'
                    : 'text-[#737373] hover:text-[#262626]'
                }`}
              >
                <ListChecks className="h-4 w-4" aria-hidden="true" />
                <span>Feature Wishlist</span>
                <span className="font-mono text-xs text-[#8E8E8E] tabular-nums">
                  {engagement.wishlist.length}
                </span>
                {activeTab === 'wishlist' && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#262626]" />
                )}
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'buildlog'}
                onClick={() => setActiveTab('buildlog')}
                className={`relative inline-flex items-center gap-2 px-4 py-3.5 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'buildlog'
                    ? 'text-[#262626]'
                    : 'text-[#737373] hover:text-[#262626]'
                }`}
              >
                <ScrollText className="h-4 w-4" aria-hidden="true" />
                <span>Build Log</span>
                <span className="font-mono text-xs text-[#8E8E8E] tabular-nums">
                  {engagement.buildLogs.length}
                </span>
                {activeTab === 'buildlog' && (
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#262626]" />
                )}
              </button>
            </div>

            <div className="p-5 sm:p-6">
              {/* TAB 1: Discussion & Cheers */}
              {activeTab === 'discussion' && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleCommentSubmit}
                    className="rounded-xl border border-[#EFEFEF] bg-[#FAFAFA] p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {(['Cheer', 'Feedback', 'Question'] as CommentKind[]).map((kind) => (
                          <button
                            key={kind}
                            type="button"
                            onClick={() => setCommentKind(kind)}
                            className={`h-7.5 rounded-md px-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                              commentKind === kind
                                ? 'bg-[#262626] text-white'
                                : 'bg-white border border-[#DBDBDB] text-[#555555] hover:text-[#262626]'
                            }`}
                          >
                            {kind}
                          </button>
                        ))}
                      </div>
                      {perspective === 'audience' && (
                        <input
                          type="text"
                          value={commentAuthor}
                          onChange={(e) => setCommentAuthor(e.target.value)}
                          placeholder="Your name (optional)"
                          aria-label="Your name"
                          className="h-8 w-44 rounded-md border border-[#DBDBDB] bg-white px-2.5 text-xs text-[#262626] focus:border-[#DD2A7B] focus:outline-none"
                        />
                      )}
                    </div>

                    <textarea
                      rows={2}
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      placeholder={
                        perspective === 'builder'
                          ? `Post a quick note as ${project.builderName}...`
                          : `Leave encouragement, feedback, or a question for ${project.builderName.split(' ')[0]}...`
                      }
                      className="w-full rounded-lg border border-[#DBDBDB] bg-white p-3 text-sm text-[#262626] placeholder:text-[#8E8E8E] focus:border-[#DD2A7B] focus:outline-none"
                    />

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0095F6] px-4 text-xs font-semibold text-white hover:bg-[#1877F2] cursor-pointer"
                      >
                        <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Post {commentKind}</span>
                      </button>
                    </div>
                  </form>

                  {engagement.comments.length > 0 ? (
                    <div className="space-y-4">
                      {engagement.comments.map((comment) => (
                        <div
                          key={comment.id}
                          className="rounded-xl border border-[#EFEFEF] bg-white p-4 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                              <span className="font-bold text-[#262626]">
                                {comment.authorName}
                              </span>
                              {comment.authorRole && (
                                <>
                                  <span className="text-[#DBDBDB]" aria-hidden="true">
                                    ·
                                  </span>
                                  <span className="text-[#737373]">{comment.authorRole}</span>
                                </>
                              )}
                              <span className="text-[#DBDBDB]" aria-hidden="true">
                                ·
                              </span>
                              <span className="font-semibold text-[#C13584]">
                                {comment.kind}
                              </span>
                              <span className="text-[#DBDBDB]" aria-hidden="true">
                                ·
                              </span>
                              <span className="text-[#8E8E8E]">{comment.createdAt}</span>
                            </div>

                            {comment.builderAppreciated && (
                              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                                <Heart className="h-3 w-3 fill-emerald-600 text-emerald-600" />
                                <span>Builder appreciated</span>
                              </span>
                            )}
                          </div>

                          <p className="text-sm leading-relaxed text-[#262626]">{comment.text}</p>

                          <div className="flex flex-wrap items-center gap-4 text-xs">
                            <button
                              type="button"
                              onClick={() => onToggleCommentLike(project.id, comment.id)}
                              className={`inline-flex items-center gap-1 font-semibold tabular-nums cursor-pointer ${
                                comment.likedByMe
                                  ? 'text-[#FF3040]'
                                  : 'text-[#737373] hover:text-[#262626]'
                              }`}
                            >
                              <Heart
                                className={`h-3.5 w-3.5 ${
                                  comment.likedByMe ? 'fill-[#FF3040]' : ''
                                }`}
                              />
                              <span>{comment.likes}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setReplyingToId(
                                  replyingToId === comment.id ? null : comment.id
                                )
                              }
                              className="font-semibold text-[#737373] hover:text-[#262626] cursor-pointer"
                            >
                              Reply
                            </button>

                            {perspective === 'builder' && (
                              <button
                                type="button"
                                onClick={() =>
                                  onToggleBuilderAppreciate(project.id, comment.id)
                                }
                                className={`inline-flex items-center gap-1 font-semibold cursor-pointer ${
                                  comment.builderAppreciated
                                    ? 'text-emerald-700'
                                    : 'text-[#0095F6] hover:text-[#1877F2]'
                                }`}
                              >
                                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>
                                  {comment.builderAppreciated
                                    ? 'Thanked by Builder'
                                    : 'Mark Builder Appreciated'}
                                </span>
                              </button>
                            )}
                          </div>

                          {/* Threaded Replies */}
                          {comment.replies.length > 0 && (
                            <div className="ml-4 space-y-2.5 border-l border-[#EFEFEF] pl-4 pt-1">
                              {comment.replies.map((reply) => (
                                <div key={reply.id} className="space-y-1 text-sm">
                                  <div className="flex flex-wrap items-center gap-x-2 text-xs">
                                    <span className="font-bold text-[#262626]">
                                      {reply.authorName}
                                    </span>
                                    {reply.isBuilder && (
                                      <span className="font-semibold text-[#C13584]">
                                        Builder
                                      </span>
                                    )}
                                    <span className="text-[#DBDBDB]" aria-hidden="true">
                                      ·
                                    </span>
                                    <span className="text-[#8E8E8E]">{reply.createdAt}</span>
                                  </div>
                                  <p className="text-sm text-[#555555]">{reply.text}</p>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Inline Reply Input */}
                          {replyingToId === comment.id && (
                            <form
                              onSubmit={(e) => handleReplySubmit(e, comment.id)}
                              className="ml-4 flex flex-col gap-2 rounded-lg bg-[#FAFAFA] p-3 border border-[#EFEFEF]"
                            >
                              <div className="flex items-center gap-2">
                                <CornerDownRight className="h-3.5 w-3.5 text-[#8E8E8E] shrink-0" />
                                {perspective === 'audience' && (
                                  <input
                                    type="text"
                                    value={replyAuthor}
                                    onChange={(e) => setReplyAuthor(e.target.value)}
                                    placeholder="Your name"
                                    className="h-8 w-36 rounded-md border border-[#DBDBDB] bg-white px-2 text-xs"
                                  />
                                )}
                                <input
                                  type="text"
                                  value={replyText}
                                  onChange={(e) => setReplyText(e.target.value)}
                                  placeholder={
                                    perspective === 'builder'
                                      ? `Reply as ${project.builderName}...`
                                      : 'Write a reply...'
                                  }
                                  className="h-8 flex-1 rounded-md border border-[#DBDBDB] bg-white px-2.5 text-xs text-[#262626] focus:border-[#0095F6] focus:outline-none"
                                />
                                <button
                                  type="submit"
                                  className="h-8 rounded-md bg-[#262626] px-3 text-xs font-semibold text-white hover:bg-black cursor-pointer"
                                >
                                  Send
                                </button>
                              </div>
                            </form>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="py-8 text-center text-sm text-[#737373]">
                      No notes yet—be the first to cheer on {project.builderName}!
                    </p>
                  )}
                </div>
              )}

              {/* TAB 2: Feature Wishlist */}
              {activeTab === 'wishlist' && (
                <div className="space-y-6">
                  <form
                    onSubmit={handleWishlistSubmit}
                    className="rounded-xl border border-[#EFEFEF] bg-[#FAFAFA] p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#262626]">
                        {perspective === 'builder'
                          ? 'Add a roadmap milestone'
                          : 'Suggest a feature for v2'}
                      </span>
                      {perspective === 'builder' ? (
                        <select
                          value={wishInitialStatus}
                          onChange={(e) =>
                            setWishInitialStatus(e.target.value as WishlistStatus)
                          }
                          className="h-8 rounded-md border border-[#DBDBDB] bg-white px-2 text-xs font-semibold text-[#262626]"
                        >
                          {WISHLIST_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      ) : (
                        <input
                          type="text"
                          value={wishAuthor}
                          onChange={(e) => setWishAuthor(e.target.value)}
                          placeholder="Your name (optional)"
                          className="h-8 w-44 rounded-md border border-[#DBDBDB] bg-white px-2.5 text-xs"
                        />
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <input
                        type="text"
                        value={wishTitle}
                        onChange={(e) => setWishTitle(e.target.value)}
                        placeholder="Feature title (e.g. Dark mode export)"
                        className="h-9.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={wishDetail}
                        onChange={(e) => setWishDetail(e.target.value)}
                        placeholder="Why would this help?"
                        className="h-9.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-sm text-[#262626] focus:border-[#DD2A7B] focus:outline-none"
                      />
                    </div>

                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#262626] px-4 text-xs font-semibold text-white hover:bg-black cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {perspective === 'builder' ? 'Add Milestone' : 'Submit Idea'}
                        </span>
                      </button>
                    </div>
                  </form>

                  <div className="space-y-3">
                    {sortedWishlist.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-start gap-3.5 rounded-xl border border-[#EFEFEF] bg-white p-4"
                      >
                        <button
                          type="button"
                          onClick={() => onToggleWishlistVote(project.id, item.id)}
                          aria-pressed={Boolean(item.votedByMe)}
                          className={`flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg border text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                            item.votedByMe
                              ? 'border-[#DD2A7B]/40 bg-[#FFF5F8] text-[#C13584]'
                              : 'border-[#DBDBDB] bg-[#FAFAFA] text-[#262626] hover:border-[#BDBDBD]'
                          }`}
                        >
                          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{item.votes}</span>
                        </button>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="font-display text-sm sm:text-base font-bold text-[#262626]">
                              {item.title}
                            </h3>

                            {perspective === 'builder' ? (
                              <select
                                value={item.status}
                                onChange={(e) =>
                                  onUpdateWishlistStatus(
                                    project.id,
                                    item.id,
                                    e.target.value as WishlistStatus
                                  )
                                }
                                aria-label={`Update status for ${item.title}`}
                                className="h-7.5 rounded-md border border-[#DBDBDB] bg-[#FAFAFA] px-2 text-xs font-semibold text-[#262626] cursor-pointer"
                              >
                                {WISHLIST_STATUSES.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <span
                                className={`text-xs font-semibold ${
                                  item.status === 'Shipped'
                                    ? 'text-emerald-700'
                                    : item.status === 'Building Next'
                                    ? 'text-[#0095F6]'
                                    : 'text-[#737373]'
                                }`}
                              >
                                {item.status}
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-[#555555]">{item.detail}</p>
                          <div className="text-xs text-[#8E8E8E]">
                            Suggested by {item.authorName} · {item.createdAt}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: Build Log */}
              {activeTab === 'buildlog' && (
                <div className="space-y-6">
                  {perspective === 'builder' ? (
                    <form
                      onSubmit={handleBuildLogSubmit}
                      className="rounded-xl border border-[#DD2A7B]/25 bg-[#FFF9FB] p-4 space-y-3"
                    >
                      <div className="text-xs font-semibold text-[#C13584]">
                        Publish a new Build Log update to {engagement.followersCount} followers
                      </div>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
                        <input
                          type="text"
                          value={logVersion}
                          onChange={(e) => setLogVersion(e.target.value)}
                          placeholder="v0.5"
                          className="sm:col-span-3 h-9.5 rounded-lg border border-[#DBDBDB] bg-white px-3 font-mono text-sm text-[#262626]"
                        />
                        <input
                          type="text"
                          value={logTitle}
                          onChange={(e) => setLogTitle(e.target.value)}
                          placeholder="Headline (e.g. Shipped instant WAV export)"
                          className="sm:col-span-9 h-9.5 rounded-lg border border-[#DBDBDB] bg-white px-3 text-sm text-[#262626]"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={logSummary}
                        onChange={(e) => setLogSummary(e.target.value)}
                        placeholder="What changed or improved in this update?"
                        className="w-full rounded-lg border border-[#DBDBDB] bg-white p-3 text-sm text-[#262626]"
                      />
                      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                        <input
                          type="text"
                          value={logNextGoal}
                          onChange={(e) => setLogNextGoal(e.target.value)}
                          placeholder="Next goal (e.g. Add keyboard shortcuts)"
                          className="h-9.5 flex-1 rounded-lg border border-[#DBDBDB] bg-white px-3 text-sm text-[#262626]"
                        />
                        <button
                          type="submit"
                          className="ig-gradient-cta inline-flex h-9.5 items-center justify-center gap-1.5 rounded-lg px-4 text-xs font-semibold text-white whitespace-nowrap cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Publish Log</span>
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex items-center justify-between rounded-xl border border-[#EFEFEF] bg-[#FAFAFA] px-4 py-3 text-xs text-[#555555]">
                      <span>
                        Following progress updates from{' '}
                        <strong className="text-[#262626]">{project.builderName}</strong>.
                      </span>
                      <button
                        type="button"
                        onClick={() => setPerspective('builder')}
                        className="font-semibold text-[#0095F6] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        Try posting in Builder Studio →
                      </button>
                    </div>
                  )}

                  <div className="space-y-4">
                    {engagement.buildLogs.map((entry) => (
                      <article
                        key={entry.id}
                        className="rounded-xl border border-[#EFEFEF] bg-white p-4 sm:p-5 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-mono font-bold text-[#C13584]">
                              {entry.version}
                            </span>
                            <span className="text-[#DBDBDB]" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#737373]">{entry.dateLabel}</span>
                          </div>

                          <button
                            type="button"
                            onClick={() => onToggleBuildLogCheer(project.id, entry.id)}
                            aria-pressed={Boolean(entry.cheeredByMe)}
                            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                              entry.cheeredByMe
                                ? 'border-[#FA7E1E]/40 bg-[#FFF7EE] text-[#C25500]'
                                : 'border-[#DBDBDB] bg-white text-[#555555] hover:text-[#262626]'
                            }`}
                          >
                            <Flame
                              className={`h-3.5 w-3.5 ${
                                entry.cheeredByMe ? 'text-[#FA7E1E]' : 'text-[#8E8E8E]'
                              }`}
                            />
                            <span>Cheer · {entry.cheers}</span>
                          </button>
                        </div>

                        <h3 className="font-display text-base font-bold text-[#262626]">
                          {entry.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#555555]">{entry.summary}</p>
                        <div className="pt-1 text-xs text-[#737373]">
                          <span className="font-semibold text-[#262626]">Next goal:</span>{' '}
                          {entry.nextGoal}
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Right Sidebar Column: Builder Profile + Team Affiliation + Recruiter Action Box */}
        <aside className="xl:col-span-4 space-y-5">
          {/* Builder & Recruiter Action Card */}
          <section className="rounded-2xl border border-[#DBDBDB] bg-white p-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={() => onViewBuilderProfile(project.builderId)}
                className={`shrink-0 rounded-full cursor-pointer transition-transform hover:scale-105 ${
                  project.openToHire ? 'ig-story-ring p-[2.5px]' : 'p-[2px] bg-[#DBDBDB]'
                }`}
              >
                <div className="rounded-full bg-white p-[2px]">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full text-sm font-bold text-white ${project.builderAvatarColor}`}
                    aria-hidden="true"
                  >
                    {getInitials(project.builderName)}
                  </div>
                </div>
              </button>

              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => onViewBuilderProfile(project.builderId)}
                  className="font-display text-base font-bold text-[#262626] hover:text-[#0095F6] truncate block text-left cursor-pointer"
                >
                  {project.builderName}
                </button>
                <div className="text-xs text-[#737373] truncate">{project.builderRole}</div>
                <div className="mt-1 flex items-center gap-2 text-xs">
                  {project.openToHire && (
                    <span className="font-semibold text-emerald-700">
                      Open to Internships / Hire
                    </span>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onViewBuilderProfile(project.builderId)}
              className="flex h-9.5 w-full items-center justify-center rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] text-xs font-semibold text-[#262626] hover:bg-[#EFEFEF] cursor-pointer"
            >
              View Builder Page &amp; Past Works
            </button>

            {/* Recruiter Contact Section */}
            <div className="border-t border-[#EFEFEF] pt-4 space-y-3">
              <div className="space-y-1">
                <h2 className="font-display text-sm font-bold text-[#262626]">
                  Interested in hiring {project.builderName}?
                </h2>
                <p className="text-xs text-[#737373]">
                  Reach out directly for internships, new-grad roles, or founding builder chats.
                </p>
              </div>

              {existingInquiry ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>Contact request sent</span>
                  </div>
                  <p className="text-[#555555]">
                    Sent for <strong>{existingInquiry.company}</strong> ({existingInquiry.roleTitle}
                    ).
                  </p>
                </div>
              ) : !showContactForm ? (
                <button
                  type="button"
                  onClick={() => setShowContactForm(true)}
                  className="flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-[#0095F6] px-4 text-xs font-semibold text-white hover:bg-[#1877F2] cursor-pointer"
                >
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Request Contact (Recruiter)</span>
                </button>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-2.5">
                  {contactError && (
                    <p className="rounded-md bg-[#FFF0F1] border border-[#FF3040]/30 px-2.5 py-1.5 text-xs font-medium text-[#D62976]">
                      {contactError}
                    </p>
                  )}
                  <input
                    type="text"
                    value={recruiterName}
                    onChange={(e) => setRecruiterName(e.target.value)}
                    placeholder="Your Name *"
                    className="h-9 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-xs"
                  />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company / Team *"
                    className="h-9 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-xs"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Work Email *"
                    className="h-9 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-xs"
                  />
                  <input
                    type="text"
                    value={roleTitle}
                    onChange={(e) => setRoleTitle(e.target.value)}
                    placeholder="Role / Opportunity"
                    className="h-9 w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] px-3 text-xs"
                  />
                  <textarea
                    rows={3}
                    value={recruiterMsg}
                    onChange={(e) => setRecruiterMsg(e.target.value)}
                    className="w-full rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] p-2.5 text-xs"
                  />
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowContactForm(false)}
                      className="text-xs font-semibold text-[#737373] hover:text-[#262626] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0095F6] px-3.5 text-xs font-semibold text-white hover:bg-[#1877F2] cursor-pointer"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send Request</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </section>

          {/* Affiliated Club / Team Card */}
          {team && (
            <section className="rounded-2xl border border-[#DBDBDB] bg-white p-5 space-y-3">
              <div className="text-[11px] font-semibold text-[#8E8E8E]">
                Built with {team.type}
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold text-white ${team.accentColor}`}
                >
                  {team.name
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join('')
                    .toUpperCase()}
                </span>
                <div className="min-w-0">
                  <div className="font-display text-sm font-bold text-[#262626] truncate">
                    {team.name}
                  </div>
                  <div className="text-xs text-[#737373] truncate">{team.location}</div>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[#555555]">{team.tagline}</p>
              <button
                type="button"
                onClick={() => onViewTeamHub(team.id)}
                className="flex h-9 w-full items-center justify-center rounded-lg border border-[#DBDBDB] bg-[#FAFAFA] text-xs font-semibold text-[#0095F6] hover:bg-[#EFEFEF] cursor-pointer"
              >
                Open {team.name} Hub →
              </button>
            </section>
          )}
        </aside>
      </div>
    </div>
  );
};
