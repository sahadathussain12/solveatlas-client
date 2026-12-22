// All API calls in one place (typed helpers).
// IMPORTANT: list/detail helpers THROW on error, so pages can tell
// "server problem" (error + retry) apart from "no data yet" (empty).
// Nothing falls back to example/fake data.
import type {
  Category, CommentItem, CreateCommentInput, Expert, NotificationItem,
  Problem, ProblemInput, ReportInput, SavedSolution, Solution,
  SolutionInput, SolutionOutcome, UserCounts, UserProfile, Vote, VoteInput,
} from "./types";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Server messages are English; show the common ones in Bangla when
// the user chose বাংলা (choice saved by lib/i18n.tsx).
const BN_ERRORS: Record<string, string> = {
  "Could not reach the server. Please try again in a moment.": "সার্ভারে পৌঁছানো যায়নি। একটু পরে আবার চেষ্টা করুন।",
  "Something went wrong. Please try again.": "কিছু ভুল হয়েছে। আবার চেষ্টা করুন।",
  "Please login first.": "আগে লগইন করুন।",
  "Admin only.": "শুধু অ্যাডমিনের জন্য।",
};
function localError(message: string): string {
  try {
    if (typeof window !== "undefined" && localStorage.getItem("solveatlas-lang") === "bn") {
      return BN_ERRORS[message] || message;
    }
  } catch { /* keep original message */ }
  return message;
}

export class ApiError extends Error {
  status: number;
  data: Record<string, unknown>;
  constructor(message: string, status: number, data: Record<string, unknown> = {}) {
    super(localError(message));
    this.status = status;
    this.data = data;
  }
}

type Query = Record<string, string | number | boolean | undefined | null>;
function qs(query?: Query): string {
  if (!query) return "";
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v !== undefined && v !== null && v !== "") p.set(k, String(v));
  }
  const s = p.toString();
  return s ? `?${s}` : "";
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let r: Response;
  try {
    r = await fetch(`${API}${path}`, {
      ...init,
      cache: "no-store",
      credentials: "include",
      headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
    });
  } catch {
    throw new ApiError("Could not reach the server. Please try again in a moment.", 0);
  }
  const body = (await r.json().catch(() => ({}))) as Record<string, unknown> & { message?: string };
  if (!r.ok) {
    throw new ApiError(
      body.message || (r.status === 401 ? "Please login first." : r.status === 403 ? "Admin only." : "Something went wrong. Please try again."),
      r.status,
      body,
    );
  }
  return body as T;
}
const get = <T>(path: string) => request<T>(path);
const send = <T>(method: string, path: string, data?: unknown) =>
  request<T>(path, { method, body: data === undefined ? undefined : JSON.stringify(data) });

// ---------- Problems ----------
export interface ProblemListParams {
  search?: string; category?: string; country?: string;
  sort?: "latest" | "trending" | "unanswered" | "helpful";
  page?: number; limit?: number;
}
export interface ProblemList { problems: Problem[]; total: number; page: number; totalPages: number }
export const getProblems = (params: ProblemListParams = {}) =>
  get<ProblemList>(`/api/problems${qs({ ...params })}`);
export const getProblem = async (id: string): Promise<Problem> =>
  (await get<{ problem: Problem }>(`/api/problems/${encodeURIComponent(id)}`)).problem;
export const createProblem = (data: ProblemInput) => send<{ problem?: Problem }>("POST", "/api/problems", data);
export const updateProblem = (id: string, data: Partial<ProblemInput>) =>
  send<{ problem?: Problem }>("PATCH", `/api/problems/${id}`, data);
export const deleteProblem = (id: string) => send("DELETE", `/api/problems/${id}`);

// ---------- Solutions ----------
export interface SolutionListParams {
  problemId?: string; sort?: "helpful" | "latest"; featured?: boolean;
  page?: number; limit?: number;
}
export interface SolutionList { solutions: Solution[]; total: number; page: number; totalPages: number }
export const getSolutions = (params: SolutionListParams = {}) =>
  get<SolutionList>(`/api/solutions${qs({ ...params, featured: params.featured ? 1 : undefined })}`);
export const createSolution = (data: SolutionInput) => send<{ solution?: Solution }>("POST", "/api/solutions", data);
export const updateSolution = (id: string, data: Partial<SolutionInput>) =>
  send<{ solution?: Solution }>("PATCH", `/api/solutions/${id}`, data);
export const deleteSolution = (id: string) => send("DELETE", `/api/solutions/${id}`);
export const setSolutionOutcome = (id: string, outcome: SolutionOutcome) =>
  send<{ solution?: Solution }>("PATCH", `/api/solutions/${id}/outcome`, { outcome });

// ---------- Comments ----------
export const getComments = async (target: { problemId?: string; solutionId?: string }): Promise<CommentItem[]> =>
  (await get<{ comments: CommentItem[] }>(`/api/comments${qs({ ...target })}`)).comments || [];
export const createComment = (data: CreateCommentInput) => send<{ comment?: CommentItem }>("POST", "/api/comments", data);
export const updateComment = (id: string, text: string) => send("PATCH", `/api/comments/${id}`, { text });
export const deleteComment = (id: string) => send("DELETE", `/api/comments/${id}`);

// ---------- Votes / saved / reports ----------
export const vote = (data: VoteInput) => send("POST", "/api/votes", { voteType: "helpful", ...data });
export const removeVote = (targetId: string) => send("DELETE", `/api/votes/${targetId}`);
export const getMyVotes = async (): Promise<Vote[]> =>
  (await get<{ votes: Vote[] }>("/api/votes/me")).votes || [];
export const saveSolution = (solutionId: string) => send("POST", "/api/saved-solutions", { solutionId });
export const unsaveSolution = (solutionId: string) => send("DELETE", `/api/saved-solutions/${solutionId}`);
export const getSavedSolutions = async (): Promise<SavedSolution[]> =>
  (await get<{ saved: SavedSolution[] }>("/api/saved-solutions")).saved || [];
export const reportContent = (data: ReportInput) => send("POST", "/api/reports", data);

// ---------- Notifications ----------
export const getNotifications = () =>
  get<{ notifications: NotificationItem[]; unread: number }>("/api/notifications");
export const markNotificationRead = (id: string) => send("PATCH", `/api/notifications/${id}/read`);
export const markAllNotificationsRead = () => send("PATCH", "/api/notifications/read-all");

// ---------- Users / profile / experts ----------
export const getMe = () => get<{ user: UserProfile; counts: UserCounts }>("/api/users/me");
export const updateMe = (data: Partial<Pick<UserProfile, "name" | "bio" | "country" | "username" | "website">>) =>
  send<{ user?: UserProfile }>("PATCH", "/api/users/me", data);
export const getMyProblems = async (): Promise<Problem[]> =>
  (await get<{ problems: Problem[] }>("/api/users/me/problems")).problems || [];
export const getMySolutions = async (): Promise<Solution[]> =>
  (await get<{ solutions: Solution[] }>("/api/users/me/solutions")).solutions || [];
export const getExperts = async (): Promise<Expert[]> =>
  (await get<{ experts: Expert[] }>("/api/users/experts")).experts || [];
export const getUserProfile = (username: string) =>
  get<{ user: UserProfile; problems: Problem[]; solutions: Solution[]; counts: UserCounts }>(
    `/api/users/${encodeURIComponent(username)}`,
  );

// ---------- Categories / contact ----------
export const getCategories = async (): Promise<Category[]> =>
  (await get<{ categories: Category[] }>("/api/categories")).categories || [];
export const sendContact = (data: { name: string; email: string; subject: string; message: string }) =>
  send("POST", "/api/contact", data);

// ---------- Image upload (signed Cloudinary direct upload) ----------
export interface UploadSign {
  configured: boolean; cloudName?: string; apiKey?: string;
  timestamp?: number; signature?: string; folder?: string;
}
export async function uploadImage(file: File): Promise<string> {
  let sign: UploadSign;
  try {
    sign = await send<UploadSign>("POST", "/api/uploads/sign", {});
  } catch (e) {
    // 503 + configured:false means uploads are not set up on the server.
    if (e instanceof ApiError && e.data.configured === false) {
      throw new ApiError("Image upload is not set up yet. Please paste an image URL instead.", e.status, e.data);
    }
    throw e;
  }
  if (!sign.configured || !sign.cloudName || !sign.apiKey || !sign.signature) {
    throw new ApiError("Image upload is not set up yet. Please paste an image URL instead.", 503);
  }
  const form = new FormData();
  form.append("file", file);
  form.append("api_key", sign.apiKey);
  form.append("timestamp", String(sign.timestamp ?? ""));
  form.append("signature", sign.signature);
  if (sign.folder) form.append("folder", sign.folder);
  let r: Response;
  try {
    r = await fetch(`https://api.cloudinary.com/v1_1/${sign.cloudName}/image/upload`, { method: "POST", body: form });
  } catch {
    throw new ApiError("Could not reach the server. Please try again in a moment.", 0);
  }
  const body = (await r.json().catch(() => ({}))) as { secure_url?: string; error?: { message?: string } };
  if (!r.ok || !body.secure_url) throw new ApiError(body.error?.message || "Something went wrong. Please try again.", r.status);
  return body.secure_url;
}

// ---------- AI chat ----------
export interface AiChatReply {
  reply: string;
  suggestions?: string[];
  source: "ai" | "fallback" | string;
  label: string;
  similarProblems?: { _id: string; title: string; category?: string }[];
  followUpQuestion?: string;
}
export const askAiChat = (message: string, history: { role: string; content: string }[] = []) =>
  send<AiChatReply>("POST", "/api/ai/chat", { message, history });

// ---------- Admin ----------
export interface AdminStats {
  users: number; problems: number; solutions: number;
  reports: number; pendingReports: number; comments?: number;
  [key: string]: number | undefined;
}
export interface AdminUser extends UserProfile { email: string; role: string }
export interface AdminReport {
  _id: string; targetType: string; targetId: string; reason: string;
  description?: string; status: string; createdAt?: string;
}
export interface AdminStatsResponse {
  stats: AdminStats; recentUsers: AdminUser[]; recentProblems: Problem[];
  byCategory?: { category?: string; name?: string; count: number }[];
  last7Days?: { date: string; count?: number; problems?: number; users?: number; solutions?: number }[];
}
export const getAdminStats = () => get<AdminStatsResponse>("/api/admin/stats");
export const getAdminUsers = (search = "") =>
  get<{ users: AdminUser[] }>(`/api/admin/users${qs({ search })}`);
export const updateAdminUser = (id: string, data: { role?: string; isExpert?: boolean; disabled?: boolean }) =>
  send("PATCH", `/api/admin/users/${id}`, data);
export const getAdminProblems = () => get<{ problems: Problem[] }>("/api/admin/problems");
export const deleteAdminProblem = (id: string) => send("DELETE", `/api/admin/problems/${id}`);
export const getAdminSolutions = () => get<{ solutions: Solution[] }>("/api/admin/solutions");
export const deleteAdminSolution = (id: string) => send("DELETE", `/api/admin/solutions/${id}`);
export const getAdminReports = () => get<{ reports: AdminReport[] }>("/api/admin/reports");
export const setReportStatus = (id: string, status: "resolved" | "rejected") =>
  send("PATCH", `/api/admin/reports/${id}`, { status });
export const getAdminCategories = () => get<{ categories: Category[] }>("/api/admin/categories");
export const createAdminCategory = (data: { name: string; icon: string; desc: string }) =>
  send("POST", "/api/admin/categories", data);
export const updateAdminCategory = (id: string, data: { name: string; icon: string; desc: string }) =>
  send("PATCH", `/api/admin/categories/${id}`, data);
export const deleteAdminCategory = (id: string) => send("DELETE", `/api/admin/categories/${id}`);
export interface ContactMessage {
  _id: string; name: string; email: string; subject?: string; message: string; createdAt?: string;
}
export const getAdminContactMessages = async (): Promise<ContactMessage[]> => {
  const d = await get<{ messages?: ContactMessage[]; contactMessages?: ContactMessage[] }>("/api/admin/contact-messages");
  return d.messages || d.contactMessages || [];
};
export const getAdminSettings = () =>
  get<{ settings: Record<string, boolean> }>("/api/admin/settings");
