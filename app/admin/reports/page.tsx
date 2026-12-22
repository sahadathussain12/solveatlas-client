"use client";
import AdminShell from "@/components/AdminShell";
import { AdminState, adminAction, fmtDate, useAdminData } from "@/components/AdminData";
import { getAdminReports, setReportStatus } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";

export default function Page() {
  const { lang, t } = useLanguage();
  const { data, error, loading, reload } = useAdminData(getAdminReports);
  const reports = data?.reports || [];
  return (
    <AdminShell title={t.admin.reports}>
      <AdminState loading={loading} error={error} empty={!reports.length} emptyText={t.admin.reportsEmpty} onRetry={reload}>
        <div className="space-y-3">
          {reports.map((r) => (
            <div key={r._id} className="card p-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold">{r.reason}</p>
                <p className="text-sm text-slate-500 mt-1">{r.targetType} · {(t.admin.reportStatuses as Record<string, string>)[r.status] || r.status} · {fmtDate(r.createdAt, lang)}</p>
                {r.description && <p className="text-sm text-slate-600 mt-1">{r.description}</p>}
              </div>
              {r.status === "pending" && (
                <div className="flex gap-2">
                  <button className="btn !py-1.5" onClick={() => adminAction(() => setReportStatus(r._id, "resolved"), t.admin.reportResolved, reload)}>{t.admin.resolveBtn}</button>
                  <button className="btn2 !py-1.5" onClick={() => adminAction(() => setReportStatus(r._id, "rejected"), t.admin.reportRejected, reload)}>{t.admin.rejectBtn}</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </AdminState>
    </AdminShell>
  );
}
