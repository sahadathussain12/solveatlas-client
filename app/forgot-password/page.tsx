"use client";
import { useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { Spinner } from "@/components/Loading";
import { useLanguage } from "@/lib/i18n";

// Forgot password via Better Auth requestPasswordReset.
// If email sending is not configured on the server, say so honestly
// instead of pretending a reset email was sent.
export default function ForgotPassword() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      const { error } = await authClient.requestPasswordReset({
        email: email.trim(),
        redirectTo: `${window.location.origin}/reset-password`,
      });
      if (error) {
        const text = `${error.message || ""} ${error.code || ""}`.toLowerCase();
        if (/not.*(configured|enabled|set)|email.*(disabled|not)/.test(text)) {
          setMsg(t.x.forgotNotConfigured);
          toast.error(t.x.forgotNotConfigured);
        } else {
          // Do not reveal whether the account exists.
          setMsg(t.x.forgotSent);
          toast.success(t.x.forgotSent);
        }
      } else {
        setMsg(t.x.forgotSent);
        toast.success(t.x.forgotSent);
      }
    } catch {
      setMsg(t.x.forgotNotConfigured);
      toast.error(t.x.forgotNotConfigured);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="max-w-md mx-auto px-4 py-16">
      <div className="card p-8">
        <h1 className="text-3xl font-extrabold">{t.forgotPage.title}</h1>
        <p className="text-slate-600 mt-2 text-sm">{t.forgotPage.subtitle}</p>
        <form className="space-y-3 mt-6" onSubmit={submit}>
          <div>
            <label className="block text-sm font-semibold" htmlFor="forgot-email">{t.x.forgotEmailLabel}</label>
            <input
              id="forgot-email" className="input mt-1" type="email"
              placeholder={t.forgotPage.emailPlaceholder} required
              value={email} onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <button className="btn w-full" disabled={loading} aria-busy={loading}>
            {loading && <Spinner />}{loading ? t.x.sending : t.forgotPage.sendBtn}
          </button>
          {msg && <p className="text-sm text-slate-700" role="status">{msg}</p>}
        </form>
        <p className="text-sm mt-4"><Link className="text-teal-700 font-semibold" href="/login">{t.forgotPage.backToLogin}</Link></p>
      </div>
    </section>
  );
}
