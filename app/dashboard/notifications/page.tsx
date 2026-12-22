"use client";
import DashboardShell from "@/components/DashboardShell";
import EmptyState from "@/components/EmptyState";
import { useLanguage } from "@/lib/i18n";
export default function Page() {
  const { t } = useLanguage();
  return (
    <DashboardShell title={t.dashboard.notifications}>
      <EmptyState title={t.dashboard.notificationsEmptyTitle} text={t.dashboard.notificationsEmptyText} />
    </DashboardShell>
  );
}
