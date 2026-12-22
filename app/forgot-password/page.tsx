"use client";
import { useState } from "react";
import Link from "next/link";

export default function ForgotPassword() {
  const [msg, setMsg] = useState("");
  return (
    <section className="max-w-md mx-auto px-4 py-16">
      <div className="card p-8">
        <h1 className="text-3xl font-extrabold">Forgot Password</h1>
        <p className="text-slate-600 mt-2 text-sm">Write your account email. We will send a reset link.</p>
        <form className="space-y-3 mt-6" onSubmit={(e) => { e.preventDefault(); setMsg("⚠️ Password reset email will work after login setup is connected."); }}>
          <input className="input" type="email" placeholder="Your email" required />
          <button className="btn w-full">Send Reset Link</button>
          {msg && <p className="text-sm text-slate-700">{msg}</p>}
        </form>
        <p className="text-sm mt-4"><Link className="text-teal-700 font-semibold" href="/login">← Back to Login</Link></p>
      </div>
    </section>
  );
}
