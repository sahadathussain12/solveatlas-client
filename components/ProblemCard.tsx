"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import type { Problem } from "@/lib/types";
import { categories } from "@/lib/data";

export default function ProblemCard({ p }: { p: Problem }) {
  const { lang, t } = useLanguage();
  const catIndex = categories.findIndex((c) => c.name === p.category);
  const categoryName = catIndex >= 0 ? t.categoriesList[catIndex].name : p.category;
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));

  return (
    <article className="card p-5 flex flex-col">
      <div className="flex gap-2 flex-wrap">
        <span className="text-xs bg-teal-500/20 text-teal-700 px-3 py-1 rounded-full">{categoryName}</span>
        {p.example && (
          <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full">{t.card.example}</span>
        )}
      </div>
      <h3 className="font-bold text-lg mt-3">
        <Link href={`/problems/${p._id}`} className="hover:text-teal-700">{p.title}</Link>
      </h3>
      <p className="text-slate-600 mt-2 text-sm flex-1">{p.description || t.card.fallbackDesc}</p>
      <p className="text-slate-500 text-sm mt-4">
        📍 {p.country || t.card.worldwide} · {p.status === "Solved" ? t.problemDetail.statuses.Solved : p.status === "Closed" ? t.problemDetail.statuses.Closed : t.card.open}
        {typeof p.solutionCount === "number" && (
          <> · 💡 {num(p.solutionCount)} {p.solutionCount === 1 ? t.card.solution : t.card.solutions}</>
        )}
      </p>
      <Link href={`/problems/${p._id}`} className="text-teal-700 font-semibold text-sm mt-3">
        {t.card.view}
      </Link>
    </article>
  );
}
