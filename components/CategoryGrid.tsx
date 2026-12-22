"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { categories as fallbackCategories } from "@/lib/data";
import { getCategories } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { Category } from "@/lib/types";
import { ErrorState } from "@/components/EmptyState";

// One shared category grid for Home + Categories.
// Counts are REAL problem counts from GET /api/categories.
// If the API list is empty, the default category names show with 0 —
// never example counts. If the request fails, an error + retry shows.
export default function CategoryGrid() {
  const { lang, t } = useLanguage();
  const [cats, setCats] = useState<Category[] | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    setError("");
    getCategories()
      .then((list) => setCats(list.length ? list : fallbackCategories.map((c) => ({ ...c, problemCount: 0 }))))
      .catch((e: Error) => setError(e.message));
  }, []);
  useEffect(load, [load]);

  if (error) return <div className="mt-6"><ErrorState message={error} onRetry={load} /></div>;

  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
      {(cats || fallbackCategories).map((c) => {
        const i = fallbackCategories.findIndex((x) => x.name === c.name);
        const name = i >= 0 ? t.categoriesList[i].name : c.name;
        const desc = i >= 0 && lang === "bn" ? t.categoriesList[i].desc : c.desc;
        return (
          <Link
            key={c._id || c.name}
            href={`/explore?category=${encodeURIComponent(c.name)}`}
            className="card p-5 hover:border-teal-400"
          >
            <div className="text-3xl" aria-hidden>{c.icon || "🧩"}</div>
            <h3 className="font-bold mt-2">{name}</h3>
            <p className="text-slate-600 text-sm">{desc}</p>
            <p className="text-teal-700 text-sm font-semibold mt-2">
              {cats === null
                ? t.categoriesPage.loadingCounts
                : `${num(c.problemCount || 0)} ${(c.problemCount || 0) === 1 ? t.categoriesPage.realProblem : t.categoriesPage.realProblems}`}
            </p>
          </Link>
        );
      })}
    </div>
  );
}
