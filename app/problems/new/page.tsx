"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Spinner } from "@/components/Loading";
import { createProblem } from "@/lib/api";
import { categories } from "@/lib/data";
import { useLanguage } from "@/lib/i18n";
import { useSession } from "@/lib/auth-client";

export default function NewProblem() {
  const router = useRouter();
  const { t } = useLanguage();
  const page = t.shareProblemPage;
  const { data: session, isPending } = useSession();
  const loggedOut = !isPending && !session?.user;
  const [form, setForm] = useState({ title: "", description: "", category: "Technology", country: "", attemptedSolutions: "", tags: "" });
  const [loading, setLoading] = useState(false);
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (loggedOut) {
      toast.error(page.loggedOutTitle);
      return;
    }
    setLoading(true);
    try {
      await createProblem({
        title: form.title, description: form.description, category: form.category,
        country: form.country, attemptedSolutions: form.attemptedSolutions,
        tags: form.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      });
      toast.success(page.success);
      router.push("/explore");
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">{page.title}</h1>
      <p className="text-slate-600 mt-2">{page.subtitle}</p>

      {isPending && (
        <p className="text-slate-500 text-sm mt-6 flex items-center gap-2">
          <Spinner /> {page.checkingLogin}
        </p>
      )}

      {loggedOut && (
        <div className="card p-6 mt-8 border-teal-200 bg-teal-50" role="alert">
          <p className="font-bold text-lg">{page.loggedOutTitle}</p>
          <p className="text-slate-600 text-sm mt-1">{page.loggedOutText}</p>
          <div className="flex flex-wrap gap-3 mt-4">
            <Link href="/login" className="btn !py-2">{page.loginBtn}</Link>
            <Link href="/register" className="btn2 !py-2">{page.registerBtn}</Link>
          </div>
        </div>
      )}

      <form className="card p-6 md:p-8 space-y-4 mt-8" onSubmit={submit}>
        <fieldset disabled={loggedOut || isPending} className="space-y-4 disabled:opacity-60">
          <input className="input" placeholder={page.titlePlaceholder} required minLength={10} value={form.title} onChange={set("title")} />
          <textarea className="input" rows={5} placeholder={page.descriptionPlaceholder} required minLength={20} value={form.description} onChange={set("description")} />
          <div className="grid md:grid-cols-2 gap-4">
            <select className="input" value={form.category} onChange={set("category")} aria-label={t.categoriesPage.title}>
              {categories.map((c, i) => (
                <option key={c.name} value={c.name}>{t.categoriesList[i].name}</option>
              ))}
            </select>
            <input className="input" placeholder={page.countryPlaceholder} value={form.country} onChange={set("country")} />
          </div>
          <textarea className="input" rows={3} placeholder={page.triedPlaceholder} value={form.attemptedSolutions} onChange={set("attemptedSolutions")} />
          <input className="input" placeholder={page.tagsPlaceholder} value={form.tags} onChange={set("tags")} />
          <button className="btn w-full" disabled={loading || loggedOut || isPending} aria-busy={loading}>
            {loading && <Spinner />}{loading ? page.posting : page.postBtn}
          </button>
        </fieldset>
        <p className="text-xs text-slate-400 text-center">{page.loginRequired}</p>
      </form>
    </section>
  );
}
