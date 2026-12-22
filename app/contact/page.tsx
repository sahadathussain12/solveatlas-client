"use client";
import { useState } from "react";
import { useLanguage } from "@/lib/i18n";
export default function Contact() {
  const { t } = useLanguage();
  const [msg, setMsg] = useState("");
  return (
    <section className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">{t.contactPage.title}</h1>
      <p className="text-slate-600 mt-2">{t.contactPage.subtitle}</p>
      <form className="card p-6 mt-6 space-y-3" onSubmit={(e) => { e.preventDefault(); setMsg(t.contactPage.notSent); }}>
        <input className="input" placeholder={t.contactPage.namePlaceholder} required />
        <input className="input" type="email" placeholder={t.contactPage.emailPlaceholder} required />
        <textarea className="input" rows={5} placeholder={t.contactPage.messagePlaceholder} required />
        <button className="btn w-full">{t.contactPage.sendBtn}</button>
        {msg && <p className="text-sm text-slate-700">{msg}</p>}
      </form>
    </section>
  );
}
