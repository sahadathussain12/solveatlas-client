import Link from "next/link";
import type { ReactNode } from "react";

const links: [string, string][] = [
  ["Overview", "/admin"],
  ["Users", "/admin/users"],
  ["Problems", "/admin/problems"],
  ["Solutions", "/admin/solutions"],
  ["Reports", "/admin/reports"],
  ["Categories", "/admin/categories"],
  ["Analytics", "/admin/analytics"],
  ["Settings", "/admin/settings"],
];

export default function AdminShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-[220px_1fr] gap-6">
      <aside className="card p-4 h-fit">
        <h2 className="font-extrabold px-2">Admin Panel</h2>
        <nav className="mt-3 flex md:flex-col gap-1 flex-wrap">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="px-3 py-2 rounded-lg text-slate-700 hover:bg-teal-50 hover:text-teal-700 text-sm font-medium">{label}</Link>
          ))}
        </nav>
        <p className="text-xs text-slate-400 px-2 mt-4">Admin role is checked on the server for every request.</p>
      </aside>
      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold">{title}</h1>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}
