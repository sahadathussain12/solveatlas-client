import type { Solution } from "@/lib/types";

export default function SolutionCard({ s }: { s: Solution }) {
  const status = (s.verificationStatus || "proposed").replaceAll("-", " ");
  return (
    <article className="card p-5">
      <div className="flex gap-2 flex-wrap">
        <span className="text-xs bg-teal-500/20 text-teal-700 px-3 py-1 rounded-full capitalize">{status}</span>
        {s.example && <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full">Example</span>}
      </div>
      <p className="mt-3 text-slate-800">{s.description}</p>
      {s.steps && (
        <pre className="whitespace-pre-wrap bg-slate-50 border border-slate-200 rounded-xl p-4 mt-3 text-sm text-slate-700 font-sans">{s.steps}</pre>
      )}
      <p className="text-slate-500 text-sm mt-3">
        {s.estimatedTime && <>⏱ {s.estimatedTime} </>}
        {s.estimatedCost && <>· 💰 {s.estimatedCost} </>}
        {typeof s.helpfulVotes === "number" && <>· 👍 {s.helpfulVotes} helpful</>}
      </p>
      <p className="text-slate-400 text-xs mt-2">Status is set by the problem owner after trying it. AI suggestions are never marked verified.</p>
    </article>
  );
}
