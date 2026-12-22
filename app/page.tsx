"use client";

import Link from "next/link";
import { categories, exampleProblems } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import ProblemCard from "@/components/ProblemCard";

export default function Home() {
  const { t } = useLanguage();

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
        <div className="max-w-xl mx-auto mt-8 sm:mt-10 flex flex-col sm:flex-row gap-2">
          <input className="input min-w-0" placeholder={t.hero.searchPlaceholder} />
          <Link href="/explore" className="btn whitespace-nowrap text-center">{t.hero.searchBtn}</Link>
        </div>
      </section>

      {/* Popular categories (translated names, icons from data.ts) */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold">{t.sections.popularCategories}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          {categories.map((c, i) => (
            <Link key={c.name} href="/categories" className="card p-5 hover:border-teal-400">
              <div className="text-3xl">{c.icon}</div>
              <h3 className="font-bold mt-2">{t.categoriesList[i].name}</h3>
              <p className="text-slate-600 text-sm">{t.categoriesList[i].desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending problems (example cards) */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold">{t.sections.trending}</h2>
        <p className="text-slate-500 text-sm mt-1">{t.sections.trendingNote}</p>
        <div className="grid md:grid-cols-3 gap-4 mt-6">
          {exampleProblems.map((p) => (
            <ProblemCard key={p.title} p={p} />
          ))}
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
