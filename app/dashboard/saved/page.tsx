import DashboardShell from "@/components/DashboardShell";
import EmptyState from "@/components/EmptyState";

export default function Page() {
  return (
    <DashboardShell title="Saved Solutions">
      <EmptyState title="No saved solutions yet." text="Tap Save on a solution and it will stay here for later." />
    </DashboardShell>
  );
}
