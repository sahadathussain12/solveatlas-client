"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import DashboardShell from "@/components/DashboardShell";
import EmptyState, { ErrorState } from "@/components/EmptyState";
import { CardSkeleton } from "@/components/Loading";
import { getNotifications, markAllNotificationsRead, markNotificationRead } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { NotificationItem } from "@/lib/types";

// Notifications: real list, mark one / all as read.
export default function Page() {
  const { lang, t } = useLanguage();
  const [items, setItems] = useState<NotificationItem[] | null>(null);
  const [unread, setUnread] = useState(0);
  const [error, setError] = useState("");
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));
  const isRead = (n: NotificationItem) => !!(n.read ?? n.isRead);

  const load = useCallback(() => {
    setError("");
    getNotifications()
      .then((d) => { setItems(d.notifications || []); setUnread(d.unread || 0); })
      .catch((e: Error) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  async function markOne(n: NotificationItem) {
    try {
      await markNotificationRead(n._id);
      setItems((old) => (old || []).map((x) => (x._id === n._id ? { ...x, read: true, isRead: true } : x)));
      setUnread((u) => Math.max(0, u - 1));
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  async function markAll() {
    try {
      await markAllNotificationsRead();
      setItems((old) => (old || []).map((x) => ({ ...x, read: true, isRead: true })));
      setUnread(0);
      toast.success(t.x.updated);
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  return (
    <DashboardShell title={t.dashboard.notifications}>
      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : items === null ? (
        <div className="space-y-4">{[0, 1].map((i) => <CardSkeleton key={i} />)}</div>
      ) : items.length ? (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <p className="text-slate-600 text-sm">{num(unread)} {t.x.unread}</p>
            {unread > 0 && (
              <button type="button" onClick={markAll} className="btn2 !py-1.5 !px-3 text-sm">{t.x.markAllRead}</button>
            )}
          </div>
          <div className="space-y-3">
            {items.map((n) => (
              <div key={n._id} className={`card p-4 flex flex-wrap items-start justify-between gap-3 ${isRead(n) ? "" : "!border-teal-300 bg-teal-50/50"}`}>
                <div>
                  <p className="font-medium">{n.message || n.text || t.x.notificationFallback}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    {n.actorName && <>{n.actorName} · </>}
                    {n.createdAt && new Date(n.createdAt).toLocaleString(lang === "bn" ? "bn-BD" : undefined)}
                  </p>
                </div>
                <div className="flex gap-2">
                  {n.problemId && (
                    <Link href={`/problems/${n.problemId}`} className="btn2 !py-1.5 !px-3 text-sm">{t.x.viewBtn}</Link>
                  )}
                  {!isRead(n) && (
                    <button type="button" onClick={() => markOne(n)} className="btn !py-1.5 !px-3 text-sm">{t.x.markRead}</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </>
      ) : (
        <EmptyState title={t.dashboard.notificationsEmptyTitle} text={t.dashboard.notificationsEmptyText} />
      )}
    </DashboardShell>
  );
}
