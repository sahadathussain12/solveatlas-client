import AdminShell from "@/components/AdminShell";
import EmptyState from "@/components/EmptyState";

export default function Page() {
  return (
    <AdminShell title="Users">
      <EmptyState title="No users to show yet." text="Registered users will appear here. Admin can change roles or suspend accounts." />
    </AdminShell>
  );
}
