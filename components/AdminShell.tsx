"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { useLanguage } from "@/lib/i18n";

export default function AdminShell({ title, children }: { title: string; children: ReactNode }) {
  const { t } = useLanguage();
  const links: [string, string][] = [
    [t.admin.overview, "/admin"],
    [t.admin.users, "/admin/users"],
    [t.admin.problems, "/admin/problems"],
    [t.admin.solutions, "/admin/solutions"],
    [t.admin.reports, "/admin/reports"],
    [t.admin.categories, "/admin/categories"],
    [t.admin.analytics, "/admin/analytics"],
    [t.admin.settings, "/admin/settings"],
  ];
  return (
    <section className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-[220px_1fr] gap-6">
      <aside className="card p-4 h-fit">
        <h2 className="font-extrabold px-2">{t.admin.panel}</h2>
        <nav className="mt-3 flex md:flex-col gap-1 flex-wrap">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="px-3 py-2 rounded-lg text-slate-700 hover:bg-teal-50 hover:text-teal-700 text-sm font-medium">{label}</Link>
          ))}
        </nav>
        <p className="text-xs text-slate-400 px-2 mt-4">{t.admin.serverNote}</p>
      </aside>
      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold">{title}</h1>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}
