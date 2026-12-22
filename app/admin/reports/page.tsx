import AdminShell from "@/components/AdminShell";
import EmptyState from "@/components/EmptyState";

export default function Page() {
  return (
    <AdminShell title="Reports">
      <EmptyState title="No reports yet." text="Reported content will appear here for review." />
    </AdminShell>
  );
}
