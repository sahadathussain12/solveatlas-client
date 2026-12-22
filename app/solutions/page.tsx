"use client";
import { useCallback, useEffect, useState } from "react";
import SolutionCard from "@/components/SolutionCard";
import EmptyState, { ErrorState } from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import { CardSkeleton } from "@/components/Loading";
import { useLanguage } from "@/lib/i18n";
import { getSolutions } from "@/lib/api";
import type { Solution } from "@/lib/types";

// Solution library: real solutions, server sort (helpful/latest),
// featured filter, pagination. Search filters the fetched page.
export default function Solutions() {
  const { t } = useLanguage();
  const [solutions, setSolutions] = useState<Solution[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<"helpful" | "latest">("helpful");
  const [featured, setFeatured] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(() => {
    setLoading(true);
    setError("");
    getSolutions({ sort, featured, page, limit: 12 })
      .then((d) => { setSolutions(d.solutions); setTotal(d.total); setTotalPages(d.totalPages || 1); })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [sort, featured, page]);
  useEffect(load, [load]);

  const list = solutions.filter((s) =>
    (s.description + " " + (s.problemTitle || "")).toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">{t.solutionsPage.title}</h1>
      <p className="text-slate-600 mt-2">{t.solutionsPage.subtitle}</p>

      <div className="grid sm:grid-cols-[1fr_auto] gap-2 mt-6">
        <div>
          <label className="sr-only" htmlFor="solutions-search">{t.x.searchLabel}</label>
          <input
            id="solutions-search" className="input" placeholder={t.solutionsPage.searchPlaceholder}
            value={search} onChange={(e) => setSearch(e.target.value)}
          />
          <p className="text-xs text-slate-400 mt-1">{t.x.searchSolutionsNote}</p>
        </div>
        <div>
          <label className="sr-only" htmlFor="solutions-sort">{t.x.sortBy}</label>
          <select
            id="solutions-sort" className="input sm:w-48" value={sort}
            onChange={(e) => { setSort(e.target.value as "helpful" | "latest"); setPage(1); }}
          >
            <option value="helpful">{t.x.sortHelpful}</option>
            <option value="latest">{t.x.sortLatest}</option>
          </select>
          <label className="flex items-center gap-2 text-sm mt-2 cursor-pointer">
            <input
              type="checkbox" checked={featured}
              onChange={(e) => { setFeatured(e.target.checked); setPage(1); }}
              className="accent-teal-600 w-4 h-4"
            />
            {t.x.featuredOnly}
          </label>
        </div>
      </div>

      <div className="space-y-4 mt-6">
        {error ? (
          <ErrorState message={error} onRetry={load} />
        ) : loading ? (
          [0, 1, 2].map((i) => <CardSkeleton key={i} />)
        ) : list.length ? (
          <>
            {list.map((s) => <SolutionCard key={s._id} s={s} showProblemLink />)}
            <Pagination page={page} totalPages={totalPages} total={total} onPage={setPage} />
          </>
        ) : (
          <EmptyState
            title={solutions.length ? t.solutionsPage.noTitle : t.x.noSolutionsTitle}
            text={solutions.length ? t.solutionsPage.noText : t.x.noSolutionsText}
            actionHref="/explore" actionLabel={t.x.exploreCta}
          />
        )}
      </div>
    </section>
  );
}
