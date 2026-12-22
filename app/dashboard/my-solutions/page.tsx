"use client";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import DashboardShell from "@/components/DashboardShell";
import EmptyState, { ErrorState } from "@/components/EmptyState";
import SolutionCard from "@/components/SolutionCard";
import SolutionForm from "@/components/SolutionForm";
import { CardSkeleton } from "@/components/Loading";
import { deleteSolution, getMySolutions } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { Solution } from "@/lib/types";

// My solutions: real list with edit / delete.
export default function Page() {
  const { t } = useLanguage();
  const [solutions, setSolutions] = useState<Solution[] | null>(null);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);

  const load = useCallback(() => {
    setError("");
    getMySolutions().then(setSolutions).catch((e: Error) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  async function remove(s: Solution) {
    if (!confirm(t.x.deleteSolutionConfirm)) return;
    try {
      await deleteSolution(s._id);
      toast.success(t.x.deleted);
      load();
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  return (
    <DashboardShell title={t.dashboard.mySolutions}>
      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : solutions === null ? (
        <div className="space-y-4">{[0, 1].map((i) => <CardSkeleton key={i} />)}</div>
      ) : solutions.length ? (
        <div className="space-y-4">
          {solutions.map((s) => (
            editingId === s._id ? (
              <SolutionForm
                key={s._id} editing={s}
                onDone={() => { setEditingId(null); load(); }}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <SolutionCard key={s._id} s={s} showProblemLink>
                <div className="flex gap-2 mt-4">
                  <button type="button" onClick={() => setEditingId(s._id)} className="btn2 !py-1.5 !px-3 text-sm">{t.x.editBtn}</button>
                  <button type="button" onClick={() => remove(s)} className="btn2 !py-1.5 !px-3 text-sm !text-red-600 !border-red-200">{t.x.deleteBtn}</button>
                </div>
              </SolutionCard>
            )
          ))}
        </div>
      ) : (
        <EmptyState
          title={t.dashboard.mySolutionsEmptyTitle} text={t.dashboard.mySolutionsEmptyText}
          actionHref="/explore" actionLabel={t.x.exploreCta}
        />
      )}
    </DashboardShell>
  );
}
