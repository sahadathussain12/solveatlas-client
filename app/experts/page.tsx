"use client";
import Link from "next/link";
import EmptyState from "@/components/EmptyState";
import { useLanguage } from "@/lib/i18n";
// No fake experts. This page fills from real helpful contributors later.
export default function Experts() {
  const { t } = useLanguage();
  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">{t.expertsPage.title}</h1>
      <p className="text-slate-600 mt-2">{t.expertsPage.subtitle}</p>
      <div className="mt-8"><EmptyState title={t.expertsPage.emptyTitle} text={t.expertsPage.emptyText} /></div>
      <p className="text-center mt-6"><Link className="btn" href="/explore">{t.expertsPage.helpBtn}</Link></p>
    </section>
  );
}
