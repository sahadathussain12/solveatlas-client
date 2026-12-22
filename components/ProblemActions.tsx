"use client";
import { useState } from "react";
import { vote, saveSolution, reportContent, createComment } from "@/lib/api";
import toast from "react-hot-toast";

// Helpful vote, save, report and comment box for a problem page.
export default function ProblemActions({ problemId }: { problemId: string }) {
  const [msg, setMsg] = useState("");
  const [comment, setComment] = useState("");

  async function run(fn: () => Promise<unknown>, ok: string) {
    try { await fn(); setMsg("✅ " + ok); toast.success(ok); }
    catch (err) { setMsg("⚠️ " + (err as Error).message); toast.error((err as Error).message); }
  }

  return (
    <div className="card p-5">
      <div className="flex flex-wrap gap-2">
        <button className="btn2 !py-2" onClick={() => run(() => vote({ targetId: problemId, targetType: "problem", voteType: "helpful" }), "Thanks for your vote!")}>👍 Helpful</button>
        <button className="btn2 !py-2" onClick={() => run(() => saveSolution({ solutionId: problemId }), "Saved to your dashboard.")}>🔖 Save</button>
        <button className="btn2 !py-2" onClick={() => run(() => reportContent({ targetId: problemId, targetType: "problem", reason: "needs-review" }), "Report sent to moderators.")}>🚩 Report</button>
      </div>
      <form
        className="flex flex-col sm:flex-row gap-2 mt-4"
        onSubmit={(e) => { e.preventDefault(); if (comment.trim()) run(async () => { await createComment({ problemId, text: comment }); setComment(""); }, "Comment posted."); }}
      >
        <input className="input" placeholder="Write a comment or ask a question..." value={comment} onChange={(e) => setComment(e.target.value)} />
        <button className="btn !py-2">Comment</button>
      </form>
      {msg && <p className="text-sm text-slate-700 mt-3">{msg}</p>}
    </div>
  );
}
