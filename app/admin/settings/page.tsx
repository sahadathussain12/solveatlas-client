import AdminShell from "@/components/AdminShell";
import EmptyState from "@/components/EmptyState";

export default function Page() {
  return (
    <AdminShell title="Admin Settings">
      <EmptyState title="Nothing to change yet." text="Site settings will be added here when needed." />
    </AdminShell>
  );
}
