"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Solution } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";

// One real solution card. `children` = action buttons (vote/save/edit…)
// added by the page that knows the current user.
export default function SolutionCard({ s, children, showProblemLink = false }: {
  s: Solution; children?: ReactNode; showProblemLink?: boolean;
}) {
  const { lang, t } = useLanguage();
  const raw = s.outcome || s.verificationStatus || "proposed";
  const status = (t.solutionCard.statuses as Record<string, string>)[raw] || raw.replaceAll("_", " ").replaceAll("-", " ");
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));
  const outcomeColor = s.outcome === "worked"
    ? "bg-green-100 text-green-700"
    : s.outcome === "did_not_work"
      ? "bg-red-100 text-red-700"
      : s.outcome === "partially"
        ? "bg-amber-100 text-amber-700"
        : "bg-teal-500/20 text-teal-700";

  return (
    <article className="card p-5">
      <div className="flex gap-2 flex-wrap items-center">
        <span className={`text-xs px-3 py-1 rounded-full capitalize ${outcomeColor}`}>{status}</span>
        {s.authorName && <span className="text-xs text-slate-500">{t.x.by} {s.authorName}</span>}
      </div>
      {showProblemLink && s.problemTitle && (
        <p className="text-sm mt-3">
          <span className="text-slate-500">{t.x.forProblem} </span>
          <Link href={`/problems/${s.problemId}`} className="text-teal-700 font-semibold hover:underline">{s.problemTitle}</Link>
        </p>
      )}
      <p className="mt-3 text-slate-800 whitespace-pre-wrap">{s.description}</p>
      {s.steps && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-3">
          <p className="font-bold text-sm">{t.x.stepsLabel}</p>
          <ol className="list-decimal ms-5 mt-2 space-y-1 text-sm text-slate-700">
            {s.steps.split("\n").map((line) => line.replace(/^\s*\d+[.)]\s*/, "").trim()).filter(Boolean)
              .map((line, i) => <li key={i}>{line}</li>)}
          </ol>
        </div>
      )}
      {s.risks && (
        <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-xl p-3 mt-3">
          ⚠️ {s.risks}
        </p>
      )}
      {(s.imageUrls?.length ?? 0) > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {s.imageUrls!.map((url) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={url} src={url} alt="" loading="lazy" className="h-28 w-auto rounded-xl border border-slate-200 object-cover" />
          ))}
        </div>
      )}
      <p className="text-slate-500 text-sm mt-3">
        {s.estimatedTime && <>⏱ {s.estimatedTime} </>}
        {s.estimatedCost && <>· 💰 {s.estimatedCost} </>}
        {typeof s.helpfulVotes === "number" && <>· 👍 {num(s.helpfulVotes)} {t.solutionCard.helpful}</>}
      </p>
      {children}
      <p className="text-slate-400 text-xs mt-2">{t.solutionCard.note}</p>
    </article>
  );
}
