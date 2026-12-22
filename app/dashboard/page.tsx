"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import { ErrorState } from "@/components/EmptyState";
import { getMe, getNotifications } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { UserCounts } from "@/lib/types";

// Dashboard overview with real counts from GET /api/users/me.
export default function Dashboard() {
  const { lang, t } = useLanguage();
  const [counts, setCounts] = useState<UserCounts | null>(null);
  const [unread, setUnread] = useState<number | undefined>(undefined);
  const [error, setError] = useState("");
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));

  const load = useCallback(() => {
    setError("");
    getMe()
      .then((d) => setCounts(d.counts || {}))
      .catch((e: Error) => setError(e.message));
    getNotifications()
      .then((d) => setUnread(d.unread))
      .catch(() => { /* overview still works without this */ });
  }, []);
  useEffect(load, [load]);

  const cards: [string, string, number | undefined][] = [
    [t.dashboard.myProblems, "/dashboard/my-problems", counts?.problems],
    [t.dashboard.mySolutions, "/dashboard/my-solutions", counts?.solutions],
    [t.dashboard.saved, "/dashboard/saved", counts?.saved ?? counts?.savedSolutions],
    [t.dashboard.notifications, "/dashboard/notifications", unread ?? counts?.unreadNotifications ?? counts?.notifications],
  ];

  return (
    <DashboardShell title={t.dashboard.overview}>
      <p className="text-slate-600">{t.dashboard.overviewText}</p>
      {error ? (
        <div className="mt-6"><ErrorState message={error} onRetry={load} /></div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {cards.map(([label, href, value]) => (
            <Link key={href} href={href} className="card p-6 hover:border-teal-400">
              <p className="text-slate-600 text-sm">{label}</p>
              <p className="text-3xl font-extrabold mt-2">
                {counts === null && value === undefined ? "…" : num(value ?? 0)}
              </p>
            </Link>
          ))}
        </div>
      )}
      <div className="flex flex-wrap gap-3 mt-8">
        <Link className="btn" href="/problems/new">{t.dashboard.shareBtn}</Link>
        <Link className="btn2" href="/explore">{t.dashboard.exploreBtn}</Link>
      </div>
    </DashboardShell>
  );
}
