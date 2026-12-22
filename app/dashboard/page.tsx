"use client";
import Link from "next/link";
import DashboardShell from "@/components/DashboardShell";
import { useLanguage } from "@/lib/i18n";
export default function Dashboard() {
  const { t } = useLanguage();
  const cards: [string, string][] = [
    [t.dashboard.myProblems, "/dashboard/my-problems"],
    [t.dashboard.mySolutions, "/dashboard/my-solutions"],
    [t.dashboard.saved, "/dashboard/saved"],
    [t.dashboard.notifications, "/dashboard/notifications"],
  ];
  return (
    <DashboardShell title={t.dashboard.overview}>
      <p className="text-slate-600">{t.dashboard.overviewText}</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {cards.map(([x, href]) => (
          <Link key={href} href={href} className="card p-6 hover:border-teal-400">
            <p className="text-slate-600 text-sm">{x}</p>
            <p className="text-3xl font-extrabold mt-2">—</p>
          </Link>
        ))}
      </div>
      <div className="flex flex-wrap gap-3 mt-8">
        <Link className="btn" href="/problems/new">{t.dashboard.shareBtn}</Link>
        <Link className="btn2" href="/explore">{t.dashboard.exploreBtn}</Link>
      </div>
    </DashboardShell>
  );
}
