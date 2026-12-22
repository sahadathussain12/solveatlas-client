"use client";

import CategoryGrid from "@/components/CategoryGrid";
import { useLanguage } from "@/lib/i18n";

export default function Categories() {
  const { t } = useLanguage();
  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">{t.categoriesPage.title}</h1>
      <p className="text-slate-600 mt-2">{t.categoriesPage.subtitle}</p>
      <CategoryGrid />
    </section>
  );
}
