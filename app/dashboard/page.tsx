import Link from "next/link";
import DashboardShell from "@/components/DashboardShell";

export default function Dashboard() {
  return (
    <DashboardShell title="Overview">
      <p className="text-slate-600">Your real counts will come from the database after login. No fake numbers.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {[["My Problems", "/dashboard/my-problems"], ["My Solutions", "/dashboard/my-solutions"], ["Saved Solutions", "/dashboard/saved"], ["Notifications", "/dashboard/notifications"]].map(([x, href]) => (
          <Link key={x} href={href} className="card p-6 hover:border-teal-400">
            <p className="text-slate-600 text-sm">{x}</p>
            <p className="text-3xl font-extrabold mt-2">—</p>
          </Link>
        ))}
      </div>
      <div className="flex flex-wrap gap-3 mt-8">
        <Link className="btn" href="/problems/new">Share a Problem</Link>
        <Link className="btn2" href="/explore">Explore</Link>
      </div>
    </DashboardShell>
  );
}
