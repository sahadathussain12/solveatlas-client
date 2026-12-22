"use client";
import AdminShell from "@/components/AdminShell";
import { AdminState, fmtDate, useAdminData } from "@/components/AdminData";
import { getAdminSolutions } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";

export default function Page() {
  const { lang, t } = useLanguage();
  const { data, error, loading } = useAdminData(getAdminSolutions);
  const solutions = data?.solutions || [];
  return (
    <AdminShell title={t.admin.solutions}>
      <AdminState loading={loading} error={error} empty={!solutions.length} emptyText={t.admin.solutionsEmpty}>
        <div className="space-y-3">
          {solutions.map((s) => (
            <div key={s._id} className="card p-5">
              <p className="font-medium">{s.description}</p>
              <p className="text-sm text-slate-500 mt-2">{t.admin.status}: {(t.solutionCard.statuses as Record<string, string>)[s.verificationStatus || "proposed"] || s.verificationStatus} · {fmtDate(s.createdAt, lang)}</p>
            </div>
          ))}
        </div>
      </AdminState>
    </AdminShell>
  );
}
