"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Spinner } from "@/components/Loading";
import { createProblem } from "@/lib/api";

const CATEGORIES = ["Technology", "Software", "Internet", "Education", "Home", "Business", "Daily Life", "Travel"];

export default function NewProblem() {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", description: "", category: "Technology", country: "", attemptedSolutions: "", tags: "" });
  const [loading, setLoading] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await createProblem({
        title: form.title, description: form.description, category: form.category,
        country: form.country, attemptedSolutions: form.attemptedSolutions,
        tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      });
      toast.success("Problem posted. The community can help now!");
      router.push("/explore");
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">Share a Problem</h1>
      <p className="text-slate-600 mt-2">Explain clearly. What did you already try?</p>
      <form className="card p-6 md:p-8 space-y-4 mt-8" onSubmit={submit}>
        <input className="input" placeholder="Problem title (at least 10 characters)" required minLength={10} value={form.title} onChange={set("title")} />
        <textarea className="input" rows={5} placeholder="Describe your problem in detail (at least 20 characters)" required minLength={20} value={form.description} onChange={set("description")} />
        <div className="grid md:grid-cols-2 gap-4">
          <select className="input" value={form.category} onChange={set("category")}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <input className="input" placeholder="Country" value={form.country} onChange={set("country")} />
        </div>
        <textarea className="input" rows={3} placeholder="What have you already tried?" value={form.attemptedSolutions} onChange={set("attemptedSolutions")} />
        <input className="input" placeholder="Tags, comma separated" value={form.tags} onChange={set("tags")} />
        <button className="btn w-full" disabled={loading} aria-busy={loading}>{loading && <Spinner />}{loading ? "Posting…" : "Post Problem"}</button>
        <p className="text-xs text-slate-400 text-center">Login is required to post a problem.</p>
      </form>
    </section>
  );
}
