import Link from "next/link";
import SolutionCard from "@/components/SolutionCard";
import SolutionForm from "@/components/SolutionForm";
import ProblemActions from "@/components/ProblemActions";
import EmptyState from "@/components/EmptyState";
import { exampleProblems, exampleSolutions } from "@/lib/data";
import { getProblem, getSolutions } from "@/lib/api";

// Problem details: problem, chatbot first reply note, solutions, give solution.
export default async function ProblemDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const real = await getProblem(id);
  const problem = real || exampleProblems.find((p) => p._id === id);
  const realSolutions = real ? await getSolutions(id) : [];
  const solutions = realSolutions.length ? realSolutions : exampleSolutions.filter((s) => s.problemId === id);

  if (!problem) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-12">
        <EmptyState title="Problem not found" text="This problem may have been removed, or the link is wrong." />
        <p className="text-center mt-6"><Link className="btn" href="/explore">Explore Problems</Link></p>
      </section>
    );
  }

  return (
    <section className="max-w-4xl mx-auto px-4 py-12 space-y-6">
      <Link href="/explore" className="text-teal-700 font-semibold text-sm">← Back to Explore</Link>

      <article className="card p-6">
        <div className="flex gap-2 flex-wrap">
          <span className="text-xs bg-teal-500/20 text-teal-700 px-3 py-1 rounded-full">{problem.category}</span>
          {problem.example && <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full">Example problem</span>}
          <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full">{problem.status || "Open"}</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold mt-4">{problem.title}</h1>
        <p className="text-slate-500 text-sm mt-2">📍 {problem.country || "Worldwide"}</p>
        <p className="text-slate-700 mt-4 leading-relaxed">{problem.description}</p>
        {problem.attemptedSolutions && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-4">
            <p className="font-bold text-sm">Already tried</p>
            <p className="text-slate-600 text-sm mt-1">{problem.attemptedSolutions}</p>
          </div>
        )}
        {(problem.tags?.length ?? 0) > 0 && (
          <p className="mt-4 flex gap-2 flex-wrap">
            {(problem.tags ?? []).map((t) => <span key={t} className="text-xs bg-slate-100 px-2 py-1 rounded-full">#{t}</span>)}
          </p>
        )}
      </article>

      <div className="card p-5 border-l-4 !border-l-teal-500">
        <p className="font-bold">🤖 SolveAtlas AI Assistant</p>
        <p className="text-slate-600 text-sm mt-1">
          The chatbot gives the first reply and asks for missing details. Then real people share
          solutions from their experience, and the problem owner confirms what worked.
          AI suggestions are labelled and never marked verified.
        </p>
      </div>

      <ProblemActions problemId={problem._id} example={!!problem.example} />

      <div>
        <h2 className="text-2xl font-extrabold">Solutions ({solutions.length})</h2>
        <div className="space-y-4 mt-4">
          {solutions.length
            ? solutions.map((s) => <SolutionCard key={s._id} s={s} />)
            : <EmptyState title="No solution yet" text="Be the first person to help with this problem." />}
        </div>
      </div>

      {!problem.example && <SolutionForm problemId={problem._id} />}
    </section>
  );
}
