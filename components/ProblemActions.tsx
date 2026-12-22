"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { vote, saveSolution, reportContent, createComment, getComments, type CommentItem } from "@/lib/api";
import toast from "react-hot-toast";
import { Spinner } from "@/components/Loading";

// Helpful vote, save, report and comments for a problem page.
// Example problems are only demos, so commenting is clearly disabled there.
export default function ProblemActions({ problemId, example = false }: { problemId: string; example?: boolean }) {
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
      <p className="font-bold">This is an example problem</p>
      <p className="text-slate-600 text-sm mt-1">Comment, vote and solution work on real problems. Share your own problem to try it.</p>
      <Link href="/problems/new" className="btn inline-block mt-3 !py-2">Share a Problem</Link>
    </div>
  );

  return (
    <div className="card p-5">
      <div className="flex flex-wrap gap-2">
        <button className="btn2 !py-2" disabled={!!busy} onClick={() => run("vote", () => vote({ targetId: problemId, targetType: "problem", voteType: "helpful" }), "Thanks for your vote!")}>{spin("vote")}👍 Helpful</button>
        <button className="btn2 !py-2" disabled={!!busy} onClick={() => run("save", () => saveSolution({ solutionId: problemId }), "Saved to your dashboard.")}>{spin("save")}🔖 Save</button>
        <button className="btn2 !py-2" disabled={!!busy} onClick={() => run("report", () => reportContent({ targetId: problemId, targetType: "problem", reason: "needs-review" }), "Report sent to moderators.")}>{spin("report")}🚩 Report</button>
      </div>
      <h2 className="font-extrabold text-xl mt-6">Comments ({comments.length})</h2>
      <div className="space-y-3 mt-3">
        {comments.length ? comments.map((c) => (
          <div key={c._id} className="bg-slate-50 border border-slate-200 rounded-xl p-3">
            <p className="font-bold text-sm">{c.authorName || "SolveAtlas user"}</p>
            <p className="text-slate-700 text-sm mt-1">{c.text}</p>
          </div>
        )) : <p className="text-slate-500 text-sm">No comment yet. Ask a question or help.</p>}
      </div>
      <form className="flex flex-col sm:flex-row gap-2 mt-4"
        onSubmit={(e) => { e.preventDefault(); if (comment.trim()) run("comment", async () => {
          await createComment({ problemId, text: comment }); setComment("");
          setComments(await getComments(problemId));
        }, "Comment posted."); }}>
        <input className="input" placeholder="Write a comment or ask a question..." value={comment} onChange={(e) => setComment(e.target.value)} />
        <button className="btn !py-2" disabled={!!busy}>{spin("comment")}{busy === "comment" ? "Posting…" : "Comment"}</button>
      </form>
      {msg && <p className="text-sm text-slate-700 mt-3">{msg}</p>}
    </div>
  );
}
