"use client";
import { useLanguage } from "@/lib/i18n";
export default function About() {
  const { t } = useLanguage();
  return (
    <section className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-extrabold">{t.aboutPage.title} <span className="text-teal-600">SolveAtlas</span></h1>
      <p className="text-slate-700 mt-6 leading-8">{t.aboutPage.p1}</p>
      <p className="text-slate-600 mt-4 leading-8">{t.aboutPage.p2}</p>
    </section>
  );
}
