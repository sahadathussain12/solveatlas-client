"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import { useLanguage } from "@/lib/i18n";
import { useSession } from "@/lib/auth-client";
import { Spinner } from "@/components/Loading";

// Dashboard layout + login guard: logged-out visitors see a clear
// login prompt instead of an empty dashboard shell.
export default function DashboardShell({ title, children }: { title: string; children: ReactNode }) {
  const { t } = useLanguage();
  const { data: session, isPending } = useSession();
  const links: [string, string][] = [
    [t.dashboard.overview, "/dashboard"],
    [t.dashboard.myProblems, "/dashboard/my-problems"],
    [t.dashboard.mySolutions, "/dashboard/my-solutions"],
    [t.dashboard.saved, "/dashboard/saved"],
    [t.dashboard.notifications, "/dashboard/notifications"],
    [t.dashboard.settings, "/dashboard/settings"],
  ];

  if (isPending) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-16 text-center" role="status">
        <Spinner className="h-8 w-8" />
        <p className="text-slate-500 mt-3">{t.shareProblemPage.checkingLogin}</p>
      </section>
    );
  }
  if (!session?.user) {
    return (
      <section className="max-w-xl mx-auto px-4 py-16">
        <div className="card p-8 text-center" role="alert">
          <p className="text-4xl" aria-hidden>🔐</p>
          <h1 className="font-extrabold text-2xl mt-3">{t.shareProblemPage.loggedOutTitle}</h1>
          <p className="text-slate-600 mt-2">{t.dashboard.loginNote}</p>
          <div className="flex flex-wrap justify-center gap-3 mt-5">
            <Link href="/login" className="btn">{t.x.goLogin}</Link>
            <Link href="/register" className="btn2">{t.x.createAccount}</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-[220px_1fr] gap-6">
      <aside className="card p-4 h-fit">
        <h2 className="font-extrabold px-2">{t.dashboard.myDashboard}</h2>
        <nav className="mt-3 flex md:flex-col gap-1 flex-wrap" aria-label={t.dashboard.myDashboard}>
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="px-3 py-2 rounded-lg text-slate-700 hover:bg-teal-50 hover:text-teal-700 text-sm font-medium">{label}</Link>
          ))}
        </nav>
        <p className="text-xs text-slate-400 px-2 mt-4">{t.dashboard.loginNote}</p>
      </aside>
      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold">{title}</h1>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}
