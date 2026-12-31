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
  teamId?: string;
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
  teamId?: string;
}

// Product Studio Engagement Types
export type ReactionKey = 'shipV2' | 'wouldUse' | 'cleverIdea' | 'cleanCraft';

export type CommentKind = 'Cheer' | 'Feedback' | 'Question';

export interface DiscussionReply {
  id: string;
  authorName: string;
  authorRole?: string;
  isBuilder?: boolean;
  text: string;
  createdAt: string;
}

export interface DiscussionComment {
  id: string;
  authorName: string;
  authorRole?: string;
  kind: CommentKind;
  text: string;
  likes: number;
  likedByMe?: boolean;
  builderAppreciated?: boolean;
  createdAt: string;
  replies: DiscussionReply[];
}

export type WishlistStatus = 'Requested' | 'Building Next' | 'Shipped';

export interface WishlistItem {
  id: string;
  title: string;
  detail: string;
  authorName: string;
  votes: number;
  votedByMe?: boolean;
  status: WishlistStatus;
  createdAt: string;
}

export interface BuildLogEntry {
  id: string;
  version: string;
  title: string;
  summary: string;
  nextGoal: string;
  dateLabel: string;
  cheers: number;
  cheeredByMe?: boolean;
}

export interface ProjectEngagement {
  projectId: string;
  followersCount: number;
  followingByMe?: boolean;
  reactions: Record<ReactionKey, number>;
  myReactions: ReactionKey[];
  comments: DiscussionComment[];
  wishlist: WishlistItem[];
  buildLogs: BuildLogEntry[];
}

// Builder Teams & University Clubs Types
export type TeamType = 'University Club' | 'Builder Team';

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  builderId?: string;
  avatarColor: string;
}

export type ActivityReportType =
  | 'Demo Day'
  | 'Workshop'
  | 'Sprint Recap'
  | 'Hackathon Win'
  | 'Community Meetup';

export interface ActivityReportComment {
  id: string;
  authorName: string;
  text: string;
  createdAt: string;
}

export interface ActivityReport {
  id: string;
  teamId: string;
  type: ActivityReportType;
  title: string;
  termOrDate: string;
  summary: string;
  impactMetric: string;
  linkedProjectId?: string;
  cheers: number;
  cheeredByMe?: boolean;
  comments: ActivityReportComment[];
}

export interface BuilderTeam {
  id: string;
  name: string;
  handle: string;
  type: TeamType;
  location: string;
  founded: string;
  tagline: string;
  description: string;
  accentColor: string;
  focusAreas: string[];
  followersCount: number;
  followingByMe?: boolean;
  members: TeamMember[];
}
