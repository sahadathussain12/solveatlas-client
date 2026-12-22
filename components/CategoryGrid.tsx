"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories, exampleProblems } from "@/lib/data";
import { getProblems } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { Problem } from "@/lib/types";

// One shared category grid for Home + Categories, so names, links and
// counts can never disagree between the two pages.
// Counts are honest: real problems when the database has any, otherwise
// the labelled example problems (never presented as real).
export default function CategoryGrid() {
  const { lang, t } = useLanguage();
  const [real, setReal] = useState<Problem[] | null>(null);

  useEffect(() => {
    let alive = true;
    getProblems().then((list) => {
      if (alive) setReal(list);
    });
    return () => {
      alive = false;
    };
  }, []);

  const hasReal = !!real?.length;
  const source = hasReal ? real : exampleProblems;
  const countFor = (name: string) => source.filter((p) => p.category === name).length;

  function countLabel(count: number) {
    const shown = lang === "bn" ? count.toLocaleString("bn-BD") : String(count);
    if (hasReal) {
      return `${shown} ${count === 1 ? t.categoriesPage.realProblem : t.categoriesPage.realProblems}`;
    }
    return `${shown} ${count === 1 ? t.categoriesPage.exampleProblem : t.categoriesPage.exampleProblems}`;
  }

  return (
    <>
      {real !== null && !hasReal && (
        <p className="text-slate-500 text-sm mt-2">{t.categoriesPage.exampleNote}</p>
      )}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {categories.map((c, i) => (
          <Link
            key={c.name}
            href={`/explore?category=${encodeURIComponent(c.name)}`}
            className="card p-5 hover:border-teal-400"
          >
            <div className="text-3xl">{c.icon}</div>
            <h3 className="font-bold mt-2">{t.categoriesList[i].name}</h3>
            <p className="text-slate-600 text-sm">{t.categoriesList[i].desc}</p>
            <p className="text-teal-700 text-sm font-semibold mt-2">
              {real === null ? t.categoriesPage.loadingCounts : countLabel(countFor(c.name))}
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}
