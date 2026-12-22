"use client";
import Link from "next/link";
import AdminShell from "@/components/AdminShell";
import AdminCharts from "@/components/AdminCharts";
import { AdminState, useAdminData, fmtDate } from "@/components/AdminData";
import { getAdminStats } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";

// Admin overview: real stats, category + last-7-days bars, recent lists.
export default function Admin() {
  const { lang, t } = useLanguage();
  const { data, error, loading, reload } = useAdminData(getAdminStats);
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));
  const cards: [string, number | undefined, string, string][] = [
    [t.admin.totalUsers, data?.stats.users, "/admin/users", "👥"],
    [t.admin.totalProblems, data?.stats.problems, "/admin/problems", "🧩"],
    [t.admin.totalSolutions, data?.stats.solutions, "/admin/solutions", "💡"],
    [t.admin.pendingReports, data?.stats.pendingReports, "/admin/reports", "🚩"],
  ];
  return (
    <AdminShell title={t.admin.overviewTitle}>
      <p className="text-slate-600">{t.admin.overviewText}</p>
      <AdminState loading={loading} error={error} onRetry={reload}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {cards.map(([label, value, href, icon]) => (
            <Link key={label} href={href} className="card p-6 hover:border-teal-400">
              <p className="text-slate-600 text-sm">{icon} {label}</p>
              <p className="text-3xl font-extrabold mt-2">{typeof value === "number" ? num(value) : "—"}</p>
            </Link>
          ))}
        </div>
        <AdminCharts data={data} />
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="card p-6">
            <h2 className="font-extrabold">{t.admin.recentUsers}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {(data?.recentUsers || []).map((u) => (
                <li key={u._id} className="flex justify-between gap-2">
                  <span className="font-medium">{u.name || u.email}</span>
                  <span className="text-slate-400">{(t.admin.roles as Record<string, string>)[u.role] || u.role} · {fmtDate(u.createdAt, lang)}</span>
                </li>
              ))}
              {!data?.recentUsers?.length && <li className="text-slate-400">{t.admin.noUsersYet}</li>}
            </ul>
          </div>
          <div className="card p-6">
            <h2 className="font-extrabold">{t.admin.recentProblems}</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {(data?.recentProblems || []).map((p) => (
                <li key={p._id} className="flex justify-between gap-2">
                  <Link href={`/problems/${p._id}`} className="font-medium hover:text-teal-700">{p.title}</Link>
                  <span className="text-slate-400">{p.category}</span>
                </li>
              ))}
              {!data?.recentProblems?.length && <li className="text-slate-400">{t.admin.noProblemsYet}</li>}
            </ul>
          </div>
        </div>
      </AdminState>
    </AdminShell>
  );
}
