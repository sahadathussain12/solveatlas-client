// All API calls in one place. If the server is not running yet,
// pages fall back to labelled example data.
import type {
  CreateCommentInput,
  CreateProblemInput,
  CreateSolutionInput,
  Problem,
  ReportInput,
  SaveSolutionInput,
  Solution,
  VoteInput,
} from "./types";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Server messages are English; show the common ones in Bangla when
// the user chose বাংলা (choice saved by lib/i18n.tsx).
const BN_ERRORS: Record<string, string> = {
  "Could not reach the server. Please try again in a moment.": "সার্ভারে পৌঁছানো যায়নি। একটু পরে আবার চেষ্টা করুন।",
  "Something went wrong. Please login and try again.": "কিছু ভুল হয়েছে। লগইন করে আবার চেষ্টা করুন।",
  "Please login first.": "আগে লগইন করুন।",
  "Admin only.": "শুধু অ্যাডমিনের জন্য।",
  "Could not load admin data.": "অ্যাডমিন তথ্য লোড করা যায়নি।",
};
function localError(message: string): string {
  try {
    if (typeof window !== "undefined" && localStorage.getItem("solveatlas-lang") === "bn") {
      return BN_ERRORS[message] || message;
    }
  } catch { /* keep original message */ }
  return message;
}

async function getJson<T>(path: string): Promise<T | null> {
  try {
    const r = await fetch(`${API}${path}`, { cache: "no-store" });
    if (!r.ok) return null;
    return (await r.json()) as T;
  } catch {
    return null;
  }
}

async function postJson<T>(path: string, data: unknown): Promise<T> {
  let r: Response;
  try {
    r = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
    });
  } catch { throw new Error(localError("Could not reach the server. Please try again in a moment.")); }
  const body = (await r.json().catch(() => ({}))) as { message?: string };
  if (!r.ok) throw new Error(localError(body.message || "Something went wrong. Please login and try again."));
  return body as T;
}

export async function getProblems(): Promise<Problem[]> {
  const d = await getJson<{ problems?: Problem[] }>("/api/problems");
  return d?.problems || [];
}
export async function getProblem(id: string): Promise<Problem | null> {
  const d = await getJson<{ problem?: Problem }>(`/api/problems/${id}`);
  return d?.problem || null;
}
export async function getSolutions(problemId?: string): Promise<Solution[]> {
  const q = problemId ? `?problemId=${problemId}` : "";
  const d = await getJson<{ solutions?: Solution[] }>(`/api/solutions${q}`);
  return d?.solutions || [];
}
export const createProblem = (data: CreateProblemInput) => postJson("/api/problems", data);
export const createSolution = (data: CreateSolutionInput) => postJson("/api/solutions", data);
export interface CommentItem { _id: string; text: string; authorName?: string; createdAt?: string }
export async function getComments(problemId: string): Promise<CommentItem[]> {
  const d = await getJson<{ comments?: CommentItem[] }>(`/api/comments?problemId=${problemId}`);
  return d?.comments || [];
}
export const createComment = (data: CreateCommentInput) => postJson("/api/comments", data);
export const vote = (data: VoteInput) => postJson("/api/votes", data);
export const saveSolution = (data: SaveSolutionInput) => postJson("/api/saved-solutions", data);
export const reportContent = (data: ReportInput) => postJson("/api/reports", data);

export interface AiChatReply {
  reply: string;
  suggestions?: string[];
  source: "ai" | "fallback";
  label: string;
}
// AI chatbot: server answers with real AI when AI_API_KEY is set there,
// otherwise with labelled ready answers. The key never reaches the browser.
export const askAiChat = (message: string) =>
  postJson<AiChatReply>("/api/ai/chat", { message });

// ---- Admin (real data, admin role checked on the server) ----
export interface AdminStats { users: number; problems: number; solutions: number; reports: number; pendingReports: number }
export interface AdminUser { _id: string; name: string; email: string; image?: string; role: string; emailVerified?: boolean; createdAt?: string }
export interface AdminReport { _id: string; targetType: string; targetId: string; reason: string; description?: string; status: string; createdAt?: string }

async function adminFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const r = await fetch(`${API}${path}`, {
    ...options, cache: "no-store", credentials: "include",
    headers: { "Content-Type": "application/json", ...(options?.headers || {}) },
  });
  const body = (await r.json().catch(() => ({}))) as { message?: string };
  if (!r.ok) throw new Error(localError(body.message || (r.status === 401 ? "Please login first." : r.status === 403 ? "Admin only." : "Could not load admin data.")));
  return body as T;
}
export const getAdminStats = () => adminFetch<{ stats: AdminStats; recentUsers: AdminUser[]; recentProblems: Problem[] }>("/api/admin/stats");
export const getAdminUsers = () => adminFetch<{ users: AdminUser[] }>("/api/admin/users");
export const setUserRole = (id: string, role: string) =>
  adminFetch(`/api/admin/users/${id}/role`, { method: "PATCH", body: JSON.stringify({ role }) });
export const getAdminProblems = () => adminFetch<{ problems: Problem[] }>("/api/admin/problems");
export const deleteAdminProblem = (id: string) => adminFetch(`/api/admin/problems/${id}`, { method: "DELETE" });
export const getAdminSolutions = () => adminFetch<{ solutions: Solution[] }>("/api/admin/solutions");
export const getAdminReports = () => adminFetch<{ reports: AdminReport[] }>("/api/admin/reports");
export const setReportStatus = (id: string, status: "resolved" | "rejected") =>
  adminFetch(`/api/admin/reports/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
