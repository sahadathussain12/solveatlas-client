// Shared TypeScript types for SolveAtlas.
// One place for the shapes of problems, solutions and categories,
// so every page/component agrees on the same fields.

export interface Category {
  name: string;
  icon: string;
  desc: string;
}

export type ProblemStatus = "Open" | "Solved" | "Closed" | string;

export interface Problem {
  _id: string;
  userId?: string;
  title: string;
  description?: string;
  category: string;
  country?: string;
  location?: string;
  status?: ProblemStatus;
  tags?: string[];
  images?: string[];
  attemptedSolutions?: string;
  helpfulVotes?: number;
  solutionCount?: number;
  example?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type VerificationStatus =
  | "proposed"
  | "tried"
  | "worked"
  | "partially-worked"
  | "did-not-work"
  | "expert-reviewed"
  | string;

export interface Solution {
  _id: string;
  problemId: string;
  userId?: string;
  description: string;
  steps?: string;
  estimatedTime?: string;
  estimatedCost?: string;
  risks?: string;
  images?: string[];
  verificationStatus?: VerificationStatus;
  helpfulVotes?: number;
  example?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Payloads sent to the API when creating things
export interface CreateProblemInput {
  title: string;
  description: string;
  category: string;
  country?: string;
  location?: string;
  tags?: string[];
  attemptedSolutions?: string;
}

export interface CreateSolutionInput {
  problemId: string;
  description: string;
  steps?: string;
  estimatedTime?: string;
  estimatedCost?: string;
  risks?: string;
}

export interface CreateCommentInput {
  problemId?: string;
  solutionId?: string;
  parentId?: string;
  text: string;
}

export interface VoteInput {
  targetId: string;
  targetType: "problem" | "solution";
  voteType?: "helpful";
}

export interface SaveSolutionInput {
  solutionId: string;
}

export interface ReportInput {
  targetId: string;
  targetType: "problem" | "solution" | "comment" | "user";
  reason: string;
  description?: string;
}
