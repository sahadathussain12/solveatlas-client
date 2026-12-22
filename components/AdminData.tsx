"use client";
// Small helpers for admin pages: loading / error / empty states.
// Real data only — if login or admin role is missing, the server
// message is shown clearly instead of fake numbers.
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useLanguage } from "@/lib/i18n";

export function useAdminData<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    load()
      .then((d) => { if (alive) { setData(d); setError(""); } })
      .catch((e: Error) => { if (alive) setError(e.message); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey]);

  return { data, error, loading, reload: () => setReloadKey((k) => k + 1) };
}

export function AdminState({ loading, error, empty, emptyText, onRetry, children }: {
  loading: boolean; error: string; empty?: boolean; emptyText?: string; onRetry?: () => void; children: ReactNode;
}) {
  const { t } = useLanguage();
  if (loading) return (
    <div className="card space-y-3 p-5" role="status" aria-label={t.admin.loading}>
      {[0, 1, 2, 3].map((i) => <div key={i} className="h-6 animate-pulse rounded-lg bg-slate-200" />)}
    </div>
  );
  if (error)
    return (
      <div className="card p-8 text-center">
        <p className="text-4xl">🔐</p>
        <p className="font-bold mt-3">{error}</p>
        <p className="text-sm text-slate-500 mt-1">{t.admin.adminOnlyNote}</p>
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          <Link href="/login" className="btn">{t.admin.goToLogin}</Link>
          {onRetry && <button type="button" onClick={onRetry} className="btn2">{t.x.retry}</button>}
        </div>
      </div>
    );
  if (empty) return <div className="card p-8 text-center text-slate-500">{emptyText || t.admin.nothingHere}</div>;
  return <>{children}</>;
}

// Run an admin action with a toast, then reload the list.
export async function adminAction(fn: () => Promise<unknown>, ok: string, reload: () => void) {
  try {
    await fn();
    toast.success(ok);
    reload();
  } catch (e) {
    toast.error((e as Error).message);
  }
}

export const fmtDate = (d?: string, lang?: string) => (d ? new Date(d).toLocaleDateString(lang === "bn" ? "bn-BD" : undefined) : "—");
