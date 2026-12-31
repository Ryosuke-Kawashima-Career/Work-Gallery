import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, SearchX } from 'lucide-react';
import { BuilderProfilePage } from './components/BuilderProfilePage';
import { BuildersDirectory } from './components/BuildersDirectory';
import { BuilderStoryStrip } from './components/BuilderStoryStrip';
import { CraftyLogo } from './components/CraftyLogo';
import { FilterBar } from './components/FilterBar';
import { Navbar, NavSection } from './components/Navbar';
import { OrganizerHub } from './components/OrganizerHub';
import { ProductStudioPage } from './components/ProductStudioPage';
import { ProjectCard } from './components/ProjectCard';
import { DiscoveryMode, Sidebar } from './components/Sidebar';
import { SubmitBuildModal } from './components/SubmitBuildModal';
import { TeamHubPage } from './components/TeamHubPage';
import { TeamsDirectory } from './components/TeamsDirectory';
import {
  createDefaultEngagement,
  INITIAL_ACTIVITY_REPORTS,
  INITIAL_ENGAGEMENTS,
  INITIAL_TEAMS,
} from './data/mockEngagementAndTeams';
import { INITIAL_BUILDERS, INITIAL_EVENTS, INITIAL_PROJECTS } from './data/mockProjects';
import {
  ActivityReport,
  ActivityReportType,
  BuilderProfile,
  BuilderTeam,
  CommentKind,
  EventSubmissionStatus,
  FilterCategory,
  OrganizerEvent,
  Project,
  ProjectEngagement,
  ReactionKey,
  RecruiterInquiry,
  SortOption,
  SubmitBuildPayload,
  TeamType,
  WishlistStatus,
} from './types/project';

const STORAGE_KEYS = {
  projects: 'crafty_v0_projects_v4',
  builders: 'crafty_v0_builders_v4',
  events: 'crafty_v0_events_v4',
  teams: 'crafty_v0_teams_v4',
  reports: 'crafty_v0_reports_v4',
  engagements: 'crafty_v0_engagements_v4',
  upvoted: 'crafty_v0_upvoted_ids',
  inquiries: 'crafty_v0_recruiter_inquiries',
  tips: 'crafty_v0_builder_tips',
  sidebarCollapsed: 'crafty_v0_sidebar_collapsed',
};

const AVATAR_COLORS = [
  'bg-[#DD2A7B]',
  'bg-[#8134AF]',
  'bg-[#0095F6]',
  'bg-[#FA7E1E]',
  'bg-[#515BD4]',
  'bg-[#E1306C]',
];

const TEAM_ACCENT_COLORS = [
  'bg-[#0095F6]',
  'bg-[#DD2A7B]',
  'bg-[#8134AF]',
  'bg-[#FA7E1E]',
  'bg-[#515BD4]',
];

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function slugifyName(name: string): string {
  return (
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `item-${Date.now()}`
  );
}

interface ParsedRoute {
  section: NavSection;
  builderId: string | null;
  teamId: string | null;
  projectId: string | null;
}

function parseRouteFromHash(): ParsedRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('project/')) {
    const id = decodeURIComponent(hash.slice('project/'.length));
    if (id) return { section: 'project', builderId: null, teamId: null, projectId: id };
  }
  if (hash.startsWith('builder/')) {
    const id = decodeURIComponent(hash.slice('builder/'.length));
    if (id) return { section: 'profile', builderId: id, teamId: null, projectId: null };
  }
  if (hash === 'builders') {
    return { section: 'builders', builderId: null, teamId: null, projectId: null };
  }
  if (hash.startsWith('team/')) {
    const id = decodeURIComponent(hash.slice('team/'.length));
    if (id) return { section: 'team', builderId: null, teamId: id, projectId: null };
  }
  if (hash === 'teams') {
    return { section: 'teams', builderId: null, teamId: null, projectId: null };
  }
  if (hash === 'organizers') {
    return { section: 'organizers', builderId: null, teamId: null, projectId: null };
  }
  return { section: 'explore', builderId: null, teamId: null, projectId: null };
}

export default function App() {
  const [events, setEvents] = useState<OrganizerEvent[]>(() =>
    loadFromStorage<OrganizerEvent[]>(STORAGE_KEYS.events, INITIAL_EVENTS)
  );
  const [builders, setBuilders] = useState<BuilderProfile[]>(() =>
    loadFromStorage<BuilderProfile[]>(STORAGE_KEYS.builders, INITIAL_BUILDERS)
  );
  const [projects, setProjects] = useState<Project[]>(() =>
    loadFromStorage<Project[]>(STORAGE_KEYS.projects, INITIAL_PROJECTS)
  );
  const [teams, setTeams] = useState<BuilderTeam[]>(() =>
    loadFromStorage<BuilderTeam[]>(STORAGE_KEYS.teams, INITIAL_TEAMS)
  );
  const [activityReports, setActivityReports] = useState<ActivityReport[]>(() =>
    loadFromStorage<ActivityReport[]>(STORAGE_KEYS.reports, INITIAL_ACTIVITY_REPORTS)
  );
  const [engagements, setEngagements] = useState<Record<string, ProjectEngagement>>(() =>
    loadFromStorage<Record<string, ProjectEngagement>>(
      STORAGE_KEYS.engagements,
      INITIAL_ENGAGEMENTS
    )
  );
  const [upvotedIds, setUpvotedIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.upvoted, [])
  );
  const [inquiries, setInquiries] = useState<Record<string, RecruiterInquiry>>(() =>
    loadFromStorage<Record<string, RecruiterInquiry>>(STORAGE_KEYS.inquiries, {})
  );
  const [tipsByProject, setTipsByProject] = useState<Record<string, number>>(() =>
    loadFromStorage<Record<string, number>>(STORAGE_KEYS.tips, {})
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() =>
    loadFromStorage<boolean>(STORAGE_KEYS.sidebarCollapsed, false)
  );

  const initialRoute = useMemo(() => parseRouteFromHash(), []);
  const [activeSection, setActiveSection] = useState<NavSection>(initialRoute.section);
  const [activeBuilderId, setActiveBuilderId] = useState<string | null>(
    initialRoute.builderId
  );
  const [activeTeamId, setActiveTeamId] = useState<string | null>(initialRoute.teamId);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(
    initialRoute.projectId
  );
  const [returnRoute, setReturnRoute] = useState<ParsedRoute>({
    section: 'explore',
    builderId: null,
    teamId: null,
    projectId: null,
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [discoveryMode, setDiscoveryMode] = useState<DiscoveryMode>('all');
  const [selectedHackathon, setSelectedHackathon] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [openToHireOnly, setOpenToHireOnly] = useState(false);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('trending');

  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [submitForBuilder, setSubmitForBuilder] = useState<BuilderProfile | null>(null);
  const [submitForHackathon, setSubmitForHackathon] = useState<string | null>(null);
  const [submitForTeamId, setSubmitForTeamId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseRouteFromHash();
      setActiveSection(next.section);
      setActiveBuilderId(next.builderId);
      setActiveTeamId(next.teamId);
      setActiveProjectId(next.projectId);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.events, JSON.stringify(events));
    } catch {
      // ignore quota errors
    }
  }, [events]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.builders, JSON.stringify(builders));
    } catch {
      // ignore quota errors
    }
  }, [builders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.projects, JSON.stringify(projects));
    } catch {
      // ignore quota errors
    }
  }, [projects]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.teams, JSON.stringify(teams));
    } catch {
      // ignore quota errors
    }
  }, [teams]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(activityReports));
    } catch {
      // ignore quota errors
    }
  }, [activityReports]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.engagements, JSON.stringify(engagements));
    } catch {
      // ignore quota errors
    }
  }, [engagements]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.upvoted, JSON.stringify(upvotedIds));
    } catch {
      // ignore quota errors
    }
  }, [upvotedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(inquiries));
    } catch {
      // ignore quota errors
    }
  }, [inquiries]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.tips, JSON.stringify(tipsByProject));
    } catch {
      // ignore quota errors
    }
  }, [tipsByProject]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.sidebarCollapsed,
        JSON.stringify(sidebarCollapsed)
      );
    } catch {
      // ignore quota errors
    }
  }, [sidebarCollapsed]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  // Route navigation helpers
  const navigateToExplore = () => {
    setActiveSection('explore');
    setActiveBuilderId(null);
    setActiveTeamId(null);
    setActiveProjectId(null);
    window.history.replaceState(null, '', '#explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBuilders = () => {
    setActiveSection('builders');
    setActiveBuilderId(null);
    setActiveTeamId(null);
    setActiveProjectId(null);
    window.history.replaceState(null, '', '#builders');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToTeams = () => {
    setActiveSection('teams');
    setActiveBuilderId(null);
    setActiveTeamId(null);
    setActiveProjectId(null);
    window.history.replaceState(null, '', '#teams');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToOrganizers = () => {
    setActiveSection('organizers');
    setActiveBuilderId(null);
    setActiveTeamId(null);
    setActiveProjectId(null);
    window.history.replaceState(null, '', '#organizers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBuilderProfile = (builderId: string) => {
    setActiveSection('profile');
    setActiveBuilderId(builderId);
    setActiveTeamId(null);
    setActiveProjectId(null);
    window.history.replaceState(null, '', `#builder/${encodeURIComponent(builderId)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToTeamHub = (teamId: string) => {
    setActiveSection('team');
    setActiveTeamId(teamId);
    setActiveBuilderId(null);
    setActiveProjectId(null);
    window.history.replaceState(null, '', `#team/${encodeURIComponent(teamId)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToProjectStudio = (project: Project) => {
    if (activeSection !== 'project') {
      setReturnRoute({
        section: activeSection,
        builderId: activeBuilderId,
        teamId: activeTeamId,
        projectId: null,
      });
    }
    setActiveSection('project');
    setActiveProjectId(project.id);
    window.history.replaceState(null, '', `#project/${encodeURIComponent(project.id)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateBackFromProject = () => {
    if (returnRoute.section === 'profile' && returnRoute.builderId) {
      navigateToBuilderProfile(returnRoute.builderId);
      return;
    }
    if (returnRoute.section === 'team' && returnRoute.teamId) {
      navigateToTeamHub(returnRoute.teamId);
      return;
    }
    if (returnRoute.section === 'organizers') {
      navigateToOrganizers();
      return;
    }
    if (returnRoute.section === 'builders') {
      navigateToBuilders();
      return;
    }
    if (returnRoute.section === 'teams') {
      navigateToTeams();
      return;
    }
    navigateToExplore();
  };

  // Upvote toggle
  const handleToggleUpvote = (projectId: string) => {
    const alreadyUpvoted = upvotedIds.includes(projectId);
    setUpvotedIds((prev) =>
      alreadyUpvoted ? prev.filter((id) => id !== projectId) : [...prev, projectId]
    );
    setProjects((prev) =>
      prev.map((item) =>
        item.id === projectId
          ? { ...item, upvotes: Math.max(0, item.upvotes + (alreadyUpvoted ? -1 : 1)) }
          : item
      )
    );
  };

  // Product Studio engagement updater
  const updateEngagement = (
    projectId: string,
    updater: (current: ProjectEngagement) => ProjectEngagement
  ) => {
    setEngagements((prev) => {
      const targetProject = projects.find((p) => p.id === projectId);
      const current =
        prev[projectId] ?? createDefaultEngagement(projectId, targetProject?.upvotes ?? 10);
      return {
        ...prev,
        [projectId]: updater(current),
      };
    });
  };

  const handleToggleProjectFollow = (projectId: string) => {
    const targetProject = projects.find((p) => p.id === projectId);
    const current =
      engagements[projectId] ??
      createDefaultEngagement(projectId, targetProject?.upvotes ?? 10);
    const nextFollowing = !current.followingByMe;

    updateEngagement(projectId, (eng) => ({
      ...eng,
      followingByMe: !eng.followingByMe,
      followersCount: Math.max(0, eng.followersCount + (eng.followingByMe ? -1 : 1)),
    }));

    if (targetProject) {
      showToast(
        nextFollowing
          ? `Following build updates for ${targetProject.title}.`
          : `Unfollowed updates for ${targetProject.title}.`
      );
    }
  };

  const handleToggleReaction = (projectId: string, key: ReactionKey) => {
    updateEngagement(projectId, (eng) => {
      const alreadyReacted = eng.myReactions.includes(key);
      return {
        ...eng,
        myReactions: alreadyReacted
          ? eng.myReactions.filter((k) => k !== key)
          : [...eng.myReactions, key],
        reactions: {
          ...eng.reactions,
          [key]: Math.max(0, eng.reactions[key] + (alreadyReacted ? -1 : 1)),
        },
      };
    });
  };

  const handleAddComment = (
    projectId: string,
    payload: { authorName: string; kind: CommentKind; text: string }
  ) => {
    updateEngagement(projectId, (eng) => ({
      ...eng,
      comments: [
        {
          id: `c-${Date.now()}`,
          authorName: payload.authorName,
          authorRole: 'Community Builder',
          kind: payload.kind,
          text: payload.text,
          createdAt: 'Just now',
          likes: 0,
          likedByMe: false,
          builderAppreciated: false,
          replies: [],
        },
        ...eng.comments,
      ],
    }));
    showToast('Posted note to Discussion & Cheers.');
  };

  const handleAddReply = (
    projectId: string,
    commentId: string,
    payload: { authorName: string; isBuilder: boolean; text: string }
  ) => {
    updateEngagement(projectId, (eng) => ({
      ...eng,
      comments: eng.comments.map((comment) =>
        comment.id === commentId
          ? {
              ...comment,
              replies: [
                ...comment.replies,
                {
                  id: `r-${Date.now()}`,
                  authorName: payload.authorName,
                  isBuilder: payload.isBuilder,
                  text: payload.text,
                  createdAt: 'Just now',
                },
              ],
            }
          : comment
      ),
    }));
    showToast(payload.isBuilder ? 'Posted builder reply.' : 'Added reply.');
  };

  const handleToggleCommentLike = (projectId: string, commentId: string) => {
    updateEngagement(projectId, (eng) => ({
      ...eng,
      comments: eng.comments.map((comment) =>
        comment.id === commentId
          ? {
              ...comment,
              likedByMe: !comment.likedByMe,
              likes: Math.max(0, comment.likes + (comment.likedByMe ? -1 : 1)),
            }
          : comment
      ),
    }));
  };

  const handleToggleBuilderAppreciate = (projectId: string, commentId: string) => {
    updateEngagement(projectId, (eng) => ({
      ...eng,
      comments: eng.comments.map((comment) =>
        comment.id === commentId
          ? { ...comment, builderAppreciated: !comment.builderAppreciated }
          : comment
      ),
    }));
  };

  const handleAddWishlistItem = (
    projectId: string,
    payload: {
      title: string;
      detail: string;
      authorName: string;
      status: WishlistStatus;
    }
  ) => {
    updateEngagement(projectId, (eng) => ({
      ...eng,
      wishlist: [
        {
          id: `w-${Date.now()}`,
          title: payload.title,
          detail: payload.detail,
          authorName: payload.authorName,
          votes: 1,
          votedByMe: true,
          status: payload.status,
          createdAt: 'Just now',
        },
        ...eng.wishlist,
      ],
    }));
    showToast(
      payload.status === 'Requested'
        ? 'Added idea to the Feature Wishlist.'
        : `Added "${payload.title}" to roadmap (${payload.status}).`
    );
  };

  const handleToggleWishlistVote = (projectId: string, itemId: string) => {
    updateEngagement(projectId, (eng) => ({
      ...eng,
      wishlist: eng.wishlist.map((item) =>
        item.id === itemId
          ? {
              ...item,
              votedByMe: !item.votedByMe,
              votes: Math.max(0, item.votes + (item.votedByMe ? -1 : 1)),
            }
          : item
      ),
    }));
  };

  const handleUpdateWishlistStatus = (
    projectId: string,
    itemId: string,
    status: WishlistStatus
  ) => {
    updateEngagement(projectId, (eng) => ({
      ...eng,
      wishlist: eng.wishlist.map((item) =>
        item.id === itemId ? { ...item, status } : item
      ),
    }));
    showToast(`Updated wishlist item status to "${status}".`);
  };

  const handleAddBuildLog = (
    projectId: string,
    payload: { version: string; title: string; summary: string; nextGoal: string }
  ) => {
    updateEngagement(projectId, (eng) => ({
      ...eng,
      buildLogs: [
        {
          id: `log-${Date.now()}`,
          version: payload.version,
          title: payload.title,
          summary: payload.summary,
          nextGoal: payload.nextGoal,
          dateLabel: 'Just now',
          cheers: 1,
          cheeredByMe: true,
        },
        ...eng.buildLogs,
      ],
    }));
    showToast(`Published build log ${payload.version}.`);
  };

  const handleToggleBuildLogCheer = (projectId: string, logId: string) => {
    updateEngagement(projectId, (eng) => ({
      ...eng,
      buildLogs: eng.buildLogs.map((log) =>
        log.id === logId
          ? {
              ...log,
              cheeredByMe: !log.cheeredByMe,
              cheers: Math.max(0, log.cheers + (log.cheeredByMe ? -1 : 1)),
            }
          : log
      ),
    }));
  };

  const handleShareProject = (project: Project) => {
    const url = `${window.location.origin}${window.location.pathname}#project/${encodeURIComponent(project.id)}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    showToast(`Copied share link for ${project.title}.`);
  };

  // Submit Build handler
  const handleSubmitBuild = (payload: SubmitBuildPayload) => {
    const existingBuilder =
      (payload.builderId && builders.find((b) => b.id === payload.builderId)) ||
      builders.find((b) => b.name.toLowerCase() === payload.builderName.toLowerCase());

    let resolvedBuilderId = existingBuilder?.id;
    const resolvedAvatarColor =
      existingBuilder?.avatarColor ?? AVATAR_COLORS[builders.length % AVATAR_COLORS.length];

    if (!existingBuilder) {
      resolvedBuilderId = slugifyName(payload.builderName);
      const handleBase = resolvedBuilderId.replace(/-/g, '.');
      const newBuilder: BuilderProfile = {
        id: resolvedBuilderId,
        name: payload.builderName,
        handle: handleBase,
        role: payload.builderRole,
        location: 'Remote / Campus',
        bio: `Shipping ${payload.category.toLowerCase()} and indie prototypes on Crafty.`,
        avatarColor: resolvedAvatarColor,
        openToHire: payload.openToHire,
        githubUrl: payload.githubUrl,
        joinedDate: 'Dec 2026',
      };
      setBuilders((prev) => [newBuilder, ...prev]);
    } else if (existingBuilder.openToHire !== payload.openToHire) {
      setBuilders((prev) =>
        prev.map((b) =>
          b.id === existingBuilder.id ? { ...b, openToHire: payload.openToHire } : b
        )
      );
    }

    const isEventDemoSubmission = Boolean(submitForHackathon);

    const newProject: Project = {
      id: `build-${Date.now()}`,
      title: payload.title,
      pitch: payload.pitch,
      problemSolved: payload.problemSolved,
      category: payload.category,
      hackathon: payload.hackathon,
      techStack: payload.techStack,
      builderId: resolvedBuilderId!,
      builderName: payload.builderName,
      builderRole: payload.builderRole,
      builderAvatarColor: resolvedAvatarColor,
      openToHire: payload.openToHire,
      upvotes: 1,
      demoUrl: payload.demoUrl,
      githubUrl: payload.githubUrl,
      bannerVariant: payload.bannerVariant,
      createdAt: new Date().toISOString(),
      shippedLabel: payload.shippedLabel || 'Dec 2026',
      isWinner: payload.category === 'Hackathon Winners',
      isPastArchive: false,
      eventStatus: isEventDemoSubmission ? 'pending' : 'published',
      organizerNote: isEventDemoSubmission
        ? 'Submitted directly into event queue — awaiting organizer approval.'
        : undefined,
      teamId: payload.teamId,
    };

    setProjects((prev) => [newProject, ...prev]);
    setUpvotedIds((prev) => [...prev, newProject.id]);

    if (activeSection === 'explore') {
      setSelectedCategory('All');
      setSelectedHackathon(null);
      setDiscoveryMode('all');
      setSearchQuery('');
      if (!newProject.openToHire) {
        setOpenToHireOnly(false);
      }
      setSortBy('newest');
    }

    const taggedTeam = payload.teamId
      ? teams.find((t) => t.id === payload.teamId)
      : undefined;

    if (isEventDemoSubmission) {
      showToast(`Added "${newProject.title}" to ${payload.hackathon} pending review queue.`);
    } else if (taggedTeam) {
      showToast(`Published "${newProject.title}" under ${taggedTeam.name}.`);
    } else if (submitForBuilder) {
      showToast(`Stored "${newProject.title}" on ${submitForBuilder.name}'s builder page.`);
    } else {
      showToast(`"${newProject.title}" is now live in the Crafty gallery.`);
    }

    setSubmitForBuilder(null);
    setSubmitForHackathon(null);
    setSubmitForTeamId(null);
  };

  // Teams & University Clubs handlers
  const handleRegisterTeam = (payload: {
    name: string;
    type: TeamType;
    location: string;
    tagline: string;
    leadName: string;
    focusAreas: string[];
  }) => {
    const id = slugifyName(payload.name);
    const uniqueId = teams.some((t) => t.id === id) ? `${id}-${Date.now()}` : id;
    const matchedBuilder = builders.find(
      (b) => b.name.toLowerCase() === payload.leadName.toLowerCase()
    );
    const accentColor = TEAM_ACCENT_COLORS[teams.length % TEAM_ACCENT_COLORS.length];

    const newTeam: BuilderTeam = {
      id: uniqueId,
      name: payload.name,
      handle: uniqueId,
      type: payload.type,
      location: payload.location,
      founded: 'Dec 2026',
      tagline: payload.tagline,
      description: `${payload.tagline} Organized by ${payload.leadName} on Crafty to report shipped builds, workshops, and demo days.`,
      accentColor,
      followersCount: 1,
      followingByMe: true,
      focusAreas: payload.focusAreas.length > 0 ? payload.focusAreas : ['Prototyping', 'Demo Days'],
      members: [
        {
          id: `mem-${Date.now()}`,
          builderId: matchedBuilder?.id,
          name: payload.leadName,
          role: payload.type === 'University Club' ? 'Club Lead' : 'Team Lead',
          avatarColor: matchedBuilder?.avatarColor ?? accentColor,
        },
      ],
    };

    setTeams((prev) => [newTeam, ...prev]);
    navigateToTeamHub(newTeam.id);
    showToast(`Registered ${newTeam.name} hub.`);
  };

  const handleToggleFollowTeam = (teamId: string) => {
    const target = teams.find((t) => t.id === teamId);
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId
          ? {
              ...team,
              followingByMe: !team.followingByMe,
              followersCount: Math.max(
                0,
                team.followersCount + (team.followingByMe ? -1 : 1)
              ),
            }
          : team
      )
    );
    if (target) {
      showToast(
        target.followingByMe
          ? `Unfollowed ${target.name}.`
          : `Following ${target.name} updates.`
      );
    }
  };

  const handleShareTeam = (team: BuilderTeam) => {
    const url = `${window.location.origin}${window.location.pathname}#team/${encodeURIComponent(team.id)}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    showToast(`Copied link to ${team.name} hub.`);
  };

  const handleCopySemesterDigest = (
    team: BuilderTeam,
    teamBuilds: Project[],
    teamReports: ActivityReport[]
  ) => {
    const awardsCount = teamBuilds.filter((b) => b.isWinner || b.awardLabel).length;
    const totalLikes = teamBuilds.reduce((sum, b) => sum + b.upvotes, 0);

    const lines: string[] = [
      `# ${team.name} — Crafty Activity & Product Digest`,
      `${team.type} · ${team.location}`,
      `${team.tagline}`,
      '',
      `Summary: ${teamBuilds.length} shipped builds · ${teamReports.length} activity reports · ${awardsCount} hackathon awards · ${totalLikes} community likes`,
      '',
      '## Shipped Products',
      ...(teamBuilds.length > 0
        ? teamBuilds.map(
            (b) =>
              `- **${b.title}** (${b.hackathon}${b.awardLabel ? ` · ${b.awardLabel}` : ''}) — ${b.pitch} | Demo: ${b.demoUrl}`
          )
        : ['- No linked builds yet.']),
      '',
      '## Activity Reports',
      ...(teamReports.length > 0
        ? teamReports.map(
            (r) =>
              `- [${r.type} · ${r.termOrDate}] **${r.title}** (${r.impactMetric}) — ${r.summary}`
          )
        : ['- No activity reports logged yet.']),
    ];

    const digest = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(digest).catch(() => {});
    }
    showToast(`Copied ${team.name} semester digest to clipboard.`);
  };

  const handleLinkExistingProject = (projectId: string, teamId: string) => {
    const project = projects.find((p) => p.id === projectId);
    const team = teams.find((t) => t.id === teamId);
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, teamId } : p))
    );
    if (project && team) {
      showToast(`Linked "${project.title}" to ${team.name}.`);
    }
  };

  const handlePublishActivityReport = (payload: {
    teamId: string;
    type: ActivityReportType;
    title: string;
    termOrDate: string;
    summary: string;
    impactMetric: string;
    linkedProjectId?: string;
  }) => {
    const created: ActivityReport = {
      id: `rep-${Date.now()}`,
      teamId: payload.teamId,
      type: payload.type,
      title: payload.title,
      termOrDate: payload.termOrDate,
      summary: payload.summary,
      impactMetric: payload.impactMetric,
      linkedProjectId: payload.linkedProjectId,
      cheers: 1,
      cheeredByMe: true,
      comments: [],
    };
    setActivityReports((prev) => [created, ...prev]);
    showToast(`Published ${payload.type} report.`);
  };

  const handleToggleReportCheer = (reportId: string) => {
    setActivityReports((prev) =>
      prev.map((report) =>
        report.id === reportId
          ? {
              ...report,
              cheeredByMe: !report.cheeredByMe,
              cheers: Math.max(0, report.cheers + (report.cheeredByMe ? -1 : 1)),
            }
          : report
      )
    );
  };

  const handleAddReportComment = (
    reportId: string,
    payload: { authorName: string; text: string }
  ) => {
    setActivityReports((prev) =>
      prev.map((report) =>
        report.id === reportId
          ? {
              ...report,
              comments: [
                ...report.comments,
                {
                  id: `rc-${Date.now()}`,
                  authorName: payload.authorName,
                  text: payload.text,
                  createdAt: 'Just now',
                },
              ],
            }
          : report
      )
    );
    showToast('Added comment to activity report.');
  };

  const handleAddTeamMember = (
    teamId: string,
    payload: { name: string; role: string; builderId?: string }
  ) => {
    const matchedBuilder = payload.builderId
      ? builders.find((b) => b.id === payload.builderId)
      : builders.find((b) => b.name.toLowerCase() === payload.name.toLowerCase());

    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId
          ? {
              ...team,
              members: [
                ...team.members,
                {
                  id: `mem-${Date.now()}`,
                  builderId: matchedBuilder?.id,
                  name: payload.name,
                  role: payload.role,
                  avatarColor:
                    matchedBuilder?.avatarColor ??
                    AVATAR_COLORS[team.members.length % AVATAR_COLORS.length],
                },
              ],
            }
          : team
      )
    );
    showToast(`Added ${payload.name} to the team roster.`);
  };

  // Organizer Management Actions
  const handleUpdateProjectStatus = (projectId: string, status: EventSubmissionStatus) => {
    const target = projects.find((p) => p.id === projectId);
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, eventStatus: status } : p))
    );
    if (target) {
      showToast(
        status === 'published'
          ? `Approved & published "${target.title}" to the live gallery.`
          : `Hidden "${target.title}" from the public gallery.`
      );
    }
  };

  const handleAssignAward = (projectId: string, awardLabel: string) => {
    const target = projects.find((p) => p.id === projectId);
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              awardLabel: awardLabel || undefined,
              isWinner: Boolean(awardLabel),
              eventStatus: awardLabel ? 'published' : p.eventStatus,
            }
          : p
      )
    );
    if (target) {
      showToast(
        awardLabel
          ? `Awarded "${awardLabel}" to ${target.title}.`
          : `Removed prize badge from ${target.title}.`
      );
    }
  };

  const handleTogglePinInEvent = (projectId: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? { ...p, pinnedInEvent: !p.pinnedInEvent } : p
      )
    );
  };

  const handleSaveOrganizerNote = (projectId: string, note: string) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, organizerNote: note } : p))
    );
    showToast('Saved judge note.');
  };

  const handleToggleEventIntake = (eventId: string) => {
    const target = events.find((e) => e.id === eventId);
    setEvents((prev) =>
      prev.map((e) =>
        e.id === eventId ? { ...e, submissionsOpen: !e.submissionsOpen } : e
      )
    );
    if (target) {
      showToast(
        target.submissionsOpen
          ? `Closed submissions for ${target.name}.`
          : `Reopened submissions for ${target.name}.`
      );
    }
  };

  const handleCreateEvent = (data: Omit<OrganizerEvent, 'id' | 'inviteSlug'>) => {
    const slug = slugifyName(data.name);
    const created: OrganizerEvent = {
      ...data,
      id: slug,
      inviteSlug: slug,
    };
    setEvents((prev) => [created, ...prev]);
    showToast(`Created organizer space for ${created.name}.`);
  };

  const handleCopyEventInviteLink = (event: OrganizerEvent) => {
    const url = `${window.location.origin}${window.location.pathname}#submit?event=${event.inviteSlug}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    showToast(`Copied participant submission link for ${event.name}.`);
  };

  const handleSendTip = (projectId: string, amount: number, builderName: string) => {
    setTipsByProject((prev) => ({
      ...prev,
      [projectId]: (prev[projectId] || 0) + amount,
    }));
    showToast(`Sent a $${amount} tip to ${builderName}.`);
  };

  const handleSubmitRecruiterInquiry = (
    inquiryData: Omit<RecruiterInquiry, 'id' | 'submittedAt'>
  ) => {
    const record: RecruiterInquiry = {
      ...inquiryData,
      id: `inq-${Date.now()}`,
      submittedAt: new Date().toISOString(),
    };
    setInquiries((prev) => {
      const next = { ...prev, [inquiryData.projectId]: record };
      if (inquiryData.builderId) {
        next[`builder:${inquiryData.builderId}`] = record;
      }
      return next;
    });
    showToast(`Contact request sent to ${inquiryData.builderName}.`);
  };

  const handleShareProfile = (builder: BuilderProfile) => {
    const url = `${window.location.origin}${window.location.pathname}#builder/${encodeURIComponent(builder.id)}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    showToast(`Copied link to @${builder.handle}'s builder page.`);
  };

  // Derived collections & counts
  const teamsById = useMemo(
    () =>
      teams.reduce<Record<string, BuilderTeam>>((acc, t) => {
        acc[t.id] = t;
        return acc;
      }, {}),
    [teams]
  );

  const openToHireBuilderCount = useMemo(
    () => builders.filter((b) => b.openToHire).length,
    [builders]
  );

  const pendingReviewCount = useMemo(
    () => projects.filter((p) => p.eventStatus === 'pending').length,
    [projects]
  );

  const contactedCount = useMemo(() => {
    const uniqueIds = new Set<string>();
    Object.values(inquiries).forEach((inq) => {
      uniqueIds.add(inq.builderId || inq.projectId);
    });
    return uniqueIds.size;
  }, [inquiries]);

  const publishedProjects = useMemo(
    () =>
      projects.filter((p) => !p.eventStatus || p.eventStatus === 'published'),
    [projects]
  );

  const galleryProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const shouldIncludeArchive =
      Boolean(query) || Boolean(selectedHackathon) || discoveryMode === 'liked';

    const pool = shouldIncludeArchive
      ? publishedProjects
      : publishedProjects.filter((p) => !p.isPastArchive);

    const matches = pool.filter((project) => {
      if (discoveryMode === 'liked' && !upvotedIds.includes(project.id)) {
        return false;
      }
      if (
        selectedHackathon &&
        project.hackathon.toLowerCase() !== selectedHackathon.toLowerCase()
      ) {
        return false;
      }
      if (selectedCategory !== 'All' && project.category !== selectedCategory) {
        return false;
      }
      if (openToHireOnly && !project.openToHire) {
        return false;
      }
      if (!query) return true;

      const teamName = project.teamId ? teamsById[project.teamId]?.name ?? '' : '';
      const haystack = [
        project.title,
        project.pitch,
        project.hackathon,
        project.category,
        project.builderName,
        teamName,
        ...project.techStack,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });

    return [...matches].sort((a, b) => {
      if (recruiterMode && sortBy === 'trending' && a.openToHire !== b.openToHire) {
        return a.openToHire ? -1 : 1;
      }
      if (sortBy === 'most-upvoted') {
        return b.upvotes - a.upvotes;
      }
      if (sortBy === 'newest') {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      const scoreA = a.upvotes + (a.isWinner ? 25 : 0);
      const scoreB = b.upvotes + (b.isWinner ? 25 : 0);
      return scoreB - scoreA;
    });
  }, [
    publishedProjects,
    discoveryMode,
    upvotedIds,
    selectedHackathon,
    searchQuery,
    selectedCategory,
    openToHireOnly,
    recruiterMode,
    sortBy,
    teamsById,
  ]);

  const totalUpvotes = useMemo(
    () => publishedProjects.reduce((sum, p) => sum + p.upvotes, 0),
    [publishedProjects]
  );

  const activeProject = useMemo(
    () =>
      activeProjectId
        ? projects.find((p) => p.id === activeProjectId) ?? null
        : null,
    [projects, activeProjectId]
  );

  const activeProjectEngagement = useMemo(() => {
    if (!activeProject) return null;
    return (
      engagements[activeProject.id] ??
      createDefaultEngagement(activeProject.id, activeProject.upvotes)
    );
  }, [activeProject, engagements]);

  const activeBuilder = useMemo(
    () =>
      activeBuilderId
        ? builders.find((b) => b.id === activeBuilderId) ?? builders[0] ?? null
        : null,
    [builders, activeBuilderId]
  );

  const activeBuilderProjects = useMemo(
    () =>
      activeBuilder
        ? publishedProjects.filter((p) => p.builderId === activeBuilder.id)
        : [],
    [publishedProjects, activeBuilder]
  );

  const activeTeam = useMemo(
    () =>
      activeTeamId
        ? teams.find((t) => t.id === activeTeamId) ?? teams[0] ?? null
        : null,
    [teams, activeTeamId]
  );

  const activeTeamReports = useMemo(
    () =>
      activeTeam
        ? activityReports.filter((r) => r.teamId === activeTeam.id)
        : [],
    [activityReports, activeTeam]
  );

  const handleClearDiscoveryFilters = () => {
    setDiscoveryMode('all');
    setSelectedHackathon(null);
    setSelectedCategory('All');
    setOpenToHireOnly(false);
    setSearchQuery('');
  };

  return (
    <div id="top" className="min-h-screen flex bg-[#FAFAFA] text-[#262626]">
      {/* Desktop Collapsible Discovery Sidebar + Mobile Slide-Over Drawer */}
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        activeSection={activeSection}
        discoveryMode={discoveryMode}
        selectedHackathon={selectedHackathon}
        selectedCategory={selectedCategory}
        openToHireOnly={openToHireOnly}
        recruiterMode={recruiterMode}
        pendingReviewCount={pendingReviewCount}
        openToHireBuilderCount={openToHireBuilderCount}
        contactedCount={contactedCount}
        publishedProjects={publishedProjects}
        upvotedIds={upvotedIds}
        events={events}
        teams={teams}
        activeTeamId={activeTeamId}
        onSelectDiscoveryMode={(mode) => {
          setDiscoveryMode(mode);
          if (activeSection !== 'explore') {
            navigateToExplore();
          }
        }}
        onSelectHackathon={(eventName) => {
          setSelectedHackathon((prev) => (prev === eventName ? null : eventName));
          if (activeSection !== 'explore') {
            navigateToExplore();
          }
        }}
        onSelectCategory={(category) => {
          setSelectedCategory(category);
          if (activeSection !== 'explore') {
            navigateToExplore();
          }
        }}
        onClearFilters={handleClearDiscoveryFilters}
        onToggleOpenToHireOnly={() => {
          setOpenToHireOnly((prev) => !prev);
          if (activeSection !== 'explore') {
            navigateToExplore();
          }
        }}
        onToggleRecruiterMode={() => setRecruiterMode((prev) => !prev)}
        onNavigateExplore={navigateToExplore}
        onNavigateBuilders={navigateToBuilders}
        onNavigateTeams={navigateToTeams}
        onNavigateTeam={navigateToTeamHub}
        onNavigateOrganizers={navigateToOrganizers}
      />

      {/* Right Shell Column: 3-Zone Top Bar + Main Content + Footer */}
      <div className="flex-1 min-w-0 flex flex-col">
        <Navbar
          activeSection={activeSection}
          pendingReviewCount={pendingReviewCount}
          onNavigateExplore={navigateToExplore}
          onNavigateBuilders={navigateToBuilders}
          onNavigateTeams={navigateToTeams}
          onNavigateOrganizers={navigateToOrganizers}
          searchQuery={searchQuery}
          onSearchChange={(val) => {
            setSearchQuery(val);
            if (
              val.trim() &&
              activeSection !== 'explore' &&
              activeSection !== 'builders' &&
              activeSection !== 'teams'
            ) {
              navigateToExplore();
            }
          }}
          recruiterMode={recruiterMode}
          onToggleRecruiterMode={() => setRecruiterMode((prev) => !prev)}
          onOpenSubmitModal={() => {
            setSubmitForBuilder(activeSection === 'profile' ? activeBuilder : null);
            setSubmitForTeamId(activeSection === 'team' ? activeTeam?.id ?? null : null);
            setSubmitForHackathon(null);
            setIsSubmitModalOpen(true);
          }}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          openToHireCount={openToHireBuilderCount}
        />

        <main className="flex-1 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-8 pt-6 pb-16 space-y-7">
          {/* VIEW 1: Full-Page Interactive Product Studio (#project/<id>) */}
          {activeSection === 'project' && activeProject && activeProjectEngagement ? (
            <ProductStudioPage
              project={activeProject}
              team={activeProject.teamId ? teamsById[activeProject.teamId] : undefined}
              engagement={activeProjectEngagement}
              isUpvoted={upvotedIds.includes(activeProject.id)}
              existingInquiry={
                inquiries[activeProject.id] ||
                inquiries[`builder:${activeProject.builderId}`]
              }
              tippedAmount={tipsByProject[activeProject.id] || 0}
              onBack={navigateBackFromProject}
              onToggleUpvote={handleToggleUpvote}
              onToggleFollow={handleToggleProjectFollow}
              onToggleReaction={handleToggleReaction}
              onAddComment={handleAddComment}
              onAddReply={handleAddReply}
              onToggleCommentLike={handleToggleCommentLike}
              onToggleBuilderAppreciate={handleToggleBuilderAppreciate}
              onAddWishlistItem={handleAddWishlistItem}
              onToggleWishlistVote={handleToggleWishlistVote}
              onUpdateWishlistStatus={handleUpdateWishlistStatus}
              onAddBuildLog={handleAddBuildLog}
              onToggleBuildLogCheer={handleToggleBuildLogCheer}
              onSendTip={handleSendTip}
              onShareProject={handleShareProject}
              onViewBuilderProfile={navigateToBuilderProfile}
              onViewTeamHub={navigateToTeamHub}
              onSubmitRecruiterInquiry={handleSubmitRecruiterInquiry}
            />
          ) : activeSection === 'teams' ? (
            /* VIEW 2: Builder Teams & University Clubs Directory (#teams) */
            <TeamsDirectory
              teams={teams}
              projects={publishedProjects}
              reports={activityReports}
              searchQuery={searchQuery}
              onSelectTeam={navigateToTeamHub}
              onRegisterTeam={handleRegisterTeam}
            />
          ) : activeSection === 'team' && activeTeam ? (
            /* VIEW 3: Dedicated Team / University Club Hub (#team/<id>) */
            <TeamHubPage
              team={activeTeam}
              allProjects={publishedProjects}
              builders={builders}
              reports={activeTeamReports}
              upvotedIds={upvotedIds}
              recruiterMode={recruiterMode}
              onBackToTeams={navigateToTeams}
              onToggleFollowTeam={handleToggleFollowTeam}
              onShareTeam={handleShareTeam}
              onCopySemesterDigest={handleCopySemesterDigest}
              onSelectProject={navigateToProjectStudio}
              onSelectBuilder={navigateToBuilderProfile}
              onToggleUpvote={handleToggleUpvote}
              onOpenSubmitForTeam={(team) => {
                setSubmitForBuilder(null);
                setSubmitForHackathon(null);
                setSubmitForTeamId(team.id);
                setIsSubmitModalOpen(true);
              }}
              onLinkExistingProject={handleLinkExistingProject}
              onPublishActivityReport={handlePublishActivityReport}
              onToggleReportCheer={handleToggleReportCheer}
              onAddReportComment={handleAddReportComment}
              onAddMember={handleAddTeamMember}
            />
          ) : activeSection === 'organizers' ? (
            /* VIEW 4: Event Organizer Management Console (#organizers) */
            <OrganizerHub
              events={events}
              projects={projects}
              upvotedIds={upvotedIds}
              recruiterMode={recruiterMode}
              onUpdateProjectStatus={handleUpdateProjectStatus}
              onAssignAward={handleAssignAward}
              onTogglePinInEvent={handleTogglePinInEvent}
              onSaveOrganizerNote={handleSaveOrganizerNote}
              onToggleEventIntake={handleToggleEventIntake}
              onCreateEvent={handleCreateEvent}
              onOpenSubmitForEvent={(eventName) => {
                setSubmitForBuilder(null);
                setSubmitForTeamId(null);
                setSubmitForHackathon(eventName);
                setIsSubmitModalOpen(true);
              }}
              onSelectProject={navigateToProjectStudio}
              onSelectBuilder={navigateToBuilderProfile}
              onToggleUpvote={handleToggleUpvote}
              onCopyInviteLink={handleCopyEventInviteLink}
            />
          ) : activeSection === 'profile' && activeBuilder ? (
            /* VIEW 5: Dedicated Builder Profile Page (#builder/<id>) */
            <BuilderProfilePage
              builder={activeBuilder}
              builderProjects={activeBuilderProjects}
              upvotedIds={upvotedIds}
              recruiterMode={recruiterMode}
              existingInquiry={
                inquiries[`builder:${activeBuilder.id}`] ||
                activeBuilderProjects.map((p) => inquiries[p.id]).find(Boolean)
              }
              onBackToExplore={navigateToExplore}
              onViewAllBuilders={navigateToBuilders}
              onToggleUpvote={handleToggleUpvote}
              onSelectProject={navigateToProjectStudio}
              onAddPastBuild={(builder) => {
                setSubmitForBuilder(builder);
                setSubmitForHackathon(null);
                setSubmitForTeamId(null);
                setIsSubmitModalOpen(true);
              }}
              onShareProfile={handleShareProfile}
              onSubmitRecruiterInquiry={handleSubmitRecruiterInquiry}
            />
          ) : activeSection === 'builders' ? (
            /* VIEW 6: All Builders Directory (#builders) */
            <BuildersDirectory
              builders={builders}
              projects={publishedProjects}
              recruiterMode={recruiterMode}
              searchQuery={searchQuery}
              onSelectBuilder={navigateToBuilderProfile}
              onBackToExplore={navigateToExplore}
            />
          ) : (
            /* VIEW 7: Explore Project Gallery (#explore) */
            <>
              <section className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#DBDBDB] pb-5">
                <div className="max-w-2xl space-y-1.5">
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#262626] text-balance">
                    Vibe-coded prototypes,{' '}
                    <span className="ig-gradient-text">ready to play and hire.</span>
                  </h1>
                  <p className="text-sm sm:text-[15px] text-[#555555] leading-relaxed">
                    Discover student builds, university club showcases, and hackathon winners—open
                    any build to cheer the creator, suggest features, or request recruiter contact.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-[#737373] shrink-0">
                  <span className="tabular-nums">
                    <strong className="font-display font-bold text-[#262626]">
                      {publishedProjects.length}
                    </strong>{' '}
                    builds
                  </span>
                  <span className="tabular-nums">
                    <strong className="font-display font-bold text-[#C13584]">
                      {openToHireBuilderCount}
                    </strong>{' '}
                    open to hire
                  </span>
                  <span className="tabular-nums">
                    <strong className="font-display font-bold text-[#262626]">
                      {teams.length}
                    </strong>{' '}
                    clubs &amp; teams
                  </span>
                  <span className="tabular-nums">
                    <strong className="font-display font-bold text-[#262626]">
                      {totalUpvotes}
                    </strong>{' '}
                    likes
                  </span>
                </div>
              </section>

              {/* Builder Profiles Strip */}
              <BuilderStoryStrip
                builders={builders}
                projects={publishedProjects}
                recruiterMode={recruiterMode}
                onSelectBuilder={navigateToBuilderProfile}
                onViewAllBuilders={navigateToBuilders}
              />

              {/* Filter Bar */}
              <FilterBar
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                openToHireOnly={openToHireOnly}
                onToggleOpenToHireOnly={() => setOpenToHireOnly((prev) => !prev)}
                sortBy={sortBy}
                onSortChange={setSortBy}
                recruiterMode={recruiterMode}
                visibleCount={galleryProjects.length}
                openToHireCount={openToHireBuilderCount}
                activeHackathon={selectedHackathon}
                discoveryMode={discoveryMode}
                onClearSidebarFilters={() => {
                  setDiscoveryMode('all');
                  setSelectedHackathon(null);
                }}
              />

              {/* Responsive 3/2/1-Column Project Gallery Grid */}
              {galleryProjects.length > 0 ? (
                <section
                  aria-label="Project gallery"
                  className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {galleryProjects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      team={project.teamId ? teamsById[project.teamId] : undefined}
                      isUpvoted={upvotedIds.includes(project.id)}
                      recruiterMode={recruiterMode}
                      onToggleUpvote={handleToggleUpvote}
                      onSelect={navigateToProjectStudio}
                      onSelectBuilder={navigateToBuilderProfile}
                      onSelectTeam={navigateToTeamHub}
                    />
                  ))}
                </section>
              ) : (
                <section className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#DBDBDB] bg-white px-6 py-16 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFEFEF] text-[#737373]">
                    <SearchX className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-display text-lg font-bold text-[#262626]">
                    No builds match your filters
                  </h2>
                  <p className="mt-1.5 max-w-md text-sm text-[#737373]">
                    Try clearing your search query, switching tracks, or resetting your active
                    hackathon and liked filters.
                  </p>
                  <button
                    type="button"
                    onClick={handleClearDiscoveryFilters}
                    className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg bg-[#262626] px-4 text-sm font-semibold text-white transition-colors hover:bg-black cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Reset Filters</span>
                  </button>
                </section>
              )}
            </>
          )}
        </main>

        {/* Clean Footer */}
        <footer className="border-t border-[#DBDBDB] bg-white">
          <div className="mx-auto flex max-w-[1280px] flex-col gap-3 px-4 py-5 text-sm text-[#737373] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5">
              <CraftyLogo size="sm" />
              <span aria-hidden="true">·</span>
              <span className="text-xs sm:text-sm">Shipped by vibe. Discovered by teams.</span>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
              <button
                type="button"
                onClick={navigateToBuilders}
                className="text-[#262626] hover:text-[#0095F6] transition-colors cursor-pointer whitespace-nowrap"
              >
                Builders
              </button>
              <button
                type="button"
                onClick={navigateToTeams}
                className="text-[#262626] hover:text-[#0095F6] transition-colors cursor-pointer whitespace-nowrap"
              >
                Teams &amp; Clubs
              </button>
              <button
                type="button"
                onClick={navigateToOrganizers}
                className="text-[#262626] hover:text-[#C13584] transition-colors cursor-pointer whitespace-nowrap"
              >
                Organizer Console
              </button>
              <button
                type="button"
                onClick={() => {
                  setSubmitForBuilder(null);
                  setSubmitForHackathon(null);
                  setSubmitForTeamId(null);
                  setIsSubmitModalOpen(true);
                }}
                className="text-[#0095F6] hover:text-[#1877F2] transition-colors cursor-pointer whitespace-nowrap"
              >
                Submit a Build
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Submit Build Modal */}
      <SubmitBuildModal
        isOpen={isSubmitModalOpen}
        teams={teams}
        prefilledBuilder={submitForBuilder}
        prefilledHackathon={submitForHackathon}
        prefilledTeamId={submitForTeamId}
        onClose={() => {
          setIsSubmitModalOpen(false);
          setSubmitForBuilder(null);
          setSubmitForHackathon(null);
          setSubmitForTeamId(null);
        }}
        onSubmitBuild={handleSubmitBuild}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl bg-[#262626] px-4 py-3 text-sm font-medium text-white shadow-xl"
        >
          <CheckCircle2 className="h-4 w-4 text-[#FA7E1E] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
