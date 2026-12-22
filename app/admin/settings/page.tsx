"use client";
import AdminShell from "@/components/AdminShell";
import EmptyState from "@/components/EmptyState";
import { useLanguage } from "@/lib/i18n";
export default function Page() {
  const { t } = useLanguage();
  return (
    <AdminShell title={t.admin.settingsTitle}>
      <EmptyState title={t.admin.settingsEmptyTitle} text={t.admin.settingsEmptyText} />
    </AdminShell>
  );
}
