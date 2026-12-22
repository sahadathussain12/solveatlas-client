"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import type { Problem } from "@/lib/types";
import { categories } from "@/lib/data";

// One real problem card. Counts and author come from the API.
export default function ProblemCard({ p }: { p: Problem }) {
  const { lang, t } = useLanguage();
  const catIndex = categories.findIndex((c) => c.name === p.category);
  const categoryName = catIndex >= 0 ? t.categoriesList[catIndex].name : p.category;
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));
  const status = (t.problemDetail.statuses as Record<string, string>)[(p.status || "open").toLowerCase()] || t.card.open;

  return (
    <article className="card p-5 flex flex-col">
      <div className="flex gap-2 flex-wrap">
        <span className="text-xs bg-teal-500/20 text-teal-700 px-3 py-1 rounded-full">{categoryName}</span>
        <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full">{status}</span>
      </div>
      <h3 className="font-bold text-lg mt-3">
        <Link href={`/problems/${p._id}`} className="hover:text-teal-700">{p.title}</Link>
      </h3>
      <p className="text-slate-600 mt-2 text-sm flex-1 line-clamp-3">{p.description || t.card.fallbackDesc}</p>
      {p.authorName && <p className="text-slate-500 text-xs mt-3">{t.x.by} {p.authorName}</p>}
      <p className="text-slate-500 text-sm mt-2">
        📍 {p.country || t.card.worldwide}
        {typeof p.solutionCount === "number" && (
          <> · 💡 {num(p.solutionCount)} {p.solutionCount === 1 ? t.card.solution : t.card.solutions}</>
        )}
        {typeof p.helpfulVotes === "number" && p.helpfulVotes > 0 && (
          <> · 👍 {num(p.helpfulVotes)} {t.x.helpfulVotes}</>
        )}
        {typeof p.commentCount === "number" && p.commentCount > 0 && (
          <> · 💬 {num(p.commentCount)} {t.x.commentsCount}</>
        )}
      </p>
      <Link href={`/problems/${p._id}`} className="text-teal-700 font-semibold text-sm mt-3">
        {t.card.view}
      </Link>
    </article>
  );
}
