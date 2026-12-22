"use client";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import DashboardShell from "@/components/DashboardShell";
import EmptyState, { ErrorState } from "@/components/EmptyState";
import SolutionCard from "@/components/SolutionCard";
import { CardSkeleton } from "@/components/Loading";
import { getSavedSolutions, unsaveSolution } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { SavedSolution } from "@/lib/types";

// Saved solutions: real list with unsave.
export default function Page() {
  const { lang, t } = useLanguage();
  const [saved, setSaved] = useState<SavedSolution[] | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    setError("");
    getSavedSolutions().then(setSaved).catch((e: Error) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  async function unsave(s: SavedSolution) {
    try {
      await unsaveSolution(s._id);
      toast.success(t.x.unsaved);
      setSaved((old) => (old || []).filter((x) => x._id !== s._id));
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  return (
    <DashboardShell title={t.dashboard.saved}>
      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : saved === null ? (
        <div className="space-y-4">{[0, 1].map((i) => <CardSkeleton key={i} />)}</div>
      ) : saved.length ? (
        <div className="space-y-4">
          {saved.map((s) => (
            <SolutionCard key={s._id} s={s} showProblemLink>
              <div className="flex flex-wrap items-center gap-3 mt-4">
                <button type="button" onClick={() => unsave(s)} className="btn2 !py-1.5 !px-3 text-sm">
                  🔖 {t.x.unsave}
                </button>
                {s.savedAt && (
                  <span className="text-xs text-slate-400">
                    {t.x.savedOn} {new Date(s.savedAt).toLocaleDateString(lang === "bn" ? "bn-BD" : undefined)}
                  </span>
                )}
              </div>
            </SolutionCard>
          ))}
        </div>
      ) : (
        <EmptyState
          title={t.dashboard.savedEmptyTitle} text={t.dashboard.savedEmptyText}
          actionHref="/solutions" actionLabel={t.nav.solutions}
        />
      )}
    </DashboardShell>
  );
}
