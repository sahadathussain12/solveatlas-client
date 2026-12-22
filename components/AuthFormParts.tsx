"use client";

// Small shared pieces for login + register forms: labelled fields,
// show/hide password, OR divider, Google button and error box.

import { useState, type ReactNode } from "react";
import { FiEye, FiEyeOff, FiLock, FiMail, FiUser } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { useLanguage } from "@/lib/i18n";
import { Spinner } from "@/components/Loading";

const fieldClass =
  "w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-11 text-slate-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-100";

export function TextField(props: {
  label: string; type?: string; placeholder: string; value: string;
  onChange: (value: string) => void; autoComplete?: string; icon: "user" | "mail";
}) {
  const Icon = props.icon === "user" ? FiUser : FiMail;
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-700">{props.label}</span>
      <span className="relative block">
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input className={fieldClass} type={props.type || "text"} placeholder={props.placeholder} required
          autoComplete={props.autoComplete} value={props.value} onChange={(e) => props.onChange(e.target.value)} />
      </span>
    </label>
  );
}

export function PasswordField(props: {
  label: string; placeholder: string; value: string; onChange: (value: string) => void;
  autoComplete?: string; hint?: string; rightLink?: ReactNode;
}) {
  const { t } = useLanguage();
  const [show, setShow] = useState(false);
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor="auth-password" className="text-sm font-semibold text-slate-700">{props.label}</label>
        {props.rightLink}
      </div>
      <span className="relative block">
        <FiLock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input id="auth-password" className={fieldClass} type={show ? "text" : "password"} placeholder={props.placeholder}
          required minLength={8} autoComplete={props.autoComplete} value={props.value}
          onChange={(e) => props.onChange(e.target.value)} />
        <button type="button" onClick={() => setShow(!show)} aria-label={show ? t.auth.hidePassword : t.auth.showPassword}
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-teal-600">
          {show ? <FiEyeOff /> : <FiEye />}
        </button>
      </span>
      {props.hint && <p className="mt-1.5 text-xs text-slate-500">{props.hint}</p>}
    </div>
  );
}

export function ErrorBox({ message }: { message: string }) {
  if (!message) return null;
  return <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{message}</p>;
}

export function SubmitButton({ loading, children }: { loading: boolean; children: ReactNode }) {
  return (
    <button disabled={loading} aria-busy={loading}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-3.5 font-bold text-white shadow-lg shadow-teal-600/20 transition hover:bg-teal-500 disabled:cursor-not-allowed disabled:opacity-60">
      {loading && <Spinner />}
      {children}
    </button>
  );
}

export function GoogleButton({ onClick }: { onClick: () => void }) {
  const { t } = useLanguage();
  const [busy, setBusy] = useState(false);
  return (
    <>
      <div className="flex items-center gap-3 text-xs font-bold tracking-widest text-slate-400">
        <span className="h-px flex-1 bg-slate-200" /> {t.auth.or} <span className="h-px flex-1 bg-slate-200" />
      </div>
      <button type="button" disabled={busy} aria-busy={busy}
        onClick={() => { setBusy(true); onClick(); }}
        className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white py-3.5 font-semibold text-slate-700 transition hover:border-teal-400 hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-60">
        {busy ? <Spinner /> : <FcGoogle className="text-xl" />} {t.auth.google}
      </button>
    </>
  );
}
