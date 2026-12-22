"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import DashboardShell from "@/components/DashboardShell";
import EmptyState, { ErrorState } from "@/components/EmptyState";
import ProblemCard from "@/components/ProblemCard";
import { ListSkeleton } from "@/components/Loading";
import { deleteProblem, getMyProblems } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { Problem } from "@/lib/types";

// My problems: real list with edit / delete.
export default function Page() {
  const { t } = useLanguage();
  const [problems, setProblems] = useState<Problem[] | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    setError("");
    getMyProblems().then(setProblems).catch((e: Error) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  async function remove(p: Problem) {
    if (!confirm(t.x.deleteProblemConfirm)) return;
    try {
      await deleteProblem(p._id);
      toast.success(t.x.deleted);
      load();
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  return (
    <DashboardShell title={t.dashboard.myProblems}>
      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : problems === null ? (
        <ListSkeleton />
      ) : problems.length ? (
        <div className="grid md:grid-cols-2 gap-4">
          {problems.map((p) => (
            <div key={p._id} className="space-y-2">
              <ProblemCard p={p} />
              <div className="flex gap-2">
                <Link href={`/problems/${p._id}/edit`} className="btn2 !py-1.5 !px-3 text-sm">{t.x.editBtn}</Link>
                <button type="button" onClick={() => remove(p)} className="btn2 !py-1.5 !px-3 text-sm !text-red-600 !border-red-200">
                  {t.x.deleteBtn}
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title={t.dashboard.myProblemsEmptyTitle} text={t.dashboard.myProblemsEmptyText}
          actionHref="/problems/new" actionLabel={t.x.shareCta}
        />
      )}
    </DashboardShell>
  );
}
