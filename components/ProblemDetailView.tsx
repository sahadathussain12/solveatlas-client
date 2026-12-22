"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import SolutionCard from "@/components/SolutionCard";
import SolutionForm from "@/components/SolutionForm";
import ProblemActions from "@/components/ProblemActions";
import Comments from "@/components/Comments";
import EmptyState, { ErrorState } from "@/components/EmptyState";
import { categories } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { useSession } from "@/lib/auth-client";
import {
  deleteProblem, deleteSolution, getMyVotes, getSavedSolutions, getSolutions,
  removeVote, saveSolution, setSolutionOutcome, unsaveSolution, vote,
} from "@/lib/api";
import type { Problem, Solution, SolutionOutcome } from "@/lib/types";

// Real problem detail: author, images, counts, owner edit/delete,
// helpful vote, report, solutions (helpful/save/edit/delete/outcome),
// threaded comments. No example data anywhere.
export default function ProblemDetailView({ problem, initialSolutions, solutionsError }: {
  problem: Problem;
  initialSolutions: Solution[];
  solutionsError?: string;
}) {
  const { lang, t } = useLanguage();
  const router = useRouter();
  const { data: session } = useSession();
  const myId = session?.user?.id;
  const isOwner = !!myId && problem.userId === myId;
  const [solutions, setSolutions] = useState<Solution[]>(initialSolutions);
  const [solError, setSolError] = useState(solutionsError || "");
  const [myVotes, setMyVotes] = useState<Set<string>>(new Set());
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [openComments, setOpenComments] = useState<string | null>(null);
  const [helpfulCount, setHelpfulCount] = useState(problem.helpfulVotes);
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));

  const reloadSolutions = useCallback(() => {
    setSolError("");
    getSolutions({ problemId: problem._id, sort: "helpful", limit: 50 })
      .then((d) => setSolutions(d.solutions))
      .catch((e: Error) => setSolError(e.message));
  }, [problem._id]);

  // My votes + saved solutions, only when logged in.
  useEffect(() => {
    if (!myId) { setMyVotes(new Set()); setSavedIds(new Set()); return; }
    getMyVotes().then((votes) => setMyVotes(new Set(votes.map((v) => v.targetId)))).catch(() => {});
    getSavedSolutions().then((saved) => setSavedIds(new Set(saved.map((s) => s._id)))).catch(() => {});
  }, [myId]);

  const catIndex = categories.findIndex((c) => c.name === problem.category);
  const categoryName = catIndex >= 0 ? t.categoriesList[catIndex].name : problem.category;
  const statusName = (t.problemDetail.statuses as Record<string, string>)[(problem.status || "open").toLowerCase()]
    || t.problemDetail.statuses.open;

  async function removeProblem() {
    if (!confirm(t.x.deleteProblemConfirm)) return;
    try {
      await deleteProblem(problem._id);
      toast.success(t.x.deleted);
      router.push("/explore");
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  async function toggleSolutionVote(s: Solution) {
    const voted = myVotes.has(s._id);
    try {
      if (voted) { await removeVote(s._id); toast.success(t.x.voteRemoved); }
      else { await vote({ targetId: s._id, targetType: "solution", voteType: "helpful" }); toast.success(t.actions.helpfulOk); }
      setMyVotes((old) => { const next = new Set(old); if (voted) next.delete(s._id); else next.add(s._id); return next; });
      setSolutions((old) => old.map((x) => x._id === s._id
        ? { ...x, helpfulVotes: Math.max(0, (x.helpfulVotes || 0) + (voted ? -1 : 1)) } : x));
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  async function toggleSave(s: Solution) {
    const saved = savedIds.has(s._id);
    try {
      if (saved) { await unsaveSolution(s._id); toast.success(t.x.unsaved); }
      else { await saveSolution(s._id); toast.success(t.actions.saveOk); }
      setSavedIds((old) => { const next = new Set(old); if (saved) next.delete(s._id); else next.add(s._id); return next; });
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  async function removeSolution(s: Solution) {
    if (!confirm(t.x.deleteSolutionConfirm)) return;
    try {
      await deleteSolution(s._id);
      toast.success(t.x.deleted);
      reloadSolutions();
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  async function setOutcome(s: Solution, outcome: SolutionOutcome) {
    try {
      await setSolutionOutcome(s._id, outcome);
      toast.success(t.x.outcomeSaved);
      setSolutions((old) => old.map((x) => (x._id === s._id ? { ...x, outcome } : x)));
      router.refresh(); // problem status may become "solved"
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  return (
    <section className="max-w-4xl mx-auto px-4 py-12 space-y-6">
      <Link href="/explore" className="text-teal-700 font-semibold text-sm">{t.problemDetail.back}</Link>
      <article className="card p-6">
        <div className="flex gap-2 flex-wrap">
          <span className="text-xs bg-teal-500/20 text-teal-700 px-3 py-1 rounded-full">{categoryName}</span>
          <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full">{statusName}</span>
          {isOwner && <span className="text-xs bg-teal-600 text-white px-3 py-1 rounded-full">{t.x.yourProblem}</span>}
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold mt-4">{problem.title}</h1>
        <p className="text-slate-500 text-sm mt-2">
          📍 {problem.country || t.card.worldwide}
          {problem.authorName && <> · {t.x.by} {problem.authorName}</>}
          {typeof problem.solutionCount === "number" && <> · 💡 {num(problem.solutionCount)} {problem.solutionCount === 1 ? t.card.solution : t.card.solutions}</>}
        </p>
        <p className="text-slate-700 mt-4 leading-relaxed whitespace-pre-wrap">{problem.description}</p>
        {(problem.imageUrls?.length ?? 0) > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {problem.imageUrls!.map((url) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={url} src={url} alt="" loading="lazy" className="max-h-64 w-auto rounded-xl border border-slate-200 object-cover" />
            ))}
          </div>
        )}
        {problem.attemptedSolutions && (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-4">
            <p className="font-bold text-sm">{t.problemDetail.alreadyTried}</p>
            <p className="text-slate-600 text-sm mt-1 whitespace-pre-wrap">{problem.attemptedSolutions}</p>
          </div>
        )}
        {(problem.tags?.length ?? 0) > 0 && (
          <p className="mt-4 flex gap-2 flex-wrap">
            {problem.tags!.map((tag) => <span key={tag} className="text-xs bg-slate-100 px-2 py-1 rounded-full">#{tag}</span>)}
          </p>
        )}
        {isOwner && (
          <div className="flex flex-wrap gap-2 mt-5">
            <Link href={`/problems/${problem._id}/edit`} className="btn2 !py-2">{t.x.editBtn}</Link>
            <button type="button" onClick={removeProblem} className="btn2 !py-2 !text-red-600 !border-red-200">{t.x.deleteBtn}</button>
          </div>
        )}
      </article>

      <div className="card p-5 border-l-4 !border-l-teal-500">
        <p className="font-bold">{t.problemDetail.aiTitle}</p>
        <p className="text-slate-600 text-sm mt-1">{t.problemDetail.aiText}</p>
      </div>

      <ProblemActions
        problemId={problem._id}
        voted={myVotes.has(problem._id)}
        helpfulCount={helpfulCount}
        onVoteChange={(voted) => {
          setMyVotes((old) => { const next = new Set(old); if (voted) next.add(problem._id); else next.delete(problem._id); return next; });
          setHelpfulCount((c) => (typeof c === "number" ? Math.max(0, c + (voted ? 1 : -1)) : c));
        }}
      />

      <div>
        <h2 className="text-2xl font-extrabold">{t.problemDetail.solutions} ({num(solutions.length)})</h2>
        <div className="space-y-4 mt-4">
          {solError ? (
            <ErrorState message={solError} onRetry={reloadSolutions} />
          ) : solutions.length ? solutions.map((s) => (
            editingId === s._id ? (
              <SolutionForm
                key={s._id} editing={s}
                onDone={() => { setEditingId(null); reloadSolutions(); }}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <SolutionCard key={s._id} s={s}>
                <div className="flex flex-wrap gap-2 mt-4">
                  <button
                    type="button" aria-pressed={myVotes.has(s._id)} onClick={() => toggleSolutionVote(s)}
                    className={myVotes.has(s._id) ? "btn !py-1.5 !px-3 text-sm" : "btn2 !py-1.5 !px-3 text-sm"}
                  >
                    👍 {t.x.helpfulBtn}{typeof s.helpfulVotes === "number" ? ` (${num(s.helpfulVotes)})` : ""}
                  </button>
                  <button
                    type="button" aria-pressed={savedIds.has(s._id)} onClick={() => toggleSave(s)}
                    className="btn2 !py-1.5 !px-3 text-sm"
                  >
                    🔖 {savedIds.has(s._id) ? t.x.savedSolution : t.x.saveSolution}
                  </button>
                  <button
                    type="button" aria-expanded={openComments === s._id}
                    onClick={() => setOpenComments(openComments === s._id ? null : s._id)}
                    className="btn2 !py-1.5 !px-3 text-sm"
                  >
                    💬 {t.actions.comments}
                  </button>
                  {myId && s.userId === myId && (
                    <>
                      <button type="button" onClick={() => setEditingId(s._id)} className="btn2 !py-1.5 !px-3 text-sm">{t.x.editBtn}</button>
                      <button type="button" onClick={() => removeSolution(s)} className="btn2 !py-1.5 !px-3 text-sm !text-red-600 !border-red-200">{t.x.deleteBtn}</button>
                    </>
                  )}
                </div>
                {isOwner && (
                  <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 mt-4">
                    <p className="font-bold text-sm">{t.x.outcomeQuestion}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {([["worked", t.x.outcomeWorked], ["partially", t.x.outcomePartially], ["did_not_work", t.x.outcomeDidNot]] as [SolutionOutcome, string][])
                        .map(([value, label]) => (
                          <button
                            key={value} type="button" aria-pressed={s.outcome === value}
                            onClick={() => setOutcome(s, value)}
                            className={s.outcome === value ? "btn !py-1.5 !px-3 text-sm" : "btn2 !py-1.5 !px-3 text-sm"}
                          >
                            {label}
                          </button>
                        ))}
                    </div>
                  </div>
                )}
                {openComments === s._id && (
                  <div className="mt-4 border-t border-slate-200 pt-4">
                    <Comments solutionId={s._id} />
                  </div>
                )}
              </SolutionCard>
            )
          )) : (
            <EmptyState title={t.problemDetail.noSolutionTitle} text={t.problemDetail.noSolutionText} />
          )}
        </div>
      </div>

      <SolutionForm problemId={problem._id} onDone={reloadSolutions} />

      <div className="card p-5">
        <Comments problemId={problem._id} />
      </div>
    </section>
  );
}
