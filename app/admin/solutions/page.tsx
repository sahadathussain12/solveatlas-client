import AdminShell from "@/components/AdminShell";
import EmptyState from "@/components/EmptyState";

export default function Page() {
  return (
    <AdminShell title="Solutions">
      <EmptyState title="No solutions to review yet." text="Solutions and verification requests will appear here." />
    </AdminShell>
  );
}
