import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, SearchX } from 'lucide-react';
import { BuilderProfilePage } from './components/BuilderProfilePage';
import { BuildersDirectory } from './components/BuildersDirectory';
import { BuilderStoryStrip } from './components/BuilderStoryStrip';
import { FilterBar } from './components/FilterBar';
import { Navbar, NavSection } from './components/Navbar';
import { OrganizerHub } from './components/OrganizerHub';
import { ProjectCard } from './components/ProjectCard';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { SubmitBuildModal } from './components/SubmitBuildModal';
import { INITIAL_BUILDERS, INITIAL_EVENTS, INITIAL_PROJECTS } from './data/mockProjects';
import {
  BuilderProfile,
  EventSubmissionStatus,
  FilterCategory,
  OrganizerEvent,
  Project,
  RecruiterInquiry,
  SortOption,
  SubmitBuildPayload,
} from './types/project';

const STORAGE_KEYS = {
  projects: 'crafty_v0_projects_v3',
  builders: 'crafty_v0_builders_v3',
  events: 'crafty_v0_events_v3',
  upvoted: 'crafty_v0_upvoted_ids',
  inquiries: 'crafty_v0_recruiter_inquiries',
  tips: 'crafty_v0_builder_tips',
};

const AVATAR_COLORS = [
  'bg-[#DD2A7B]',
  'bg-[#8134AF]',
  'bg-[#0095F6]',
  'bg-[#FA7E1E]',
  'bg-[#515BD4]',
  'bg-[#E1306C]',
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

function parseRouteFromHash(): { section: NavSection; builderId: string | null } {
  const hash = window.location.hash.replace(/^#/, '');
  if (hash.startsWith('builder/')) {
    const id = decodeURIComponent(hash.slice('builder/'.length));
    if (id) return { section: 'profile', builderId: id };
  }
  if (hash === 'builders') {
    return { section: 'builders', builderId: null };
  }
  if (hash === 'organizers') {
    return { section: 'organizers', builderId: null };
  }
  return { section: 'explore', builderId: null };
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
  const [upvotedIds, setUpvotedIds] = useState<string[]>(() =>
    loadFromStorage<string[]>(STORAGE_KEYS.upvoted, [])
  );
  const [inquiries, setInquiries] = useState<Record<string, RecruiterInquiry>>(() =>
    loadFromStorage<Record<string, RecruiterInquiry>>(STORAGE_KEYS.inquiries, {})
  );
  const [tipsByProject, setTipsByProject] = useState<Record<string, number>>(() =>
    loadFromStorage<Record<string, number>>(STORAGE_KEYS.tips, {})
  );

  const initialRoute = useMemo(() => parseRouteFromHash(), []);
  const [activeSection, setActiveSection] = useState<NavSection>(initialRoute.section);
  const [activeBuilderId, setActiveBuilderId] = useState<string | null>(
    initialRoute.builderId
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('All');
  const [openToHireOnly, setOpenToHireOnly] = useState(false);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('trending');

  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [submitForBuilder, setSubmitForBuilder] = useState<BuilderProfile | null>(null);
  const [submitForHackathon, setSubmitForHackathon] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseRouteFromHash();
      setActiveSection(next.section);
      setActiveBuilderId(next.builderId);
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
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const navigateToExplore = () => {
    setActiveSection('explore');
    setActiveBuilderId(null);
    window.history.replaceState(null, '', '#explore');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBuilders = () => {
    setActiveSection('builders');
    setActiveBuilderId(null);
    window.history.replaceState(null, '', '#builders');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToOrganizers = () => {
    setActiveSection('organizers');
    setActiveBuilderId(null);
    window.history.replaceState(null, '', '#organizers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBuilderProfile = (builderId: string) => {
    setSelectedProjectId(null);
    setActiveSection('profile');
    setActiveBuilderId(builderId);
    window.history.replaceState(null, '', `#builder/${encodeURIComponent(builderId)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
    };

    setProjects((prev) => [newProject, ...prev]);
    setUpvotedIds((prev) => [...prev, newProject.id]);

    if (activeSection === 'explore') {
      setSelectedCategory('All');
      setSearchQuery('');
      if (!newProject.openToHire) {
        setOpenToHireOnly(false);
      }
      setSortBy('newest');
    }

    if (isEventDemoSubmission) {
      showToast(`Added "${newProject.title}" to ${payload.hackathon} pending review queue!`);
    } else if (submitForBuilder) {
      showToast(`Stored "${newProject.title}" on ${submitForBuilder.name}'s builder page!`);
    } else {
      showToast(`"${newProject.title}" is now live in the Crafty gallery!`);
    }

    setSubmitForBuilder(null);
    setSubmitForHackathon(null);
  };

  // Organizer Management Actions (sync live with Explore & Builder Pages)
  const handleUpdateProjectStatus = (projectId: string, status: EventSubmissionStatus) => {
    const target = projects.find((p) => p.id === projectId);
    setProjects((prev) =>
      prev.map((p) => (p.id === projectId ? { ...p, eventStatus: status } : p))
    );
    if (target) {
      showToast(
        status === 'published'
          ? `Approved & published "${target.title}" to the live gallery!`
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
          ? `Awarded "${awardLabel}" to ${target.title}!`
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
    showToast(`Created organizer space for ${created.name}!`);
  };

  const handleCopyEventInviteLink = (event: OrganizerEvent) => {
    const url = `${window.location.origin}${window.location.pathname}#submit?event=${event.inviteSlug}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    showToast(`Copied participant submission link for ${event.name}!`);
  };

  const handleSendTip = (projectId: string, amount: number, builderName: string) => {
    setTipsByProject((prev) => ({
      ...prev,
      [projectId]: (prev[projectId] || 0) + amount,
    }));
    showToast(`Sent a $${amount} tip to ${builderName}!`);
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
    showToast(`Copied link to @${builder.handle}'s builder page!`);
  };

  const openToHireBuilderCount = useMemo(
    () => builders.filter((b) => b.openToHire).length,
    [builders]
  );

  // Only published builds appear in public Explore gallery & Builder pages
  const publishedProjects = useMemo(
    () =>
      projects.filter(
        (p) => !p.eventStatus || p.eventStatus === 'published'
      ),
    [projects]
  );

  const galleryProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const pool = query
      ? publishedProjects
      : publishedProjects.filter((p) => !p.isPastArchive);

    const matches = pool.filter((project) => {
      if (selectedCategory !== 'All' && project.category !== selectedCategory) {
        return false;
      }
      if (openToHireOnly && !project.openToHire) {
        return false;
      }
      if (!query) return true;

      const haystack = [
        project.title,
        project.pitch,
        project.hackathon,
        project.category,
        project.builderName,
        ...project.techStack,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });

    const sorted = [...matches].sort((a, b) => {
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

    return sorted;
  }, [publishedProjects, searchQuery, selectedCategory, openToHireOnly, recruiterMode, sortBy]);

  const totalUpvotes = useMemo(
    () => publishedProjects.reduce((sum, p) => sum + p.upvotes, 0),
    [publishedProjects]
  );

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) ?? null,
    [projects, selectedProjectId]
  );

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

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setOpenToHireOnly(false);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#262626]">
      <Navbar
        activeSection={activeSection}
        onNavigateExplore={navigateToExplore}
        onNavigateBuilders={navigateToBuilders}
        onNavigateOrganizers={navigateToOrganizers}
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if ((activeSection === 'profile' || activeSection === 'organizers') && val.trim()) {
            setActiveSection('explore');
            setActiveBuilderId(null);
            window.history.replaceState(null, '', '#explore');
          }
        }}
        recruiterMode={recruiterMode}
        onToggleRecruiterMode={() => setRecruiterMode((prev) => !prev)}
        onOpenSubmitModal={() => {
          setSubmitForBuilder(activeSection === 'profile' ? activeBuilder : null);
          setSubmitForHackathon(null);
          setIsSubmitModalOpen(true);
        }}
        openToHireCount={openToHireBuilderCount}
      />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-7 pb-16 space-y-7">
        {/* VIEW 1: Event Organizer Management Console */}
        {activeSection === 'organizers' ? (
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
              setSubmitForHackathon(eventName);
              setIsSubmitModalOpen(true);
            }}
            onSelectProject={(p) => setSelectedProjectId(p.id)}
            onSelectBuilder={navigateToBuilderProfile}
            onToggleUpvote={handleToggleUpvote}
            onCopyInviteLink={handleCopyEventInviteLink}
          />
        ) : activeSection === 'profile' && activeBuilder ? (
          /* VIEW 2: Dedicated Builder Profile Page */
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
            onSelectProject={(p) => setSelectedProjectId(p.id)}
            onAddPastBuild={(builder) => {
              setSubmitForBuilder(builder);
              setSubmitForHackathon(null);
              setIsSubmitModalOpen(true);
            }}
            onShareProfile={handleShareProfile}
            onSubmitRecruiterInquiry={handleSubmitRecruiterInquiry}
          />
        ) : activeSection === 'builders' ? (
          /* VIEW 3: All Builders Directory */
          <BuildersDirectory
            builders={builders}
            projects={publishedProjects}
            recruiterMode={recruiterMode}
            searchQuery={searchQuery}
            onSelectBuilder={navigateToBuilderProfile}
            onBackToExplore={navigateToExplore}
          />
        ) : (
          /* VIEW 4: Explore Project Gallery */
          <>
            <section className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between border-b border-[#DBDBDB] pb-6">
              <div className="max-w-2xl space-y-2">
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#262626] text-balance">
                  Vibe-coded prototypes,{' '}
                  <span className="ig-gradient-text">ready to play and hire.</span>
                </h1>
                <p className="text-[15px] sm:text-base text-[#555555] leading-relaxed">
                  Explore live student apps and hackathon winners—or tap any builder below to
                  browse their personal page of past works and request contact.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#737373] shrink-0">
                <span className="tabular-nums">
                  <strong className="font-display font-bold text-[#262626]">
                    {publishedProjects.length}
                  </strong>{' '}
                  stored builds
                </span>
                <span className="tabular-nums">
                  <strong className="font-display font-bold text-[#C13584]">
                    {openToHireBuilderCount}
                  </strong>{' '}
                  open to hire
                </span>
                <span className="tabular-nums">
                  <strong className="font-display font-bold text-[#262626]">
                    {totalUpvotes}
                  </strong>{' '}
                  likes
                </span>
              </div>
            </section>

            {/* Instagram Stories-Style Builder Profiles Tray */}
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
            />

            {/* Responsive 3/2/1-Column Project Gallery Grid */}
            {galleryProjects.length > 0 ? (
              <section
                aria-label="Project gallery"
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
              >
                {galleryProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    isUpvoted={upvotedIds.includes(project.id)}
                    recruiterMode={recruiterMode}
                    onToggleUpvote={handleToggleUpvote}
                    onSelect={(p) => setSelectedProjectId(p.id)}
                    onSelectBuilder={navigateToBuilderProfile}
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
                  Try clearing your search query, switching categories, or turning off the Open to
                  Hire filter.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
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

      {/* Clean Instagram-Style Footer */}
      <footer className="border-t border-[#DBDBDB] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-sm text-[#737373] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="font-logo text-2xl leading-none text-[#262626]">Crafty</span>
            <span aria-hidden="true">·</span>
            <span className="text-xs sm:text-sm">Shipped by vibe. Discovered by teams.</span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
            <button
              type="button"
              onClick={navigateToBuilders}
              className="text-[#262626] hover:text-[#0095F6] transition-colors cursor-pointer"
            >
              Browse Builders
            </button>
            <button
              type="button"
              onClick={navigateToOrganizers}
              className="text-[#262626] hover:text-[#C13584] transition-colors cursor-pointer"
            >
              Organizer Console
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmitForBuilder(null);
                setSubmitForHackathon(null);
                setIsSubmitModalOpen(true);
              }}
              className="text-[#0095F6] hover:text-[#1877F2] transition-colors cursor-pointer"
            >
              Submit a Build
            </button>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        isUpvoted={selectedProject ? upvotedIds.includes(selectedProject.id) : false}
        existingInquiry={
          selectedProject
            ? inquiries[selectedProject.id] || inquiries[`builder:${selectedProject.builderId}`]
            : undefined
        }
        tippedAmount={selectedProject ? tipsByProject[selectedProject.id] || 0 : 0}
        onClose={() => setSelectedProjectId(null)}
        onToggleUpvote={handleToggleUpvote}
        onSendTip={handleSendTip}
        onViewBuilderProfile={navigateToBuilderProfile}
        onSubmitRecruiterInquiry={handleSubmitRecruiterInquiry}
      />

      {/* Submit Build Modal */}
      <SubmitBuildModal
        isOpen={isSubmitModalOpen}
        prefilledBuilder={submitForBuilder}
        prefilledHackathon={submitForHackathon}
        onClose={() => {
          setIsSubmitModalOpen(false);
          setSubmitForBuilder(null);
          setSubmitForHackathon(null);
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
