"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CategoryGrid from "@/components/CategoryGrid";
import EmptyState, { ErrorState } from "@/components/EmptyState";
import { ListSkeleton } from "@/components/Loading";
import ProblemCard from "@/components/ProblemCard";
import SolutionCard from "@/components/SolutionCard";
import { getProblems, getSolutions } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { Problem, Solution } from "@/lib/types";

// Home: hero search, real trending problems, real category counts,
// featured (helpful) solutions, How It Works. Empty = honest CTA,
// error = retry. No example/fake cards, no fake stats.
export default function Home() {
  const { t } = useLanguage();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [trending, setTrending] = useState<Problem[] | null>(null);
  const [trendingError, setTrendingError] = useState("");
  const [featured, setFeatured] = useState<Solution[] | null>(null);
  const [featuredError, setFeaturedError] = useState("");

  const loadTrending = useCallback(() => {
    setTrendingError("");
    getProblems({ sort: "trending", limit: 6 })
      .then((d) => setTrending(d.problems))
      .catch((e: Error) => setTrendingError(e.message));
  }, []);
  const loadFeatured = useCallback(() => {
    setFeaturedError("");
    getSolutions({ featured: true, sort: "helpful", limit: 3 })
      .then((d) => setFeatured(d.solutions))
      .catch((e: Error) => setFeaturedError(e.message));
  }, []);
  useEffect(() => { loadTrending(); loadFeatured(); }, [loadTrending, loadFeatured]);

  function onSearch(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/explore?q=${encodeURIComponent(q)}` : "/explore");
  }

  return (
    <>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 py-10 sm:py-16 md:py-24 text-center">
        <p className="text-teal-600 font-semibold text-sm sm:text-base leading-relaxed">{t.hero.tagline}</p>
        <h1 className="text-[2rem] sm:text-4xl md:text-6xl font-extrabold mt-4 leading-snug md:leading-tight">
          {t.hero.title1}
          <br />
          <span className="text-teal-600">{t.hero.title2}</span>
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto mt-5">{t.hero.subtitle}</p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
          <Link className="btn" href="/explore">{t.hero.exploreBtn}</Link>
          <Link className="btn2" href="/problems/new">{t.hero.shareBtn}</Link>
        </div>
        <form onSubmit={onSearch} className="max-w-xl mx-auto mt-8 sm:mt-10 flex flex-col sm:flex-row gap-2" role="search">
          <label className="sr-only" htmlFor="hero-search">{t.x.searchLabel}</label>
          <input
            id="hero-search"
            className="input min-w-0"
            placeholder={t.hero.searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="btn whitespace-nowrap text-center">{t.hero.searchBtn}</button>
        </form>
      </section>

      {/* Popular categories with real counts */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold">{t.sections.popularCategories}</h2>
        <CategoryGrid />
      </section>

      {/* Trending problems (real) */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold">{t.sections.trending}</h2>
        <p className="text-slate-500 text-sm mt-1">{t.sections.trendingNote}</p>
        <div className="mt-6">
          {trendingError ? (
            <ErrorState message={trendingError} onRetry={loadTrending} />
          ) : trending === null ? (
            <ListSkeleton />
          ) : trending.length ? (
            <div className="grid md:grid-cols-3 gap-4">
              {trending.map((p) => <ProblemCard key={p._id} p={p} />)}
            </div>
          ) : (
            <EmptyState
              title={t.x.noProblemsTitle} text={t.x.noProblemsText}
              actionHref="/problems/new" actionLabel={t.x.shareCta}
            />
          )}
        </div>
      </section>

      {/* Featured solutions (real, most helpful) */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold">{t.x.featuredSolutions}</h2>
        <p className="text-slate-500 text-sm mt-1">{t.x.featuredNote}</p>
        <div className="mt-6">
          {featuredError ? (
            <ErrorState message={featuredError} onRetry={loadFeatured} />
          ) : featured === null ? (
            <ListSkeleton count={3} />
          ) : featured.length ? (
            <div className="grid md:grid-cols-3 gap-4">
              {featured.map((s) => <SolutionCard key={s._id} s={s} showProblemLink />)}
            </div>
          ) : (
            <EmptyState
              title={t.x.noSolutionsTitle} text={t.x.noSolutionsText}
              actionHref="/explore" actionLabel={t.x.exploreCta}
            />
          )}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-center">{t.sections.howItWorks}</h2>
        <div className="grid md:grid-cols-3 gap-4 mt-8">
          {t.sections.steps.map((s, i) => (
            <div key={s} className="card p-6 text-center">
              <div className="w-10 h-10 mx-auto rounded-full bg-teal-500 text-white font-extrabold flex items-center justify-center">
                {i + 1}
              </div>
              <h3 className="font-bold mt-3">{s}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="card p-10">
          <h2 className="text-3xl font-bold">{t.sections.ctaTitle}</h2>
          <Link href="/problems/new" className="btn mt-6">{t.sections.ctaBtn}</Link>
        </div>
      </section>
    </>
  );
}
