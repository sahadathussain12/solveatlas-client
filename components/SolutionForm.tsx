"use client";
import { useState } from "react";
import { createSolution } from "@/lib/api";
import toast from "react-hot-toast";
import { Spinner } from "@/components/Loading";

// Submit a solution. If the API/login is not ready yet, the text stays
// on screen with a clear message instead of pretending it was saved.
export default function SolutionForm({ problemId }: { problemId: string }) {
  const [form, setForm] = useState({ description: "", steps: "", estimatedTime: "", estimatedCost: "" });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (form.description.trim().length < 10) { toast.error("Please write at least 10 characters."); return setMsg("Please write at least 10 characters."); }
    setLoading(true);
    try {
      await createSolution({ problemId, ...form });
      setMsg("✅ Solution posted. Thank you for helping!");
      toast.success("Solution posted. Thank you for helping!");
      setForm({ description: "", steps: "", estimatedTime: "", estimatedCost: "" });
    } catch (err) {
      const error = err as Error;
      setMsg("⚠️ " + error.message);
      toast.error(error.message);
    } finally { setLoading(false); }
  }

  return (
    <form onSubmit={submit} className="card p-5 space-y-3">
      <h2 className="font-bold text-xl">💡 Give a Solution</h2>
      <textarea className="input" rows={3} placeholder="Your solution in simple words..." value={form.description} onChange={set("description")} required />
      <textarea className="input" rows={3} placeholder={"Steps, one per line\n1. ...\n2. ..."} value={form.steps} onChange={set("steps")} />
      <div className="grid sm:grid-cols-2 gap-3">
        <input className="input" placeholder="Time needed, e.g. 15 minutes" value={form.estimatedTime} onChange={set("estimatedTime")} />
        <input className="input" placeholder="Cost, e.g. Free" value={form.estimatedCost} onChange={set("estimatedCost")} />
      </div>
      <button className="btn w-full sm:w-auto" disabled={loading} aria-busy={loading}>{loading && <Spinner />}{loading ? "Posting…" : "Post Solution"}</button>
      {msg && <p className="text-sm text-slate-700">{msg}</p>}
      <p className="text-xs text-slate-400">Login is required to post. The problem owner confirms if it worked.</p>
    </form>
  );
}
