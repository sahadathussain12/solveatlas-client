import DashboardShell from "@/components/DashboardShell";
import EmptyState from "@/components/EmptyState";

export default function Page() {
  return (
    <DashboardShell title="My Solutions">
      <EmptyState title="You have not given a solution yet." text="Solutions you write will appear here, with helpful votes and owner feedback." />
    </DashboardShell>
  );
}
