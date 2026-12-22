import DashboardShell from "@/components/DashboardShell";
import EmptyState from "@/components/EmptyState";

export default function Page() {
  return (
    <DashboardShell title="My Problems">
      <EmptyState title="You have not posted a problem yet." text="Problems you share will appear here with their solutions and status." />
    </DashboardShell>
  );
}
