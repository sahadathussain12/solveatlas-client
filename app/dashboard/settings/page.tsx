"use client";
import { useState } from "react";
import DashboardShell from "@/components/DashboardShell";
import { useLanguage, type Lang } from "@/lib/i18n";
export default function Settings() {
  const { lang, setLang, t } = useLanguage();
  const [msg, setMsg] = useState("");
  return (
    <DashboardShell title={t.dashboard.settings}>
      <form className="card p-6 space-y-3 max-w-xl" onSubmit={(e) => { e.preventDefault(); setMsg(t.dashboard.saveNotReady); }}>
        <label className="block text-sm font-semibold">{t.dashboard.name}<input className="input mt-1" placeholder={t.dashboard.namePlaceholder} /></label>
        <label className="block text-sm font-semibold">{t.dashboard.country}<input className="input mt-1" placeholder={t.dashboard.countryPlaceholder} /></label>
        <label className="block text-sm font-semibold">{t.dashboard.bio}<textarea className="input mt-1" rows={3} placeholder={t.dashboard.bioPlaceholder} /></label>
        <label className="block text-sm font-semibold">{t.dashboard.language}
          <select className="input mt-1" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
            <option value="en">English</option>
            <option value="bn">বাংলা</option>
          </select>
        </label>
        <button className="btn">{t.dashboard.saveBtn}</button>
        {msg && <p className="text-sm text-slate-700">{msg}</p>}
      </form>
    </DashboardShell>
  );
}
