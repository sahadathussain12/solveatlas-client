"use client";
import Link from "next/link";
import AdminShell from "@/components/AdminShell";
import { AdminState, useAdminData, fmtDate } from "@/components/AdminData";
import { getAdminStats } from "@/lib/api";

export default function Admin() {
  const { data, error, loading } = useAdminData(getAdminStats);
  const cards: [string, number | undefined, string, string][] = [
    ["Total Users", data?.stats.users, "/admin/users", "👥"],
    ["Total Problems", data?.stats.problems, "/admin/problems", "🧩"],
    ["Total Solutions", data?.stats.solutions, "/admin/solutions", "💡"],
    ["Pending Reports", data?.stats.pendingReports, "/admin/reports", "🚩"],
  ];
  return (
    <AdminShell title="Admin Overview">
      <p className="text-slate-600">Real counts from the database. Admin role is checked on the server.</p>
      <AdminState loading={loading} error={error}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {cards.map(([label, value, href, icon]) => (
            <Link key={label} href={href} className="card p-6 hover:border-teal-400">
              <p className="text-slate-600 text-sm">{icon} {label}</p>
              <p className="text-3xl font-extrabold mt-2">{value ?? "—"}</p>
            </Link>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="card p-6">
            <h2 className="font-extrabold">Recent Users</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {(data?.recentUsers || []).map((u) => (
                <li key={u._id} className="flex justify-between gap-2"><span className="font-medium">{u.name || u.email}</span><span className="text-slate-400">{u.role} · {fmtDate(u.createdAt)}</span></li>
              ))}
              {!data?.recentUsers?.length && <li className="text-slate-400">No users yet.</li>}
            </ul>
          </div>
          <div className="card p-6">
            <h2 className="font-extrabold">Recent Problems</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {(data?.recentProblems || []).map((p) => (
                <li key={p._id} className="flex justify-between gap-2"><span className="font-medium">{p.title}</span><span className="text-slate-400">{p.category}</span></li>
              ))}
              {!data?.recentProblems?.length && <li className="text-slate-400">No problems yet.</li>}
            </ul>
          </div>
        </div>
      </AdminState>
    </AdminShell>
  );
}
