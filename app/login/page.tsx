"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth-client";
import { useLanguage } from "@/lib/i18n";
import AuthShell from "@/components/AuthShell";
import toast from "react-hot-toast";
import { ErrorBox, GoogleButton, PasswordField, SubmitButton, TextField } from "@/components/AuthFormParts";

export default function Page() {
  const router = useRouter();
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error } = await signIn.email({ email, password });
    setLoading(false);
    if (error) {
      setError(error.message || t.auth.loginFailed);
      toast.error(error.message || t.auth.loginFailed);
      return;
    }
    toast.success("Welcome back! Login successful.");
    router.push("/dashboard");
    router.refresh();
  }

  async function onGoogle() {
    setError("");
    await signIn.social({
      provider: "google",
      callbackURL: `${window.location.origin}/dashboard`,
    });
  }

  return (
    <AuthShell title={t.auth.loginTitle} text={t.auth.loginText}>
      <form className="mt-7 space-y-4" onSubmit={onSubmit}>
        <TextField label={t.auth.email} type="email" placeholder={t.auth.emailPlaceholder}
          value={email} onChange={setEmail} autoComplete="email" icon="mail" />
        <PasswordField label={t.auth.password} placeholder={t.auth.passwordPlaceholder}
          value={password} onChange={setPassword} autoComplete="current-password"
          rightLink={<Link href="/forgot-password" className="text-sm font-semibold text-teal-600 hover:text-teal-500">{t.auth.forgot}</Link>} />
        <ErrorBox message={error} />
        <SubmitButton loading={loading}>{loading ? t.auth.loggingIn : t.auth.loginBtn}</SubmitButton>
        <GoogleButton onClick={onGoogle} />
      </form>
      <p className="mt-6 text-center text-sm text-slate-600">
        {t.auth.noAccount}{" "}
        <Link href="/register" className="font-bold text-teal-600 hover:text-teal-500">{t.auth.registerLink}</Link>
      </p>
    </AuthShell>
  );
}
