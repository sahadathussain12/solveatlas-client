"use client";
import type { Solution } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";
export default function SolutionCard({ s }: { s: Solution }) {
  const { lang, t } = useLanguage();
  const raw = s.verificationStatus || "proposed";
  const status = (t.solutionCard.statuses as Record<string, string>)[raw] || raw.replaceAll("-", " ");
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));
  return (
    <article className="card p-5">
      <div className="flex gap-2 flex-wrap">
        <span className="text-xs bg-teal-500/20 text-teal-700 px-3 py-1 rounded-full capitalize">{status}</span>
        {s.example && <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full">{t.card.example}</span>}
      </div>
      <p className="mt-3 text-slate-800">{s.description}</p>
      {s.steps && (
        <pre className="whitespace-pre-wrap bg-slate-50 border border-slate-200 rounded-xl p-4 mt-3 text-sm text-slate-700 font-sans">{s.steps}</pre>
      )}
      <p className="text-slate-500 text-sm mt-3">
        {s.estimatedTime && <>⏱ {s.estimatedTime} </>}
        {s.estimatedCost && <>· 💰 {s.estimatedCost} </>}
        {typeof s.helpfulVotes === "number" && <>· 👍 {num(s.helpfulVotes)} {t.solutionCard.helpful}</>}
      </p>
      <p className="text-slate-400 text-xs mt-2">{t.solutionCard.note}</p>
    </article>
  );
}
