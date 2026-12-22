"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Spinner } from "@/components/Loading";
import ImageInput from "@/components/ImageInput";
import { getCategories } from "@/lib/api";
import { categories as fallbackCategories, countries } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import type { Problem, ProblemInput } from "@/lib/types";

// Shared problem form for "Share a Problem" (create) and edit page.
// Labels are real <label>s for accessibility; validation runs before send.
export default function ProblemForm({ initial, submitLabel, onSubmit, disabled = false }: {
  initial?: Problem;
  submitLabel: string;
  onSubmit: (data: ProblemInput) => Promise<void>;
  disabled?: boolean;
}) {
  const { t } = useLanguage();
  const page = t.shareProblemPage;
  const [form, setForm] = useState({
    title: initial?.title || "",
    description: initial?.description || "",
    category: initial?.category || "Technology",
    country: initial?.country || "",
    attemptedSolutions: initial?.attemptedSolutions || "",
    tags: (initial?.tags || []).join(", "),
  });
  const [imageUrls, setImageUrls] = useState<string[]>(initial?.imageUrls || []);
  const [categoryNames, setCategoryNames] = useState<string[]>(fallbackCategories.map((c) => c.name));
  const [loading, setLoading] = useState(false);

  // Real categories from the API (admin-managed), defaults as fallback.
  useEffect(() => {
    getCategories()
      .then((list) => {
        if (list.length) {
          const names = list.map((c) => c.name);
          setCategoryNames(initial?.category && !names.includes(initial.category) ? [initial.category, ...names] : names);
        }
      })
      .catch(() => { /* keep default list so the form still works */ });
  }, [initial?.category]);

  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (form.title.trim().length < 10) { toast.error(t.x.titleTooShort); return; }
    if (form.description.trim().length < 20) { toast.error(t.x.descTooShort); return; }
    setLoading(true);
    try {
      await onSubmit({
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        country: form.country,
        attemptedSolutions: form.attemptedSolutions.trim(),
        tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean).slice(0, 10),
        imageUrls,
      });
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  const labelCls = "block text-sm font-semibold";
  return (
    <form className="card p-6 md:p-8 space-y-4 mt-8" onSubmit={submit}>
      <fieldset disabled={disabled} className="space-y-4 disabled:opacity-60">
        <div>
          <label className={labelCls} htmlFor="p-title">{t.x.titleLabel}</label>
          <input id="p-title" className="input mt-1" placeholder={page.titlePlaceholder} required minLength={10} maxLength={200} value={form.title} onChange={set("title")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="p-desc">{t.x.descriptionLabel}</label>
          <textarea id="p-desc" className="input mt-1" rows={5} placeholder={page.descriptionPlaceholder} required minLength={20} maxLength={5000} value={form.description} onChange={set("description")} />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls} htmlFor="p-category">{t.x.category}</label>
            <select id="p-category" className="input mt-1" value={form.category} onChange={set("category")}>
              {categoryNames.map((name) => {
                const i = fallbackCategories.findIndex((c) => c.name === name);
                return <option key={name} value={name}>{i >= 0 ? t.categoriesList[i].name : name}</option>;
              })}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="p-country">{t.x.country}</label>
            <select id="p-country" className="input mt-1" value={form.country} onChange={set("country")}>
              <option value="">{t.x.chooseCountry}</option>
              {form.country && !countries.includes(form.country) && <option value={form.country}>{form.country}</option>}
              {countries.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className={labelCls} htmlFor="p-tried">{t.x.triedLabel}</label>
          <textarea id="p-tried" className="input mt-1" rows={3} placeholder={page.triedPlaceholder} maxLength={2000} value={form.attemptedSolutions} onChange={set("attemptedSolutions")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="p-tags">{t.x.tagsLabel}</label>
          <input id="p-tags" className="input mt-1" placeholder={page.tagsPlaceholder} value={form.tags} onChange={set("tags")} />
        </div>
        <ImageInput value={imageUrls} onChange={setImageUrls} />
        <button className="btn w-full" disabled={loading || disabled} aria-busy={loading}>
          {loading && <Spinner />}{loading ? page.posting : submitLabel}
        </button>
      </fieldset>
    </form>
  );
}
