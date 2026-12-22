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
  const r = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(data),
  });
  const body = (await r.json().catch(() => ({}))) as { message?: string };
  if (!r.ok) throw new Error(body.message || "Something went wrong. Please login and try again.");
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
export const createComment = (data: CreateCommentInput) => postJson("/api/comments", data);
export const vote = (data: VoteInput) => postJson("/api/votes", data);
export const saveSolution = (data: SaveSolutionInput) => postJson("/api/saved-solutions", data);
export const reportContent = (data: ReportInput) => postJson("/api/reports", data);

export interface AiChatReply {
  reply: string;
  source: "ai" | "fallback";
  label: string;
}
// AI chatbot: server answers with real AI when AI_API_KEY is set there,
// otherwise with labelled ready answers. The key never reaches the browser.
export const askAiChat = (message: string) =>
  postJson<AiChatReply>("/api/ai/chat", { message });
