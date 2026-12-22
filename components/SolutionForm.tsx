"use client";
import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { createSolution, updateSolution } from "@/lib/api";
import { Spinner } from "@/components/Loading";
import ImageInput from "@/components/ImageInput";
import { useLanguage } from "@/lib/i18n";
import { useSession } from "@/lib/auth-client";
import type { Solution } from "@/lib/types";

// Submit or edit a solution. Validation + images included.
// onDone lets the parent page reload the real list after saving.
export default function SolutionForm({ problemId, editing, onDone, onCancel }: {
  problemId?: string;
  editing?: Solution;
  onDone?: () => void;
  onCancel?: () => void;
}) {
  const { t } = useLanguage();
  const { data: session, isPending } = useSession();
  const [form, setForm] = useState({
    description: editing?.description || "",
    steps: editing?.steps || "",
    estimatedTime: editing?.estimatedTime || "",
    estimatedCost: editing?.estimatedCost || "",
    risks: editing?.risks || "",
  });
  const [imageUrls, setImageUrls] = useState<string[]>(editing?.imageUrls || []);
  const [loading, setLoading] = useState(false);
  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [k]: e.target.value });

  if (!editing && !isPending && !session?.user) {
    return (
      <div className="card p-6 border-teal-200 bg-teal-50">
        <p className="font-bold">{t.x.loginToContinue}</p>
        <div className="flex flex-wrap gap-3 mt-3">
          <Link href="/login" className="btn !py-2">{t.x.goLogin}</Link>
          <Link href="/register" className="btn2 !py-2">{t.x.createAccount}</Link>
        </div>
      </div>
    );
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (form.description.trim().length < 10) { toast.error(t.solutionForm.tooShort); return; }
    setLoading(true);
    try {
      const data = { ...form, description: form.description.trim(), imageUrls };
      if (editing) await updateSolution(editing._id, data);
      else await createSolution({ problemId, ...data });
      toast.success(editing ? t.x.updated : t.solutionForm.success);
      if (!editing) {
        setForm({ description: "", steps: "", estimatedTime: "", estimatedCost: "", risks: "" });
        setImageUrls([]);
      }
      onDone?.();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  const labelCls = "block text-sm font-semibold";
  return (
    <form onSubmit={submit} className="card p-5 space-y-3">
      <h2 className="font-bold text-xl">{editing ? t.x.editSolution : t.solutionForm.title}</h2>
      <div>
        <label className={labelCls} htmlFor="s-desc">{t.x.solutionDescLabel}</label>
        <textarea id="s-desc" className="input mt-1" rows={3} placeholder={t.solutionForm.descPlaceholder} value={form.description} onChange={set("description")} required minLength={10} maxLength={5000} />
      </div>
      <div>
        <label className={labelCls} htmlFor="s-steps">{t.x.stepsLabel}</label>
        <textarea id="s-steps" className="input mt-1" rows={3} placeholder={t.solutionForm.stepsPlaceholder} value={form.steps} onChange={set("steps")} maxLength={5000} />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label className={labelCls} htmlFor="s-time">{t.x.timeLabel}</label>
          <input id="s-time" className="input mt-1" placeholder={t.solutionForm.timePlaceholder} value={form.estimatedTime} onChange={set("estimatedTime")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="s-cost">{t.x.costLabel}</label>
          <input id="s-cost" className="input mt-1" placeholder={t.solutionForm.costPlaceholder} value={form.estimatedCost} onChange={set("estimatedCost")} />
        </div>
      </div>
      <div>
        <label className={labelCls} htmlFor="s-risks">{t.x.risksLabel}</label>
        <input id="s-risks" className="input mt-1" placeholder={t.x.risksPlaceholder} value={form.risks} onChange={set("risks")} maxLength={1000} />
      </div>
      <ImageInput value={imageUrls} onChange={setImageUrls} />
      <div className="flex flex-wrap gap-2">
        <button className="btn" disabled={loading} aria-busy={loading}>
          {loading && <Spinner />}{loading ? t.solutionForm.posting : editing ? t.x.saveChanges : t.solutionForm.postBtn}
        </button>
        {onCancel && (
          <button type="button" className="btn2" onClick={onCancel}>{t.x.cancelBtn}</button>
        )}
      </div>
      <p className="text-xs text-slate-400">{t.solutionForm.note}</p>
    </form>
  );
}
