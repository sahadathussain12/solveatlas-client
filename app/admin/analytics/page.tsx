"use client";
import AdminShell from "@/components/AdminShell";
import AdminCharts from "@/components/AdminCharts";
import { AdminState, useAdminData } from "@/components/AdminData";
import { getAdminStats } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";

// Analytics from real counts only — no fake statistics.
export default function Page() {
  const { lang, t } = useLanguage();
  const { data, error, loading, reload } = useAdminData(getAdminStats);
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));
  const cards: [string, number | undefined][] = [
    [t.admin.totalUsers, data?.stats.users],
    [t.admin.totalProblems, data?.stats.problems],
    [t.admin.totalSolutions, data?.stats.solutions],
    [t.x.totalComments, data?.stats.comments],
    [t.x.totalReports, data?.stats.reports],
    [t.admin.pendingReports, data?.stats.pendingReports],
  ];
  return (
    <AdminShell title={t.admin.analytics}>
      <AdminState loading={loading} error={error} onRetry={reload}>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {cards.map(([label, value]) => (
            <div key={label} className="card p-6">
              <p className="text-slate-600 text-sm">{label}</p>
              <p className="text-3xl font-extrabold mt-2">{typeof value === "number" ? num(value) : "—"}</p>
            </div>
          ))}
        </div>
        <AdminCharts data={data} />
      </AdminState>
    </AdminShell>
  );
}
