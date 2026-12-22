"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "@/lib/auth-client";
import { useLanguage } from "@/lib/i18n";
import AuthShell from "@/components/AuthShell";
import toast from "react-hot-toast";
import { ErrorBox, GoogleButton, PasswordField, SubmitButton, TextField } from "@/components/AuthFormParts";

export default function Page() {
  const router = useRouter();
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const { error } = await signUp.email({ name, email, password });
    setLoading(false);
    if (error) {
      setError(error.message || t.auth.registerFailed);
      toast.error(error.message || t.auth.registerFailed);
      return;
    }
    toast.success("Account created. Welcome to SolveAtlas!");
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
    <AuthShell title={t.auth.registerTitle} text={t.auth.registerText}>
      <form className="mt-7 space-y-4" onSubmit={onSubmit}>
        <TextField label={t.auth.name} placeholder={t.auth.namePlaceholder}
          value={name} onChange={setName} autoComplete="name" icon="user" />
        <TextField label={t.auth.email} type="email" placeholder={t.auth.emailPlaceholder}
          value={email} onChange={setEmail} autoComplete="email" icon="mail" />
        <PasswordField label={t.auth.password} placeholder={t.auth.passwordPlaceholder}
          value={password} onChange={setPassword} autoComplete="new-password" hint={t.auth.passwordHint} />
        <ErrorBox message={error} />
        <SubmitButton loading={loading}>{loading ? t.auth.creating : t.auth.registerBtn}</SubmitButton>
        <GoogleButton onClick={onGoogle} />
      </form>
      <p className="mt-5 text-center text-xs leading-relaxed text-slate-500">
        {t.auth.termsBefore}
        <Link href="/terms" className="font-semibold text-teal-600 hover:text-teal-500 underline">{t.auth.termsLink}</Link>
        {t.auth.termsMiddle}
        <Link href="/privacy" className="font-semibold text-teal-600 hover:text-teal-500 underline">{t.auth.privacyLink}</Link>
        {t.auth.termsAfter}
      </p>
      <p className="mt-3 text-center text-sm text-slate-600">
        {t.auth.haveAccount}{" "}
        <Link href="/login" className="font-bold text-teal-600 hover:text-teal-500">{t.auth.loginLink}</Link>
      </p>
    </AuthShell>
  );
}
