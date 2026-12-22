"use client";
import DashboardShell from "@/components/DashboardShell";
import EmptyState from "@/components/EmptyState";
import { useLanguage } from "@/lib/i18n";
export default function Page() {
  const { t } = useLanguage();
  return (
    <DashboardShell title={t.dashboard.mySolutions}>
      <EmptyState title={t.dashboard.mySolutionsEmptyTitle} text={t.dashboard.mySolutionsEmptyText} />
    </DashboardShell>
  );
}
