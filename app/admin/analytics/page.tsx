import AdminShell from "@/components/AdminShell";
import EmptyState from "@/components/EmptyState";

export default function Page() {
  return (
    <AdminShell title="Analytics">
      <EmptyState title="No analytics yet." text="Real usage numbers will appear here after launch. No fake statistics." />
    </AdminShell>
  );
}
