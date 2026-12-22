import type { Metadata } from "next";
import ProblemDetailView from "@/components/ProblemDetailView";
import ProblemNotFound from "@/components/ProblemNotFound";
import { ApiError, getProblem, getSolutions } from "@/lib/api";
import type { Problem, Solution } from "@/lib/types";

// Server part fetches real data. 404 = not found; any other failure =
// error state with retry (never silently "not found", never examples).

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  try {
    const problem = await getProblem(id);
    return {
      title: `${problem.title} — SolveAtlas`,
      description: (problem.description || "").slice(0, 160),
      openGraph: { title: problem.title, description: (problem.description || "").slice(0, 160) },
    };
  } catch {
    return { title: "Problem — SolveAtlas" };
  }
}

export default async function ProblemDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  let problem: Problem;
  try {
    problem = await getProblem(id);
  } catch (e) {
    const status = e instanceof ApiError ? e.status : 0;
    return <ProblemNotFound notFound={status === 404} message={(e as Error).message} />;
  }
  let solutions: Solution[] = [];
  let solutionsError = "";
  try {
    solutions = (await getSolutions({ problemId: id, sort: "helpful", limit: 50 })).solutions;
  } catch (e) {
    solutionsError = (e as Error).message;
  }
  return <ProblemDetailView problem={problem} initialSolutions={solutions} solutionsError={solutionsError} />;
}
