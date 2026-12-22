"use client";
import { use } from "react";
import EmptyState from "@/components/EmptyState";
import { useLanguage } from "@/lib/i18n";
// Public profile shell. Real profile data comes from the API after login setup.
export default function Profile({ params }: { params: Promise<{ username: string }> }) {
  const { username } = use(params);
  const { t } = useLanguage();
  return (
    <section className="max-w-4xl mx-auto px-4 py-12">
      <div className="card p-8 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-teal-500 text-white text-3xl font-extrabold flex items-center justify-center">
          {username.slice(0, 1).toUpperCase()}
        </div>
        <h1 className="text-3xl font-extrabold mt-4">@{username}</h1>
        <p className="text-slate-600 mt-2">{t.profilePage.subtitle}</p>
      </div>
      <div className="mt-6">
        <EmptyState title={t.profilePage.emptyTitle} text={t.profilePage.emptyText} />
      </div>
    </section>
  );
}
