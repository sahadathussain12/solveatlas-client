"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { Spinner } from "@/components/Loading";
import { useLanguage } from "@/lib/i18n";

// Reset password page: the email link from Better Auth lands here
// with ?token=... (needs RESEND_API_KEY + EMAIL_FROM on the server).
function ResetForm() {
  const { lang } = useLanguage();
  const bn = lang === "bn";
  const router = useRouter();
  const token = useSearchParams().get("token") || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) return toast.error(bn ? "পাসওয়ার্ড কমপক্ষে ৮ অক্ষর হতে হবে।" : "Password must be at least 8 characters.");
    if (password !== confirm) return toast.error(bn ? "দুই পাসওয়ার্ড মিলছে না।" : "Passwords do not match.");
    if (!token) return toast.error(bn ? "Reset link ঠিক নেই। আবার Forgot Password থেকে চেষ্টা করুন।" : "Reset link is missing its token. Try Forgot Password again.");
    setLoading(true);
    try {
      const { error } = await authClient.resetPassword({ newPassword: password, token });
      if (error) throw new Error(error.message || "Reset failed");
      toast.success(bn ? "পাসওয়ার্ড বদলেছে। এখন লগইন করুন।" : "Password changed. Please login.");
      router.push("/login");
    } catch {
      toast.error(bn ? "পাসওয়ার্ড বদলানো যায়নি। Link-এর মেয়াদ শেষ হতে পারে।" : "Could not reset password. The link may have expired.");
    } finally { setLoading(false); }
  }

  return (
    <section className="max-w-md mx-auto px-4 py-16">
      <div className="card p-8">
        <h1 className="text-3xl font-extrabold">{bn ? "নতুন পাসওয়ার্ড" : "New password"}</h1>
        <form className="space-y-3 mt-6" onSubmit={submit}>
          <div>
            <label className="block text-sm font-semibold" htmlFor="reset-password">{bn ? "নতুন পাসওয়ার্ড" : "New password"}</label>
            <input id="reset-password" className="input mt-1" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm font-semibold" htmlFor="reset-confirm">{bn ? "আবার লিখুন" : "Confirm password"}</label>
            <input id="reset-confirm" className="input mt-1" type="password" required minLength={8} value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          </div>
          <button className="btn w-full" disabled={loading} aria-busy={loading}>{loading && <Spinner />}{bn ? "পাসওয়ার্ড বদলান" : "Change password"}</button>
        </form>
        <p className="text-sm mt-4"><Link className="text-teal-700 font-semibold" href="/login">{bn ? "লগইনে ফিরুন" : "Back to login"}</Link></p>
      </div>
    </section>
  );
}
export default function ResetPassword() {
  return <Suspense fallback={null}><ResetForm /></Suspense>;
}
