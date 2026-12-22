import AdminShell from "@/components/AdminShell";
import EmptyState from "@/components/EmptyState";

export default function Page() {
  return (
    <AdminShell title="Categories">
      <EmptyState title="Categories are set in code for now." text="Technology, Software, Internet, Education, Home, Business, Daily Life, Travel." />
    </AdminShell>
  );
}
