"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProblemCard from "@/components/ProblemCard";
import EmptyState from "@/components/EmptyState";
import { ListSkeleton } from "@/components/Loading";
import { categories, localizedExampleProblems } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { getProblems } from "@/lib/api";
import type { Problem } from "@/lib/types";

// Explore feed: search + category filter + simple sorting.
// Real problems come from the API; until then example cards are labelled.
function ExploreInner() {
  const { t } = useLanguage();
  const [real, setReal] = useState<Problem[]>([]);
  const params = useSearchParams();
  const [search, setSearch] = useState(params.get("q") || "");
  const [category, setCategory] = useState(() => {
    const c = params.get("category") || "All";
    return categories.some((x) => x.name === c) ? c : "All";
  });
  const [sort, setSort] = useState("latest");
  const [loading, setLoading] = useState(true);

  useEffect(() => { getProblems().then(setReal).finally(() => setLoading(false)); }, []);
  useEffect(() => {
    setSearch(params.get("q") || "");
    const c = params.get("category") || "All";
    setCategory(categories.some((x) => x.name === c) ? c : "All");
  }, [params]);
  const source = real.length ? real : localizedExampleProblems(t);

  const list = useMemo(() => {
    let out = source.filter((p) =>
      (category === "All" || p.category === category) &&
      (p.title + " " + (p.description || "")).toLowerCase().includes(search.toLowerCase())
    );
    if (sort === "unanswered") out = out.filter((p) => !p.solutionCount);
    if (sort === "helpful") out = [...out].sort((a, b) => (b.helpfulVotes || 0) - (a.helpfulVotes || 0));
    if (sort === "trending") out = [...out].sort((a, b) => (b.solutionCount || 0) - (a.solutionCount || 0));
    return out;
  }, [source, search, category, sort]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">{t.explorePage.title}</h1>
      <p className="text-slate-600 mt-2">{t.explorePage.subtitle}</p>

      <div className="grid sm:grid-cols-[1fr_auto_auto] gap-2 mt-6">
        <input className="input" placeholder={t.explorePage.searchPlaceholder} value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="input sm:w-48" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="All">{t.explorePage.all}</option>
          {categories.map((c, i) => <option key={c.name} value={c.name}>{t.categoriesList[i].name}</option>)}
        </select>
        <select className="input sm:w-48" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="latest">{t.explorePage.latest}</option>
          <option value="trending">{t.explorePage.trending}</option>
          <option value="unanswered">{t.explorePage.unanswered}</option>
          <option value="helpful">{t.explorePage.mostHelpful}</option>
        </select>
      </div>

      {!loading && !real.length && <p className="text-slate-500 text-sm mt-4">{t.explorePage.exampleNote}</p>}

      {loading ? (
        <div className="mt-6"><ListSkeleton /></div>
      ) : list.length ? (
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {list.map((p, i) => <ProblemCard key={p._id || i} p={p} />)}
        </div>
      ) : (
        <div className="mt-6"><EmptyState title={t.explorePage.noTitle} text={t.explorePage.noText} /></div>
      )}
    </section>
  );
}

export default function Explore() {
  return (
    <Suspense fallback={<section className="max-w-7xl mx-auto px-4 py-12"><ListSkeleton /></section>}>
      <ExploreInner />
    </Suspense>
  );
}
