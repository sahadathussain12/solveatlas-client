"use client";
import { useLanguage } from "@/lib/i18n";
export default function Privacy() {
  const { t } = useLanguage();
  return (
    <section className="max-w-3xl mx-auto px-4 py-12 space-y-4 text-slate-700 leading-relaxed">
      <h1 className="text-4xl font-extrabold text-slate-900">{t.privacyPage.title}</h1>
      {t.privacyPage.paras.map((p) => <p key={p}>{p}</p>)}
    </section>
  );
}
