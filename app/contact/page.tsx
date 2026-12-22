"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { sendContact } from "@/lib/api";
import { Spinner } from "@/components/Loading";
import { useLanguage } from "@/lib/i18n";

// Real contact form: POST /api/contact. Success only after the server
// accepts it; failures show the real error and keep the text.
export default function Contact() {
  const { t } = useLanguage();
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setSent(false);
    try {
      await sendContact({
        name: form.name.trim(), email: form.email.trim(),
        subject: form.subject.trim(), message: form.message.trim(),
      });
      toast.success(t.x.contactSent);
      setSent(true);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  const labelCls = "block text-sm font-semibold";
  return (
    <section className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">{t.contactPage.title}</h1>
      <p className="text-slate-600 mt-2">{t.contactPage.subtitle}</p>
      <form className="card p-6 mt-6 space-y-3" onSubmit={submit}>
        <div>
          <label className={labelCls} htmlFor="c-name">{t.x.contactNameLabel}</label>
          <input id="c-name" className="input mt-1" placeholder={t.contactPage.namePlaceholder} required value={form.name} onChange={set("name")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="c-email">{t.x.contactEmailLabel}</label>
          <input id="c-email" className="input mt-1" type="email" placeholder={t.contactPage.emailPlaceholder} required value={form.email} onChange={set("email")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="c-subject">{t.x.contactSubjectLabel}</label>
          <input id="c-subject" className="input mt-1" placeholder={t.x.contactSubjectPlaceholder} required value={form.subject} onChange={set("subject")} />
        </div>
        <div>
          <label className={labelCls} htmlFor="c-message">{t.x.contactMessageLabel}</label>
          <textarea id="c-message" className="input mt-1" rows={5} placeholder={t.contactPage.messagePlaceholder} required minLength={10} value={form.message} onChange={set("message")} />
        </div>
        <button className="btn w-full" disabled={loading} aria-busy={loading}>
          {loading && <Spinner />}{loading ? t.x.sending : t.contactPage.sendBtn}
        </button>
        {sent && <p className="text-sm text-teal-700 font-semibold" role="status">✅ {t.x.contactSent}</p>}
      </form>
    </section>
  );
}
