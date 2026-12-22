import AdminShell from "@/components/AdminShell";
import EmptyState from "@/components/EmptyState";

export default function Page() {
  return (
    <AdminShell title="Problems">
      <EmptyState title="No problems to moderate yet." text="Posted problems will appear here for moderation." />
    </AdminShell>
  );
}
