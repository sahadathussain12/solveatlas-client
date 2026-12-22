"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "@/lib/auth-client";

export default function Page() {
  const router = useRouter();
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
      setError(error.message || "Register failed. Try again.");
      return;
    }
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
    <section className="max-w-md mx-auto px-4 py-16">
      <div className="card p-8">
        <h1 className="text-3xl font-extrabold">Create your account</h1>
        <p className="text-slate-600 mt-2">Email/password and Google login with Better Auth.</p>
        <form className="space-y-4 mt-6" onSubmit={onSubmit}>
          <input className="input" placeholder="Your name" required
            value={name} onChange={(e) => setName(e.target.value)} />
          <input className="input" type="email" placeholder="Email" required
            value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className="input" type="password" placeholder="Password" required minLength={8}
            value={password} onChange={(e) => setPassword(e.target.value)} />
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button className="btn w-full" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>
        <button className="btn2 w-full mt-3" onClick={onGoogle}>Continue with Google</button>
        <p className="text-slate-600 text-sm mt-4">
          Already have an account? <a className="text-teal-600" href="/login">Login</a>
        </p>
      </div>
    </section>
  );
}
