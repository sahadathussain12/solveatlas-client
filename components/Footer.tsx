"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import Logo from "@/components/Logo";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-slate-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row justify-between gap-6 text-slate-600">
        <div>
          <p className="flex items-center gap-2 text-slate-900 font-bold text-lg"><Logo size={32} /> SolveAtlas</p>
          <p>{t.footer.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-6">
          <Link href="/about">{t.footer.about}</Link>
          <Link href="/categories">{t.footer.categories}</Link>
          <Link href="/explore">{t.footer.explore}</Link>
          <Link href="/login">{t.footer.login}</Link>
          <Link href="/terms">{t.footer.terms}</Link>
          <Link href="/privacy">{t.footer.privacy}</Link>
        </div>
      </div>
      <p className="text-center text-slate-500 pb-6 text-sm">{t.footer.builtBy}</p>
    </footer>
  );
}
