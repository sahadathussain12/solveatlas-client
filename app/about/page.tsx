"use client";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

// About: what SolveAtlas is, how it works, honest empty-state promise.
export default function About() {
  const { t } = useLanguage();
  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-extrabold">{t.aboutPage.title} <span className="text-teal-600">SolveAtlas</span></h1>
      <p className="text-slate-700 mt-6 leading-8">{t.aboutPage.p1}</p>
      <p className="text-slate-600 mt-4 leading-8">{t.aboutPage.p2}</p>

      <h2 className="text-2xl font-extrabold mt-10">{t.sections.howItWorks}</h2>
      <ol className="mt-4 space-y-3">
        {t.sections.steps.map((s, i) => (
          <li key={s} className="card p-4 flex items-center gap-4">
            <span className="w-9 h-9 shrink-0 rounded-full bg-teal-500 text-white font-extrabold flex items-center justify-center">{i + 1}</span>
            <span className="font-semibold">{s}</span>
          </li>
        ))}
      </ol>

      <div className="flex flex-wrap gap-3 mt-10">
        <Link href="/problems/new" className="btn">{t.x.shareCta}</Link>
        <Link href="/explore" className="btn2">{t.x.exploreCta}</Link>
        <Link href="/contact" className="btn2">{t.contactPage.title}</Link>
      </div>
    </section>
  );
}
