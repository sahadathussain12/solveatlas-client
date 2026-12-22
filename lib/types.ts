// Shared TypeScript types for SolveAtlas.
// One place for the shapes the API returns, so every page agrees.
// Status values from the server are lowercase: open / solved / closed.

export interface Category {
  _id?: string;
  name: string;
  icon: string;
  desc: string;
  problemCount?: number;
}

export type ProblemStatus = "open" | "solved" | "closed" | string;

export interface Problem {
  _id: string;
  userId?: string;
  authorName?: string;
  title: string;
  description?: string;
  category: string;
  country?: string;
  status?: ProblemStatus;
  tags?: string[];
  imageUrls?: string[];
  attemptedSolutions?: string;
  helpfulVotes?: number;
  solutionCount?: number;
  commentCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export type SolutionOutcome = "worked" | "partially" | "did_not_work" | string;

export interface Solution {
  _id: string;
  problemId: string;
  problemTitle?: string;
  userId?: string;
  authorName?: string;
  description: string;
  steps?: string;
  estimatedTime?: string;
  estimatedCost?: string;
  risks?: string;
  imageUrls?: string[];
  // Set by the problem owner after trying the solution.
  outcome?: SolutionOutcome | null;
  verificationStatus?: string;
  helpfulVotes?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface SavedSolution extends Solution {
  savedAt?: string;
}

export interface CommentItem {
  _id: string;
  problemId?: string;
  solutionId?: string;
  parentId?: string | null;
  userId?: string;
  authorName?: string;
  text: string;
  helpfulVotes?: number;
  createdAt?: string;
}

export interface Vote {
  _id?: string;
  targetId: string;
  targetType: "problem" | "solution" | "comment" | string;
  voteType?: string;
}

export interface NotificationItem {
  _id: string;
  type?: string;
  message?: string;
  text?: string;
  problemId?: string;
  solutionId?: string;
  actorName?: string;
  read?: boolean;
  isRead?: boolean;
  createdAt?: string;
}

export interface UserProfile {
  _id?: string;
  id?: string;
  name?: string;
  username?: string;
  bio?: string;
  country?: string;
  website?: string;
  image?: string;
  role?: string;
  isExpert?: boolean;
  disabled?: boolean;
  email?: string; // only on own profile / admin views
  createdAt?: string;
}

export interface UserCounts {
  problems?: number;
  solutions?: number;
  saved?: number;
  savedSolutions?: number;
  helpfulVotes?: number;
  notifications?: number;
  unreadNotifications?: number;
  comments?: number;
  [key: string]: number | undefined;
}

export interface Expert extends UserProfile {
  counts?: UserCounts;
  solutionCount?: number;
  helpfulVotes?: number;
}

// Payloads sent to the API
export interface ProblemInput {
  title: string;
  description: string;
  category: string;
  country?: string;
  tags?: string[];
  attemptedSolutions?: string;
  imageUrls?: string[];
}

export interface SolutionInput {
  problemId?: string;
  description: string;
  steps?: string;
  estimatedTime?: string;
  estimatedCost?: string;
  risks?: string;
  imageUrls?: string[];
}

export interface CreateCommentInput {
  problemId?: string;
  solutionId?: string;
  parentId?: string;
  text: string;
}

export interface VoteInput {
  targetId: string;
  targetType: "problem" | "solution" | "comment";
  voteType?: "helpful";
}

export interface ReportInput {
  targetId: string;
  targetType: "problem" | "solution" | "comment" | "user";
  reason: string;
  description?: string;
}
