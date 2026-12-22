"use client";
import { useState } from "react";
import { createSolution } from "@/lib/api";
import toast from "react-hot-toast";
import { Spinner } from "@/components/Loading";
import { useLanguage } from "@/lib/i18n";

// Submit a solution. If the API/login is not ready yet, the text stays
// on screen with a clear message instead of pretending it was saved.
export default function SolutionForm({ problemId }: { problemId: string }) {
  const { t } = useLanguage();
  const [form, setForm] = useState({ description: "", steps: "", estimatedTime: "", estimatedCost: "" });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (form.description.trim().length < 10) { toast.error(t.solutionForm.tooShort); return setMsg(t.solutionForm.tooShort); }
    setLoading(true);
    try {
      await createSolution({ problemId, ...form });
      setMsg("✅ " + t.solutionForm.success);
      toast.success(t.solutionForm.success);
      setForm({ description: "", steps: "", estimatedTime: "", estimatedCost: "" });
    } catch (err) {
      const error = err as Error;
      setMsg("⚠️ " + error.message);
      toast.error(error.message);
    } finally { setLoading(false); }
  }

  return (
    <form onSubmit={submit} className="card p-5 space-y-3">
      <h2 className="font-bold text-xl">{t.solutionForm.title}</h2>
      <textarea className="input" rows={3} placeholder={t.solutionForm.descPlaceholder} value={form.description} onChange={set("description")} required />
      <textarea className="input" rows={3} placeholder={t.solutionForm.stepsPlaceholder} value={form.steps} onChange={set("steps")} />
      <div className="grid sm:grid-cols-2 gap-3">
        <input className="input" placeholder={t.solutionForm.timePlaceholder} value={form.estimatedTime} onChange={set("estimatedTime")} />
        <input className="input" placeholder={t.solutionForm.costPlaceholder} value={form.estimatedCost} onChange={set("estimatedCost")} />
      </div>
      <button className="btn w-full sm:w-auto" disabled={loading} aria-busy={loading}>{loading && <Spinner />}{loading ? t.solutionForm.posting : t.solutionForm.postBtn}</button>
      {msg && <p className="text-sm text-slate-700">{msg}</p>}
      <p className="text-xs text-slate-400">{t.solutionForm.note}</p>
    </form>
  );
}
