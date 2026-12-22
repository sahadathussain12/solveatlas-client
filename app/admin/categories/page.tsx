"use client";
import { useState } from "react";
import AdminShell from "@/components/AdminShell";
import { AdminState, adminAction, useAdminData } from "@/components/AdminData";
import {
  createAdminCategory, deleteAdminCategory, getAdminCategories, updateAdminCategory,
} from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { Category } from "@/lib/types";

// Admin categories: real CRUD (add / edit / delete).
export default function Page() {
  const { lang, t } = useLanguage();
  const { data, error, loading, reload } = useAdminData(getAdminCategories);
  const categories = data?.categories || [];
  const [form, setForm] = useState({ name: "", icon: "🧩", desc: "" });
  const [editing, setEditing] = useState<Category | null>(null);
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [k]: e.target.value });

  function startEdit(c: Category) {
    setEditing(c);
    setForm({ name: c.name, icon: c.icon || "🧩", desc: c.desc || "" });
  }
  function reset() {
    setEditing(null);
    setForm({ name: "", icon: "🧩", desc: "" });
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const payload = { name: form.name.trim(), icon: form.icon.trim() || "🧩", desc: form.desc.trim() };
    await adminAction(
      () => (editing?._id ? updateAdminCategory(editing._id, payload) : createAdminCategory(payload)),
      t.x.categorySaved, reload,
    );
    reset();
  }

  const labelCls = "block text-sm font-semibold";
  return (
    <AdminShell title={t.admin.categories}>
      <form className="card p-6 mb-6 grid sm:grid-cols-[1fr_120px_1fr_auto] gap-3 items-end" onSubmit={submit}>
        <div>
          <label className={labelCls} htmlFor="cat-name">{t.x.categoryName}</label>
          <input id="cat-name" className="input mt-1" required value={form.name} onChange={set("name")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="cat-icon">{t.x.categoryIcon}</label>
          <input id="cat-icon" className="input mt-1" value={form.icon} onChange={set("icon")} maxLength={4} />
        </div>
        <div>
          <label className={labelCls} htmlFor="cat-desc">{t.x.categoryDesc}</label>
          <input id="cat-desc" className="input mt-1" value={form.desc} onChange={set("desc")} />
        </div>
        <div className="flex gap-2">
          <button className="btn">{editing ? t.x.saveChanges : t.x.addCategory}</button>
          {editing && <button type="button" className="btn2" onClick={reset}>{t.x.cancelBtn}</button>}
        </div>
      </form>

      <AdminState loading={loading} error={error} empty={!categories.length} emptyText={t.x.noDataYet} onRetry={reload}>
        <div className="space-y-3">
          {categories.map((c) => (
            <div key={c._id || c.name} className="card p-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-bold">{c.icon} {c.name}</p>
                <p className="text-sm text-slate-500 mt-1">
                  {c.desc}
                  {typeof c.problemCount === "number" && <> · {num(c.problemCount)} {t.x.problemsCountLabel}</>}
                </p>
              </div>
              <div className="flex gap-2">
                <button type="button" className="btn2 !py-1.5" onClick={() => startEdit(c)}>{t.x.editBtn}</button>
                <button
                  type="button" className="btn2 !py-1.5 !text-red-600 !border-red-200" disabled={!c._id}
                  onClick={() => { if (c._id && confirm(t.x.deleteCategoryConfirm)) adminAction(() => deleteAdminCategory(c._id!), t.x.categoryDeleted, reload); }}
                >
                  {t.admin.deleteBtn}
                </button>
              </div>
            </div>
          ))}
        </div>
      </AdminState>
    </AdminShell>
  );
}
