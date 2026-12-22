"use client";
import { useEffect, useState } from "react";
import SolutionCard from "@/components/SolutionCard";
import EmptyState from "@/components/EmptyState";
import { CardSkeleton } from "@/components/Loading";
import { localizedExampleSolutions } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { getSolutions } from "@/lib/api";
import type { Solution } from "@/lib/types";

// Solution library: search saved solutions that helped people.
export default function Solutions() {
  const { t } = useLanguage();
  const [real, setReal] = useState<Solution[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => { getSolutions().then(setReal).finally(() => setLoading(false)); }, []);
  const source = real.length ? real : localizedExampleSolutions(t);
  const list = source.filter((s) => s.description.toLowerCase().includes(search.toLowerCase()));

  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">{t.solutionsPage.title}</h1>
      <p className="text-slate-600 mt-2">{t.solutionsPage.subtitle}</p>
      <input className="input mt-6" placeholder={t.solutionsPage.searchPlaceholder} value={search} onChange={(e) => setSearch(e.target.value)} />
      {!loading && !real.length && <p className="text-slate-500 text-sm mt-4">{t.solutionsPage.exampleNote}</p>}
      <div className="space-y-4 mt-6">
        {loading
          ? [0, 1, 2].map((i) => <CardSkeleton key={i} />)
          : list.length
            ? list.map((s) => <SolutionCard key={s._id} s={s} />)
            : <EmptyState title={t.solutionsPage.noTitle} text={t.solutionsPage.noText} />}
      </div>
    </section>
  );
}
