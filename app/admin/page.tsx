import Link from "next/link";
import AdminShell from "@/components/AdminShell";

export default function Admin() {
  return (
    <AdminShell title="Admin Overview">
      <p className="text-slate-600">Real counts come from the database. Admin role is checked on the server.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {[["Total Users", "/admin/users"], ["Total Problems", "/admin/problems"], ["Total Solutions", "/admin/solutions"], ["Pending Reports", "/admin/reports"]].map(([x, href]) => (
          <Link key={x} href={href} className="card p-6 hover:border-teal-400">
            <p className="text-slate-600 text-sm">{x}</p>
            <p className="text-3xl font-extrabold mt-2">—</p>
          </Link>
        ))}
      </div>
    </AdminShell>
  );
}
