"use client";
import DashboardShell from "@/components/DashboardShell";
import EmptyState from "@/components/EmptyState";
import { useLanguage } from "@/lib/i18n";
export default function Page() {
  const { t } = useLanguage();
  return (
    <DashboardShell title={t.dashboard.saved}>
      <EmptyState title={t.dashboard.savedEmptyTitle} text={t.dashboard.savedEmptyText} />
    </DashboardShell>
  );
}
