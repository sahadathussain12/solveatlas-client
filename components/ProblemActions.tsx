"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { vote, saveSolution, reportContent, createComment, getComments, type CommentItem } from "@/lib/api";
import toast from "react-hot-toast";
import { Spinner } from "@/components/Loading";
import { useLanguage } from "@/lib/i18n";

// Helpful vote, save, report and comments for a problem page.
// Example problems are only demos, so commenting is clearly disabled there.
export default function ProblemActions({ problemId, example = false }: { problemId: string; example?: boolean }) {
  const { lang, t } = useLanguage();
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));
  const [msg, setMsg] = useState("");
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState("");
  const [comments, setComments] = useState<CommentItem[]>([]);

  useEffect(() => { if (!example) getComments(problemId).then(setComments); }, [problemId, example]);

  async function run(name: string, fn: () => Promise<unknown>, ok: string) {
    setBusy(name);
    try { await fn(); setMsg("✅ " + ok); toast.success(ok); }
    catch (err) { setMsg("⚠️ " + (err as Error).message); toast.error((err as Error).message); }
    finally { setBusy(""); }
  }
  const spin = (name: string) => busy === name && <Spinner className="h-4 w-4" />;

  if (example) return (
    <div className="card p-5 bg-amber-50">
      <p className="font-bold">{t.actions.exampleTitle}</p>
      <p className="text-slate-600 text-sm mt-1">{t.actions.exampleText}</p>
      <Link href="/problems/new" className="btn inline-block mt-3 !py-2">{t.actions.shareBtn}</Link>
    </div>
  );

  return (
    <div className="card p-5">
      <div className="flex flex-wrap gap-2">
        <button className="btn2 !py-2" disabled={!!busy} onClick={() => run("vote", () => vote({ targetId: problemId, targetType: "problem", voteType: "helpful" }), t.actions.helpfulOk)}>{spin("vote")}👍 {t.actions.helpful}</button>
        <button className="btn2 !py-2" disabled={!!busy} onClick={() => run("save", () => saveSolution({ solutionId: problemId }), t.actions.saveOk)}>{spin("save")}🔖 {t.actions.save}</button>
        <button className="btn2 !py-2" disabled={!!busy} onClick={() => run("report", () => reportContent({ targetId: problemId, targetType: "problem", reason: "needs-review" }), t.actions.reportOk)}>{spin("report")}🚩 {t.actions.report}</button>
      </div>
      <h2 className="font-extrabold text-xl mt-6">{t.actions.comments} ({num(comments.length)})</h2>
      <div className="space-y-3 mt-3">
        {comments.length ? comments.map((c) => (
          <div key={c._id} className="bg-slate-50 border border-slate-200 rounded-xl p-3">
            <p className="font-bold text-sm">{c.authorName || t.actions.user}</p>
            <p className="text-slate-700 text-sm mt-1">{c.text}</p>
          </div>
        )) : <p className="text-slate-500 text-sm">{t.actions.noComment}</p>}
      </div>
      <form className="flex flex-col sm:flex-row gap-2 mt-4"
        onSubmit={(e) => { e.preventDefault(); if (comment.trim()) run("comment", async () => {
          await createComment({ problemId, text: comment }); setComment("");
          setComments(await getComments(problemId));
        }, t.actions.commentOk); }}>
        <input className="input" placeholder={t.actions.commentPlaceholder} value={comment} onChange={(e) => setComment(e.target.value)} />
        <button className="btn !py-2" disabled={!!busy}>{spin("comment")}{busy === "comment" ? t.actions.posting : t.actions.commentBtn}</button>
      </form>
      {msg && <p className="text-sm text-slate-700 mt-3">{msg}</p>}
    </div>
  );
}
