"use client";
import { use, useCallback, useEffect, useState } from "react";
import EmptyState, { ErrorState } from "@/components/EmptyState";
import ProblemCard from "@/components/ProblemCard";
import SolutionCard from "@/components/SolutionCard";
import { ListSkeleton } from "@/components/Loading";
import { ApiError, getUserProfile } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { Problem, Solution, UserCounts, UserProfile } from "@/lib/types";

// Public profile with real data: user, counts, problems, solutions.
// The API never returns the email here.
export default function Profile({ params }: { params: Promise<{ username: string }> }) {
  const { username } = use(params);
  const { lang, t } = useLanguage();
  const [data, setData] = useState<{
    user: UserProfile; problems: Problem[]; solutions: Solution[]; counts: UserCounts;
  } | null>(null);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));

  const load = useCallback(() => {
    setError(""); setNotFound(false);
    getUserProfile(username)
      .then(setData)
      .catch((e: Error) => {
        if (e instanceof ApiError && e.status === 404) setNotFound(true);
        else setError(e.message);
      });
  }, [username]);
  useEffect(load, [load]);

  if (notFound) {
    return (
      <section className="max-w-4xl mx-auto px-4 py-12">
        <EmptyState title={t.x.profileNotFoundTitle} text={t.x.profileNotFoundText}
          actionHref="/explore" actionLabel={t.x.exploreCta} />
      </section>
    );
  }
  if (error) {
    return (
      <section className="max-w-4xl mx-auto px-4 py-12">
        <ErrorState message={error} onRetry={load} />
      </section>
    );
  }
  if (!data) {
    return (
      <section className="max-w-4xl mx-auto px-4 py-12">
        <ListSkeleton count={3} />
      </section>
    );
  }

  const { user, problems, solutions, counts } = data;
  const name = user.name || username;
  const stats: [string, number | undefined][] = [
    [t.x.problemsPosted, counts.problems ?? problems.length],
    [t.x.solutionsGiven, counts.solutions ?? solutions.length],
    [t.x.helpfulVotes, counts.helpfulVotes],
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 py-12 space-y-8">
      <div className="card p-8 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-teal-500 text-white text-3xl font-extrabold flex items-center justify-center" aria-hidden>
          {name.slice(0, 1).toUpperCase()}
        </div>
        <h1 className="text-3xl font-extrabold mt-4">{name}</h1>
        <p className="text-slate-500">@{user.username || username}</p>
        {user.isExpert && (
          <span className="inline-block text-xs bg-teal-500/20 text-teal-700 px-3 py-1 rounded-full mt-2">⭐ {t.x.expertBadge}</span>
        )}
        {user.bio && <p className="text-slate-600 mt-3 max-w-xl mx-auto">{user.bio}</p>}
        <p className="text-slate-500 text-sm mt-3">
          {user.country && <>📍 {user.country} </>}
          {user.website && (
            <>· 🌐 <a href={user.website} target="_blank" rel="noreferrer" className="text-teal-700 font-semibold">{t.x.website}</a> </>
          )}
          {user.createdAt && (
            <>· {t.x.memberSince} {new Date(user.createdAt).toLocaleDateString(lang === "bn" ? "bn-BD" : undefined)}</>
          )}
        </p>
        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mt-6">
          {stats.map(([label, value]) => (
            <div key={label}>
              <p className="text-2xl font-extrabold">{typeof value === "number" ? num(value) : "—"}</p>
              <p className="text-slate-500 text-xs">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-extrabold">{t.dashboard.myProblems} ({num(problems.length)})</h2>
        <div className="mt-4">
          {problems.length ? (
            <div className="grid md:grid-cols-3 gap-4">
              {problems.map((p) => <ProblemCard key={p._id} p={p} />)}
            </div>
          ) : (
            <EmptyState title={t.profilePage.emptyTitle} text={t.profilePage.emptyText} />
          )}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-extrabold">{t.dashboard.mySolutions} ({num(solutions.length)})</h2>
        <div className="space-y-4 mt-4">
          {solutions.length ? (
            solutions.map((s) => <SolutionCard key={s._id} s={s} showProblemLink />)
          ) : (
            <EmptyState title={t.profilePage.emptyTitle} text={t.profilePage.emptyText} />
          )}
        </div>
      </div>
    </section>
  );
}
