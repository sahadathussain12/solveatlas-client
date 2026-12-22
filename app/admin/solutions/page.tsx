"use client";
import Link from "next/link";
import AdminShell from "@/components/AdminShell";
import { AdminState, adminAction, fmtDate, useAdminData } from "@/components/AdminData";
import { deleteAdminSolution, getAdminSolutions } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";

// Admin solutions: moderation list with delete.
export default function Page() {
  const { lang, t } = useLanguage();
  const { data, error, loading, reload } = useAdminData(getAdminSolutions);
  const solutions = data?.solutions || [];
  return (
    <AdminShell title={t.admin.solutions}>
      <AdminState loading={loading} error={error} empty={!solutions.length} emptyText={t.admin.solutionsEmpty} onRetry={reload}>
        <div className="space-y-3">
          {solutions.map((s) => {
            const raw = s.outcome || s.verificationStatus || "proposed";
            return (
              <div key={s._id} className="card p-5 flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium">{s.description}</p>
                  <p className="text-sm text-slate-500 mt-2">
                    {s.authorName && <>{s.authorName} · </>}
                    {t.admin.status}: {(t.solutionCard.statuses as Record<string, string>)[raw] || raw}
                    {typeof s.helpfulVotes === "number" && <> · 👍 {s.helpfulVotes}</>}
                    {" "}· {fmtDate(s.createdAt, lang)}
                  </p>
                  {s.problemId && (
                    <Link href={`/problems/${s.problemId}`} className="text-teal-700 text-sm font-semibold">
                      {s.problemTitle || t.x.viewProblem}
                    </Link>
                  )}
                </div>
                <button
                  type="button" className="btn2 !py-1.5 !text-red-600 !border-red-200"
                  onClick={() => { if (confirm(t.x.deleteSolutionAdminConfirm)) adminAction(() => deleteAdminSolution(s._id), t.x.solutionDeleted, reload); }}
                >
                  {t.admin.deleteBtn}
                </button>
              </div>
            );
          })}
        </div>
      </AdminState>
    </AdminShell>
  );
}
