import { ActivityReport, BuilderTeam, ProjectEngagement } from '../types/project';

export const INITIAL_TEAMS: BuilderTeam[] = [
  {
    id: 'iitb-devclub',
    name: 'IITB DevClub',
    handle: 'iitb.devclub',
    type: 'University Club',
    location: 'IIT Bombay · Mumbai',
    founded: 'Est. 2022',
    tagline: 'Student builders shipping open-source dev tools and AI agents every semester.',
    description:
      'IIT Bombay’s student-run engineering collective hosting weekly ship nights, campus hackathons, and open-source sprints with 140+ active student makers.',
    accentColor: 'bg-[#DD2A7B]',
    focusAreas: ['AI Agents', 'Developer Tools', 'Open Source'],
    followersCount: 312,
    members: [
      {
        id: 'm-aarav',
        name: 'Aarav Mehta',
        role: 'Club Lead · AI Track',
        builderId: 'aarav-mehta',
        avatarColor: 'bg-[#DD2A7B]',
      },
      {
        id: 'm-priya',
        name: 'Priya Nair',
        role: 'Workshop Director',
        avatarColor: 'bg-[#8134AF]',
      },
      {
        id: 'm-rohan',
        name: 'Rohan Kulkarni',
        role: 'Systems Maintainer',
        avatarColor: 'bg-[#0095F6]',
      },
      {
        id: 'm-devon',
        name: 'Devon Brooks',
        role: 'Visiting Hackathon Mentor',
        builderId: 'devon-brooks',
        avatarColor: 'bg-[#515BD4]',
      },
    ],
  },
  {
    id: 'stanford-vibe-lab',
    name: 'Stanford Vibe Lab',
    handle: 'stanford.vibelab',
    type: 'University Club',
    location: 'Stanford University · Palo Alto',
    founded: 'Est. 2024',
    tagline: 'HCI designers and CS engineers prototyping spatial AI interfaces.',
    description:
      'An interdisciplinary student studio exploring multimodal tools, expressive canvas apps, and rapid weekend prototyping across TreeHacks and quarterly Demo Days.',
    accentColor: 'bg-[#8134AF]',
    focusAreas: ['Spatial UI', 'Multimodal AI', 'Design Engineering'],
    followersCount: 274,
    members: [
      {
        id: 'm-maya',
        name: 'Maya Lin',
        role: 'Co-Founder · HCI Lead',
        builderId: 'maya-lin',
        avatarColor: 'bg-[#8134AF]',
      },
      {
        id: 'm-ethan',
        name: 'Ethan Park',
        role: 'Frontend Prototyping',
        avatarColor: 'bg-[#FA7E1E]',
      },
      {
        id: 'm-chloe',
        name: 'Chloe Ramirez',
        role: 'Demo Day Coordinator',
        avatarColor: 'bg-[#E1306C]',
      },
    ],
  },
  {
    id: 'mit-systems-guild',
    name: 'MIT Systems Guild',
    handle: 'mit.sysguild',
    type: 'University Club',
    location: 'MIT · Cambridge, MA',
    founded: 'Est. 2023',
    tagline: 'Rust, WebAssembly, and local-first browser developer tools.',
    description:
      'Undergraduates building zero-config profilers, visual compilers, and high-throughput web tools. We publish every prototype openly after IAP sprints and HackMIT.',
    accentColor: 'bg-[#0095F6]',
    focusAreas: ['Rust & WASM', 'DevTools', 'Performance'],
    followersCount: 198,
    members: [
      {
        id: 'm-kenji',
        name: 'Kenji Sato',
        role: 'Guild Captain',
        builderId: 'kenji-sato',
        avatarColor: 'bg-[#0095F6]',
      },
      {
        id: 'm-samira',
        name: 'Samira Haddad',
        role: 'Compiler Tooling',
        avatarColor: 'bg-[#515BD4]',
      },
    ],
  },
  {
    id: 'latenight-synth-crew',
    name: 'LateNight Synth Crew',
    handle: 'latenight.synth',
    type: 'Builder Team',
    location: 'Berkeley & UMD · Remote',
    founded: 'Est. 2025',
    tagline: 'Indie creative coders crafting playful Web Audio toys and physics games.',
    description:
      'A cross-campus indie squad pairing Web Audio API synths with tactile 2D physics sandboxes. Built for joy, multiplayer jamming, and viral weekend launches.',
    accentColor: 'bg-[#FA7E1E]',
    focusAreas: ['Web Audio', 'Creative Coding', 'Interactive Toys'],
    followersCount: 165,
    members: [
      {
        id: 'm-sofia',
        name: 'Sofia Alvarez',
        role: 'Audio & Synth Engineer',
        builderId: 'sofia-alvarez',
        avatarColor: 'bg-[#FA7E1E]',
      },
      {
        id: 'm-nadia',
        name: 'Nadia Okafor',
        role: 'Physics & Graphics',
        builderId: 'nadia-okafor',
        avatarColor: 'bg-[#E1306C]',
      },
    ],
  },
];

export const INITIAL_ACTIVITY_REPORTS: ActivityReport[] = [
  {
    id: 'rep-iitb-1',
    teamId: 'iitb-devclub',
    type: 'Hackathon Win',
    title: 'IIT Hackathon ’26 Sweep — 1st Overall & Best Campus Utility',
    termOrDate: 'Fall 2026 · Dec 22',
    summary:
      'Six DevClub teams shipped live prototypes over 36 hours. PatchPilot took 1st Place Overall with live sandbox CI reproduction, and LabQueue Pulse won Best Campus Utility.',
    impactMetric: '6 teams shipped · 2 prize wins · 180+ live demos tested',
    linkedProjectId: 'patchpilot',
    cheers: 42,
    comments: [
      {
        id: 'rc-1',
        authorName: 'Maya Lin',
        text: 'PatchPilot’s sandbox diff demo was seriously clean. Congrats to the whole club!',
        createdAt: '2d ago',
      },
    ],
  },
  {
    id: 'rep-iitb-2',
    teamId: 'iitb-devclub',
    type: 'Workshop',
    title: 'Weekend AI Agent Debugging & Tool-Calling Lab',
    termOrDate: 'Fall 2026 · Nov 14',
    summary:
      'Hands-on Saturday session walking freshmen and sophomores through structured JSON outputs, container sandboxes, and deploying working prototypes before midnight.',
    impactMetric: '95 attendees · 24 deployed starter repos',
    linkedProjectId: 'commit-chronicle',
    cheers: 29,
    comments: [],
  },
  {
    id: 'rep-stanford-1',
    teamId: 'stanford-vibe-lab',
    type: 'Demo Day',
    title: 'Fall Quarter Spatial AI Demo Day',
    termOrDate: 'Fall 2026 · Dec 19',
    summary:
      'Showcased 14 student-built spatial canvases and voice-assisted design tools to visiting alumni founders and design engineering recruiters.',
    impactMetric: '130 attendees · 14 live prototypes · 9 recruiter intros',
    linkedProjectId: 'synapseboard',
    cheers: 51,
    comments: [
      {
        id: 'rc-2',
        authorName: 'Kenji Sato',
        text: 'Loved seeing SynapseBoard go from class project to TreeHacks winner.',
        createdAt: '3d ago',
      },
    ],
  },
  {
    id: 'rep-mit-1',
    teamId: 'mit-systems-guild',
    type: 'Sprint Recap',
    title: 'Zero-Config Browser DevTools 48-Hour Sprint',
    termOrDate: 'Fall 2026 · Dec 17',
    summary:
      'Compiled local SQL explainers and regex NFA visualizers straight to WebAssembly so students can profile apps with zero cloud setup.',
    impactMetric: '22 members · 4 WASM packages published',
    linkedProjectId: 'tracecraft',
    cheers: 34,
    comments: [],
  },
  {
    id: 'rep-synth-1',
    teamId: 'latenight-synth-crew',
    type: 'Community Meetup',
    title: 'Browser Jam Session: Pixel Beats & Gravity Orbits',
    termOrDate: 'Winter 2026 · Dec 24',
    summary:
      'Hosted an open online jam where 60+ builders painted lo-fi loops together in PixelGroove 88 and tested harmonic orbital chimes in OrbitSketch.',
    impactMetric: '64 live participants · 110+ exported beat loops',
    linkedProjectId: 'pixelgroove-88',
    cheers: 38,
    comments: [],
  },
];

export const INITIAL_ENGAGEMENTS: Record<string, ProjectEngagement> = {
  patchpilot: {
    projectId: 'patchpilot',
    followersCount: 68,
    reactions: {
      shipV2: 54,
      wouldUse: 79,
      cleverIdea: 41,
      cleanCraft: 36,
    },
    myReactions: [],
    comments: [
      {
        id: 'c-pp-1',
        authorName: 'Maya Lin',
        authorRole: 'HCI & CS · Stanford',
        kind: 'Cheer',
        text: 'The side-by-side repro trace + minimal diff UI makes flaky CI debugging feel way less stressful. Would install this on our club monorepo immediately!',
        likes: 18,
        builderAppreciated: true,
        createdAt: '1d ago',
        replies: [
          {
            id: 'r-pp-1',
            authorName: 'Aarav Mehta',
            authorRole: 'Builder',
            isBuilder: true,
            text: 'Thank you Maya! GitHub App 1-click install for student org repos is literally top of my v0.5 list.',
            createdAt: '21h ago',
          },
        ],
      },
      {
        id: 'c-pp-2',
        authorName: 'Elena Vance',
        authorRole: 'Staff Eng · DevTools Recruiter',
        kind: 'Question',
        text: 'How do you prevent the sandbox container from burning excessive time on infinite retry loops during hackathon CI runs?',
        likes: 9,
        createdAt: '14h ago',
        replies: [
          {
            id: 'r-pp-2',
            authorName: 'Aarav Mehta',
            authorRole: 'Builder',
            isBuilder: true,
            text: 'Each repro attempt is capped at 3 reasoning turns + a strict 20s container timeout, and we cache dependency layers between retries.',
            createdAt: '11h ago',
          },
        ],
      },
    ],
    wishlist: [
      {
        id: 'w-pp-1',
        title: 'GitHub Actions one-click PR comment bot',
        detail: 'Post the verified minimal diff directly as a review suggestion inside GitHub PRs.',
        authorName: 'Kenji Sato',
        votes: 31,
        status: 'Building Next',
        createdAt: '2d ago',
      },
      {
        id: 'w-pp-2',
        title: 'Support pytest & Python monorepo sandboxes',
        detail: 'Auto-detect pyproject.toml and run targeted pytest failures alongside Node suites.',
        authorName: 'Devon Brooks',
        votes: 22,
        status: 'Requested',
        createdAt: '1d ago',
      },
      {
        id: 'w-pp-3',
        title: 'Diff syntax preview inside sandbox trace panel',
        detail: 'Color-coded unified diff view before applying patches.',
        authorName: 'Aarav Mehta',
        votes: 17,
        status: 'Shipped',
        createdAt: '4d ago',
      },
    ],
    buildLogs: [
      {
        id: 'bl-pp-2',
        version: 'v0.4',
        title: 'Faster sandbox warm-starts & clean diff view',
        summary:
          'Cut cold container boot from 9.2s down to 2.1s by pre-warming Node + Bun snapshots, and added inline line-number diff highlights.',
        nextGoal: 'Wire GitHub App webhook so teams can trigger patches straight from failing PR checks.',
        dateLabel: 'Dec 24, 2026',
        cheers: 27,
      },
      {
        id: 'bl-pp-1',
        version: 'v0.1',
        title: 'IIT Hackathon ’26 Stage Demo Build',
        summary:
          'Shipped the first working loop connecting CI failure logs, isolated Docker reproduction, and Gemini patch verification in 36 hours.',
        nextGoal: 'Harden timeout guards and add multi-file patch previews.',
        dateLabel: 'Dec 20, 2026',
        cheers: 44,
      },
    ],
  },
  synapseboard: {
    projectId: 'synapseboard',
    followersCount: 94,
    reactions: {
      shipV2: 67,
      wouldUse: 112,
      cleverIdea: 58,
      cleanCraft: 73,
    },
    myReactions: [],
    comments: [
      {
        id: 'c-sb-1',
        authorName: 'Devon Brooks',
        authorRole: 'CS & Econ · Georgia Tech',
        kind: 'Feedback',
        text: 'Exporting generated flashcards straight to Anki (.apkg) would make this an instant daily driver for finals week.',
        likes: 24,
        builderAppreciated: true,
        createdAt: '2d ago',
        replies: [
          {
            id: 'r-sb-1',
            authorName: 'Maya Lin',
            authorRole: 'Builder',
            isBuilder: true,
            text: '100% agree—added Anki export to Building Next in the wishlist!',
            createdAt: '1d ago',
          },
        ],
      },
    ],
    wishlist: [
      {
        id: 'w-sb-1',
        title: 'One-click Anki (.apkg) & Notion deck export',
        detail: 'Sync generated flashcards directly into Anki or Notion study tables.',
        authorName: 'Devon Brooks',
        votes: 45,
        status: 'Building Next',
        createdAt: '2d ago',
      },
      {
        id: 'w-sb-2',
        title: 'Live collaborative cursors for study groups',
        detail: 'Let 3–4 classmates annotate the reconstructed whiteboard flowchart together.',
        authorName: 'Sofia Alvarez',
        votes: 28,
        status: 'Requested',
        createdAt: '1d ago',
      },
    ],
    buildLogs: [
      {
        id: 'bl-sb-1',
        version: 'v0.3',
        title: 'Handwritten LaTeX math OCR accuracy upgrade',
        summary:
          'Improved recognition of messy chalk matrix equations and added automatic node linking between equations and concept cards.',
        nextGoal: 'Ship Anki export and dark-room lecture camera contrast mode.',
        dateLabel: 'Dec 23, 2026',
        cheers: 39,
      },
    ],
  },
  pixelgroove_88: {
    projectId: 'pixelgroove-88',
    followersCount: 72,
    reactions: {
      shipV2: 49,
      wouldUse: 63,
      cleverIdea: 52,
      cleanCraft: 84,
    },
    myReactions: [],
    comments: [
      {
        id: 'c-pg-1',
        authorName: 'Nadia Okafor',
        authorRole: 'Physics & CS · UMD',
        kind: 'Cheer',
        text: 'Our study group spent 40 minutes jamming in a shared room last night. The warm Rhodes preset sounds unreal!',
        likes: 15,
        builderAppreciated: true,
        createdAt: '1d ago',
        replies: [],
      },
    ],
    wishlist: [
      {
        id: 'w-pg-1',
        title: 'MIDI keyboard input via WebMIDI API',
        detail: 'Plug in a mini USB synth controller to record melodies live over the step grid.',
        authorName: 'Aarav Mehta',
        votes: 19,
        status: 'Building Next',
        createdAt: '2d ago',
      },
    ],
    buildLogs: [
      {
        id: 'bl-pg-1',
        version: 'v0.2',
        title: 'Added instant WAV bounce & 4 new lo-fi kits',
        summary:
          'Implemented offline Web Audio rendering so friends can download their jam loop in one click.',
        nextGoal: 'Add WebMIDI support and shareable beat-card embeds.',
        dateLabel: 'Dec 25, 2026',
        cheers: 31,
      },
    ],
  },
};

export function createDefaultEngagement(projectId: string, baseLikes: number): ProjectEngagement {
  if (projectId === 'pixelgroove-88' && INITIAL_ENGAGEMENTS.pixelgroove_88) {
    return INITIAL_ENGAGEMENTS.pixelgroove_88;
  }
  const existing = INITIAL_ENGAGEMENTS[projectId];
  if (existing) return existing;

  const scale = Math.max(4, Math.round(baseLikes / 6));
  return {
    projectId,
    followersCount: Math.max(8, Math.round(baseLikes / 3)),
    reactions: {
      shipV2: Math.max(3, Math.round(scale * 0.9)),
      wouldUse: Math.max(4, Math.round(scale * 1.1)),
      cleverIdea: Math.max(3, Math.round(scale * 0.8)),
      cleanCraft: Math.max(2, Math.round(scale * 0.7)),
    },
    myReactions: [],
    comments: [],
    wishlist: [
      {
        id: `w-init-${projectId}`,
        title: 'Interactive keyboard shortcuts & quick-start template',
        detail: 'Make first-time exploration even faster with guided presets.',
        authorName: 'Community Member',
        votes: Math.max(4, Math.round(scale * 0.5)),
        status: 'Requested',
        createdAt: '2d ago',
      },
    ],
    buildLogs: [
      {
        id: `bl-init-${projectId}`,
        version: 'v0.1',
        title: 'Initial prototype shipped to Crafty',
        summary: 'Published the first live working demo and open-source repository for feedback.',
        nextGoal: 'Collect community wishlist votes and ship v0.2 polish.',
        dateLabel: 'Dec 2026',
        cheers: Math.max(5, Math.round(scale * 0.6)),
      },
    ],
  };
}
