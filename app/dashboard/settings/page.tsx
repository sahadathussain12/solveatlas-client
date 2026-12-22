"use client";
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import DashboardShell from "@/components/DashboardShell";
import { ErrorState } from "@/components/EmptyState";
import { Spinner } from "@/components/Loading";
import { getMe, updateMe } from "@/lib/api";
import { countries } from "@/lib/data";
import { useLanguage, type Lang } from "@/lib/i18n";

// Settings: real profile save (PATCH /api/users/me) + language choice.
export default function Settings() {
  const { lang, setLang, t } = useLanguage();
  const [form, setForm] = useState({ name: "", username: "", country: "", website: "", bio: "" });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm({ ...form, [k]: e.target.value });

  const load = useCallback(() => {
    setError("");
    setLoading(true);
    getMe()
      .then((d) => setForm({
        name: d.user.name || "",
        username: d.user.username || "",
        country: d.user.country || "",
        website: d.user.website || "",
        bio: d.user.bio || "",
      }))
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);
  useEffect(load, [load]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await updateMe({
        name: form.name.trim(),
        username: form.username.trim() || undefined,
        country: form.country,
        website: form.website.trim(),
        bio: form.bio.trim(),
      });
      toast.success(t.x.settingsSaved);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setSaving(false);
    }
  }

  const labelCls = "block text-sm font-semibold";
  return (
    <DashboardShell title={t.dashboard.settings}>
      {error ? (
        <ErrorState message={error} onRetry={load} />
      ) : loading ? (
        <p className="text-slate-500 flex items-center gap-2"><Spinner /> {t.x.loading}</p>
      ) : (
        <form className="card p-6 space-y-3 max-w-xl" onSubmit={submit}>
          <div>
            <label className={labelCls} htmlFor="set-name">{t.dashboard.name}</label>
            <input id="set-name" className="input mt-1" placeholder={t.dashboard.namePlaceholder} value={form.name} onChange={set("name")} />
          </div>
          <div>
            <label className={labelCls} htmlFor="set-username">{t.x.username}</label>
            <input id="set-username" className="input mt-1" placeholder={t.x.usernamePlaceholder} value={form.username} onChange={set("username")} />
          </div>
          <div>
            <label className={labelCls} htmlFor="set-country">{t.dashboard.country}</label>
            <select id="set-country" className="input mt-1" value={form.country} onChange={set("country")}>
              <option value="">{t.x.chooseCountry}</option>
              {form.country && !countries.includes(form.country) && <option value={form.country}>{form.country}</option>}
              {countries.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className={labelCls} htmlFor="set-website">{t.x.website}</label>
            <input id="set-website" className="input mt-1" type="url" placeholder={t.x.websitePlaceholder} value={form.website} onChange={set("website")} />
          </div>
          <div>
            <label className={labelCls} htmlFor="set-bio">{t.dashboard.bio}</label>
            <textarea id="set-bio" className="input mt-1" rows={3} placeholder={t.dashboard.bioPlaceholder} value={form.bio} onChange={set("bio")} />
          </div>
          <div>
            <label className={labelCls} htmlFor="set-language">{t.dashboard.language}</label>
            <select id="set-language" className="input mt-1" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
              <option value="en">English</option>
              <option value="bn">বাংলা</option>
            </select>
          </div>
          <button className="btn" disabled={saving} aria-busy={saving}>
            {saving && <Spinner />}{saving ? t.x.saving : t.dashboard.saveBtn}
          </button>
        </form>
      )}
    </DashboardShell>
  );
}
