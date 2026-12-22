"use client";
import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
export default function ForgotPassword() {
  const { t } = useLanguage();
  const [msg, setMsg] = useState("");
  return (
    <section className="max-w-md mx-auto px-4 py-16">
      <div className="card p-8">
        <h1 className="text-3xl font-extrabold">{t.forgotPage.title}</h1>
        <p className="text-slate-600 mt-2 text-sm">{t.forgotPage.subtitle}</p>
        <form className="space-y-3 mt-6" onSubmit={(e) => { e.preventDefault(); setMsg(t.forgotPage.notReady); }}>
          <input className="input" type="email" placeholder={t.forgotPage.emailPlaceholder} required />
          <button className="btn w-full">{t.forgotPage.sendBtn}</button>
          {msg && <p className="text-sm text-slate-700">{msg}</p>}
        </form>
        <p className="text-sm mt-4"><Link className="text-teal-700 font-semibold" href="/login">{t.forgotPage.backToLogin}</Link></p>
      </div>
    </section>
  );
}
