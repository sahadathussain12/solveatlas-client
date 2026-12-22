"use client";
import { useLanguage } from "@/lib/i18n";
import type { AdminStatsResponse } from "@/lib/api";

// Simple real-data bars for admin overview + analytics.
// No chart library, no fake numbers: bar width = value / max value.
export default function AdminCharts({ data }: { data: AdminStatsResponse | null }) {
  const { lang, t } = useLanguage();
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));
  const byCategory = (data?.byCategory || []).map((c) => ({
    label: c.category || c.name || "—", count: c.count || 0,
  }));
  const last7 = (data?.last7Days || []).map((d) => ({
    label: d.date,
    count: d.count ?? ((d.problems || 0) + (d.users || 0) + (d.solutions || 0)),
  }));

  function bars(title: string, rows: { label: string; count: number }[]) {
    const max = Math.max(1, ...rows.map((r) => r.count));
    return (
      <div className="card p-6">
        <h2 className="font-extrabold">{title}</h2>
        {rows.length ? (
          <ul className="mt-4 space-y-3">
            {rows.map((r) => (
              <li key={r.label}>
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{r.label}</span>
                  <span className="text-slate-500">{num(r.count)}</span>
                </div>
                <div className="h-2.5 bg-slate-100 rounded-full mt-1" role="img" aria-label={`${r.label}: ${r.count}`}>
                  <div className="h-2.5 bg-teal-500 rounded-full" style={{ width: `${Math.round((r.count / max) * 100)}%` }} />
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-400 text-sm mt-3">{t.x.noDataYet}</p>
        )}
      </div>
    );
  }

  return (
    <div className="grid md:grid-cols-2 gap-4 mt-6">
      {bars(t.x.byCategory, byCategory)}
      {bars(t.x.last7Days, last7)}
    </div>
  );
}
