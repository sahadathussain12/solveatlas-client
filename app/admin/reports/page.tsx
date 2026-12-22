"use client";
import AdminShell from "@/components/AdminShell";
import { AdminState, adminAction, fmtDate, useAdminData } from "@/components/AdminData";
import { getAdminReports, setReportStatus } from "@/lib/api";

export default function Page() {
  const { data, error, loading, reload } = useAdminData(getAdminReports);
  const reports = data?.reports || [];
  return (
    <AdminShell title="Reports">
      <AdminState loading={loading} error={error} empty={!reports.length} emptyText="No reports yet. Reported content will appear here.">
        <div className="space-y-3">
          {reports.map((r) => (
            <div key={r._id} className="card p-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold">{r.reason}</p>
                <p className="text-sm text-slate-500 mt-1">{r.targetType} · {r.status} · {fmtDate(r.createdAt)}</p>
                {r.description && <p className="text-sm text-slate-600 mt-1">{r.description}</p>}
              </div>
              {r.status === "pending" && (
                <div className="flex gap-2">
                  <button className="btn !py-1.5" onClick={() => adminAction(() => setReportStatus(r._id, "resolved"), "Report resolved.", reload)}>Resolve</button>
                  <button className="btn2 !py-1.5" onClick={() => adminAction(() => setReportStatus(r._id, "rejected"), "Report rejected.", reload)}>Reject</button>
                </div>
              )}
            </div>
          ))}
        </div>
      </AdminState>
    </AdminShell>
  );
}
