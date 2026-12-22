"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import EmptyState, { ErrorState } from "@/components/EmptyState";
import { ListSkeleton } from "@/components/Loading";
import { getExperts } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { Expert } from "@/lib/types";

// Real experts only (marked by an admin). Honest empty state otherwise,
// with a clear explanation of how someone becomes an expert.
export default function Experts() {
  const { lang, t } = useLanguage();
  const [experts, setExperts] = useState<Expert[] | null>(null);
  const [error, setError] = useState("");
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));

  const load = useCallback(() => {
    setError("");
    getExperts().then(setExperts).catch((e: Error) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">{t.expertsPage.title}</h1>
      <p className="text-slate-600 mt-2">{t.expertsPage.subtitle}</p>

      <div className="mt-8">
        {error ? (
          <ErrorState message={error} onRetry={load} />
        ) : experts === null ? (
          <ListSkeleton count={3} />
        ) : experts.length ? (
          <div className="grid md:grid-cols-3 gap-4">
            {experts.map((e) => {
              const name = e.name || e.username || t.actions.user;
              const solutions = e.counts?.solutions ?? e.solutionCount;
              const helpful = e.counts?.helpfulVotes ?? e.helpfulVotes;
              const card = (
                <>
                  <div className="w-16 h-16 mx-auto rounded-full bg-teal-500 text-white text-2xl font-extrabold flex items-center justify-center" aria-hidden>
                    {name.slice(0, 1).toUpperCase()}
                  </div>
                  <h2 className="font-bold text-lg mt-3">{name}</h2>
                  <span className="inline-block text-xs bg-teal-500/20 text-teal-700 px-3 py-1 rounded-full mt-1">⭐ {t.x.expertBadge}</span>
                  {e.country && <p className="text-slate-500 text-sm mt-2">📍 {e.country}</p>}
                  {e.bio && <p className="text-slate-600 text-sm mt-2 line-clamp-3">{e.bio}</p>}
                  <p className="text-slate-500 text-sm mt-3">
                    {typeof solutions === "number" && <>{num(solutions)} {t.x.solutionsGiven}</>}
                    {typeof helpful === "number" && <> · 👍 {num(helpful)} {t.x.helpfulVotes}</>}
                  </p>
                </>
              );
              return e.username ? (
                <Link key={e._id || e.username} href={`/profile/${encodeURIComponent(e.username)}`} className="card p-6 text-center hover:border-teal-400">
                  {card}
                </Link>
              ) : (
                <div key={e._id || name} className="card p-6 text-center">{card}</div>
              );
            })}
          </div>
        ) : (
          <EmptyState title={t.expertsPage.emptyTitle} text={t.expertsPage.emptyText} />
        )}
      </div>

      <div className="card p-6 mt-8 border-l-4 !border-l-teal-500">
        <h2 className="font-extrabold">{t.x.howExpertTitle}</h2>
        <p className="text-slate-600 text-sm mt-2">{t.x.howExpertText}</p>
      </div>
      <p className="text-center mt-6"><Link className="btn" href="/explore">{t.expertsPage.helpBtn}</Link></p>
    </section>
  );
}
