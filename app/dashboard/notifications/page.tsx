import DashboardShell from "@/components/DashboardShell";
import EmptyState from "@/components/EmptyState";

export default function Page() {
  return (
    <DashboardShell title="Notifications">
      <EmptyState title="No notifications yet." text="When someone answers your problem or votes helpful, you will see it here." />
    </DashboardShell>
  );
}
