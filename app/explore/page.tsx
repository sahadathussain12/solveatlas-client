"use client";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import ProblemCard from "@/components/ProblemCard";
import EmptyState, { ErrorState } from "@/components/EmptyState";
import Pagination from "@/components/Pagination";
import { ListSkeleton } from "@/components/Loading";
import { categories, countries } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { getProblems, type ProblemListParams } from "@/lib/api";
import type { Problem } from "@/lib/types";

type Sort = NonNullable<ProblemListParams["sort"]>;
const SORTS: Sort[] = ["latest", "trending", "unanswered", "helpful"];

// Explore: server-side search / category / country / sort / pagination.
// Filters live in the URL (q, category, country, sort, page) so links
// can be shared. Loading, empty and error are three different states.
function ExploreInner() {
  const { t } = useLanguage();
  const router = useRouter();
  const params = useSearchParams();
  const [search, setSearch] = useState(params.get("q") || "");
  const [category, setCategory] = useState(params.get("category") || "All");
  const [country, setCountry] = useState(params.get("country") || "All");
  const [sort, setSort] = useState<Sort>(
    SORTS.includes(params.get("sort") as Sort) ? (params.get("sort") as Sort) : "latest",
  );
  const [page, setPage] = useState(Math.max(1, Number(params.get("page")) || 1));
  const [problems, setProblems] = useState<Problem[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const firstSync = useRef(true);

  // Keep the URL in sync with the filters.
  useEffect(() => {
    if (firstSync.current) { firstSync.current = false; return; }
    const p = new URLSearchParams();
    if (search.trim()) p.set("q", search.trim());
    if (category !== "All") p.set("category", category);
    if (country !== "All") p.set("country", country);
    if (sort !== "latest") p.set("sort", sort);
    if (page > 1) p.set("page", String(page));
    router.replace(p.toString() ? `/explore?${p}` : "/explore", { scroll: false });
  }, [search, category, country, sort, page, router]);

  const load = useCallback(() => {
    setLoading(true);
    setError("");
    getProblems({
      search: search.trim() || undefined,
      category: category === "All" ? undefined : category,
      country: country === "All" ? undefined : country,
      sort, page, limit: 12,
    })
      .then((d) => { setProblems(d.problems); setTotal(d.total); setTotalPages(d.totalPages || 1); })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, [search, category, country, sort, page]);

  // Debounce typing so we do not call the API on every keystroke.
  useEffect(() => {
    const id = setTimeout(load, 350);
    return () => clearTimeout(id);
  }, [load]);

  const resetPage = <T,>(setter: (v: T) => void) => (v: T) => { setter(v); setPage(1); };

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">{t.explorePage.title}</h1>
      <p className="text-slate-600 mt-2">{t.explorePage.subtitle}</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-[1fr_auto_auto_auto] gap-2 mt-6">
        <div>
          <label className="sr-only" htmlFor="explore-search">{t.x.searchLabel}</label>
          <input
            id="explore-search" className="input" placeholder={t.explorePage.searchPlaceholder}
            value={search} onChange={(e) => resetPage(setSearch)(e.target.value)}
          />
        </div>
        <div>
          <label className="sr-only" htmlFor="explore-category">{t.x.category}</label>
          <select id="explore-category" className="input lg:w-48" value={category} onChange={(e) => resetPage(setCategory)(e.target.value)}>
            <option value="All">{t.explorePage.all}</option>
            {categories.map((c, i) => <option key={c.name} value={c.name}>{t.categoriesList[i].name}</option>)}
            {category !== "All" && !categories.some((c) => c.name === category) && (
              <option value={category}>{category}</option>
            )}
          </select>
        </div>
        <div>
          <label className="sr-only" htmlFor="explore-country">{t.x.country}</label>
          <select id="explore-country" className="input lg:w-48" value={country} onChange={(e) => resetPage(setCountry)(e.target.value)}>
            <option value="All">{t.x.allCountries}</option>
            {countries.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="sr-only" htmlFor="explore-sort">{t.x.sortBy}</label>
          <select id="explore-sort" className="input lg:w-48" value={sort} onChange={(e) => resetPage(setSort)(e.target.value as Sort)}>
            <option value="latest">{t.explorePage.latest}</option>
            <option value="trending">{t.explorePage.trending}</option>
            <option value="unanswered">{t.explorePage.unanswered}</option>
            <option value="helpful">{t.explorePage.mostHelpful}</option>
          </select>
        </div>
      </div>

      <div className="mt-6">
        {error ? (
          <ErrorState message={error} onRetry={load} />
        ) : loading ? (
          <ListSkeleton />
        ) : problems.length ? (
          <>
            <div className="grid md:grid-cols-3 gap-4">
              {problems.map((p) => <ProblemCard key={p._id} p={p} />)}
            </div>
            <Pagination page={page} totalPages={totalPages} total={total} onPage={setPage} />
          </>
        ) : (
          <EmptyState
            title={t.explorePage.noTitle} text={t.explorePage.noText}
            actionHref="/problems/new" actionLabel={t.x.shareCta}
          />
        )}
      </div>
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
