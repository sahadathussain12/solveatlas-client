"use client";
import Link from "next/link";
import SolutionCard from "@/components/SolutionCard";
import SolutionForm from "@/components/SolutionForm";
import ProblemActions from "@/components/ProblemActions";
import EmptyState from "@/components/EmptyState";
import { categories, localizedExampleProblems, localizedExampleSolutions } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import type { Problem, Solution } from "@/lib/types";

// Client view so every label follows the EN/বাংলা toggle.
// Example problem/solution text is swapped for the chosen language;
// real user content stays exactly as its author wrote it.
export default function ProblemDetailView({ id, real, realSolutions }: {
  id: string; real: Problem | null; realSolutions: Solution[];
}) {
  const { lang, t } = useLanguage();
  const problem = real || localizedExampleProblems(t).find((p) => p._id === id);
  const solutions = realSolutions.length
    ? realSolutions
    : localizedExampleSolutions(t).filter((s) => s.problemId === id);
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));

  if (!problem) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-12">
        <EmptyState title={t.problemDetail.notFoundTitle} text={t.problemDetail.notFoundText} />
        <p className="text-center mt-6"><Link className="btn" href="/explore">{t.problemDetail.exploreBtn}</Link></p>
      </section>
    );
  }

  const catIndex = categories.findIndex((c) => c.name === problem.category);
  const categoryName = catIndex >= 0 ? t.categoriesList[catIndex].name : problem.category;
  const statusName = problem.status === "Solved"
    ? t.problemDetail.statuses.Solved
    : problem.status === "Closed"
      ? t.problemDetail.statuses.Closed
      : t.problemDetail.statuses.Open;

  return (
    <section className="max-w-4xl mx-auto px-4 py-12 space-y-6">
      <Link href="/explore" className="text-teal-700 font-semibold text-sm">{t.problemDetail.back}</Link>
      <article className="card p-6">
        <div className="flex gap-2 flex-wrap">
          <span className="text-xs bg-teal-500/20 text-teal-700 px-3 py-1 rounded-full">{categoryName}</span>
          {problem.example && <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full">{t.problemDetail.exampleProblem}</span>}
          <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full">{statusName}</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold mt-4">{problem.title}</h1>
        <p className="text-slate-500 text-sm mt-2">📍 {problem.country || t.card.worldwide}</p>
        <p className="text-slate-700 mt-4 leading-relaxed">{problem.description}</p>
        {problem.attemptedSolutions && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-4">
            <p className="font-bold text-sm">{t.problemDetail.alreadyTried}</p>
            <p className="text-slate-600 text-sm mt-1">{problem.attemptedSolutions}</p>
          </div>
        )}
        {(problem.tags?.length ?? 0) > 0 && (
          <p className="mt-4 flex gap-2 flex-wrap">
            {(problem.tags ?? []).map((tag) => <span key={tag} className="text-xs bg-slate-100 px-2 py-1 rounded-full">#{tag}</span>)}
          </p>
        )}
      </article>
      <div className="card p-5 border-l-4 !border-l-teal-500">
        <p className="font-bold">{t.problemDetail.aiTitle}</p>
        <p className="text-slate-600 text-sm mt-1">{t.problemDetail.aiText}</p>
      </div>
      <ProblemActions problemId={problem._id} example={!!problem.example} />
      <div>
        <h2 className="text-2xl font-extrabold">{t.problemDetail.solutions} ({num(solutions.length)})</h2>
        <div className="space-y-4 mt-4">
          {solutions.length
            ? solutions.map((s) => <SolutionCard key={s._id} s={s} />)
            : <EmptyState title={t.problemDetail.noSolutionTitle} text={t.problemDetail.noSolutionText} />}
        </div>
      </div>
      {!problem.example && <SolutionForm problemId={problem._id} />}
    </section>
  );
}
