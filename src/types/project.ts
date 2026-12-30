export type ProjectCategory =
  | 'AI Agents'
  | 'Hackathon Winners'
  | 'Developer Tools'
  | 'Fun & Games';

export type FilterCategory = 'All' | ProjectCategory;

export type SortOption = 'trending' | 'most-upvoted' | 'newest';

export type EventSubmissionStatus = 'pending' | 'published' | 'hidden';

export type BannerVariant =
  | 'agent-flow'
  | 'spatial-canvas'
  | 'devtools-trace'
  | 'pixel-synth'
  | 'grant-radar'
  | 'orbit-sandbox'
  | 'indigo-studio'
  | 'emerald-deck'
  | 'sunset-play'
  | 'midnight-code';

export interface OrganizerEvent {
  id: string;
  name: string;
  hostOrg: string;
  dates: string;
  location: string;
  prizePool: string;
  submissionsOpen: boolean;
  inviteSlug: string;
  tracks: string[];
}

export interface BuilderProfile {
  id: string;
  name: string;
  handle: string;
  role: string;
  location: string;
  bio: string;
  avatarColor: string;
  openToHire: boolean;
  githubUrl: string;
  websiteUrl?: string;
  joinedDate: string;
}

export interface Project {
  id: string;
  title: string;
  pitch: string;
  problemSolved: string;
  category: ProjectCategory;
  hackathon: string;
  techStack: string[];
  builderId: string;
  builderName: string;
  builderRole: string;
  builderAvatarColor: string;
  openToHire: boolean;
  upvotes: number;
  demoUrl: string;
  githubUrl: string;
  bannerVariant: BannerVariant;
  createdAt: string;
  shippedLabel?: string;
  isWinner?: boolean;
  isPastArchive?: boolean;
  eventStatus?: EventSubmissionStatus;
  awardLabel?: string;
  organizerNote?: string;
  pinnedInEvent?: boolean;
}

export interface RecruiterInquiry {
  id: string;
  projectId: string;
  builderId?: string;
  builderName: string;
  recruiterName: string;
  company: string;
  roleTitle: string;
  email: string;
  message: string;
  submittedAt: string;
}

export interface SubmitBuildPayload {
  title: string;
  pitch: string;
  problemSolved: string;
  demoUrl: string;
  githubUrl: string;
  category: ProjectCategory;
  hackathon: string;
  techStack: string[];
  builderId?: string;
  builderName: string;
  builderRole: string;
  openToHire: boolean;
  bannerVariant: BannerVariant;
  shippedLabel?: string;
}
