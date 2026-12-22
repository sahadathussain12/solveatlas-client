"use client";
import AdminShell from "@/components/AdminShell";
import { AdminState, adminAction, fmtDate, useAdminData } from "@/components/AdminData";
import { deleteAdminProblem, getAdminProblems } from "@/lib/api";
import { categories } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";

export default function Page() {
  const { lang, t } = useLanguage();
  const { data, error, loading, reload } = useAdminData(getAdminProblems);
  const problems = data?.problems || [];
  return (
    <AdminShell title={t.admin.problems}>
      <AdminState loading={loading} error={error} empty={!problems.length} emptyText={t.admin.problemsEmpty} onRetry={reload}>
        <div className="space-y-3">
          {problems.map((p) => (
            <div key={p._id} className="card p-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold">{p.title}</p>
                <p className="text-sm text-slate-500 mt-1">{t.categoriesList[categories.findIndex((c) => c.name === p.category)]?.name || p.category} · {p.authorName ? p.authorName + " · " : ""}{p.country || "—"} · {(t.problemDetail.statuses as Record<string, string>)[(p.status || "open").toLowerCase()] || p.status} · {fmtDate(p.createdAt, lang)}</p>
              </div>
              <button className="btn2 !py-1.5 !text-red-600 !border-red-200"
                onClick={() => { if (confirm(t.admin.deleteConfirm)) adminAction(() => deleteAdminProblem(p._id), t.admin.problemDeleted, reload); }}>
                {t.admin.deleteBtn}
              </button>
            </div>
          ))}
        </div>
      </AdminState>
    </AdminShell>
  );
}
