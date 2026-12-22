"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { signOut, useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import toast from "react-hot-toast";

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { data: session } = useSession();
  const router = useRouter();

  async function onLogout() {
    await signOut();
    toast.success("Logged out. See you soon!");
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
        <Link href="/" className="flex items-center gap-2 text-lg md:text-xl font-extrabold whitespace-nowrap">
          <Logo size={36} />
          <span>Solve<span className="text-teal-600">Atlas</span></span>
        </Link>

        <nav className="hidden lg:flex gap-6 text-slate-700">
          <Link href="/">{t.nav.home}</Link>
          <Link href="/explore">{t.nav.explore}</Link>
          <Link href="/solutions">{t.nav.solutions}</Link>
          <Link href="/experts">{t.nav.experts}</Link>
          <Link href="/categories">{t.nav.categories}</Link>
          <Link href="/about">{t.nav.about}</Link>
        </nav>

        <div className="flex items-center gap-2">
          {/* Language toggle: EN / বাংলা */}
          <div className="flex rounded-full border border-slate-300 overflow-hidden text-sm font-semibold shrink-0">
            <button
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={lang === "en" ? "bg-teal-600 text-white px-3 py-1.5" : "bg-white text-slate-700 px-3 py-1.5 hover:bg-teal-50"}
            >
              EN
            </button>
            <button
              onClick={() => setLang("bn")}
              aria-pressed={lang === "bn"}
              className={lang === "bn" ? "bg-teal-600 text-white px-3 py-1.5" : "bg-white text-slate-700 px-3 py-1.5 hover:bg-teal-50"}
            >
              বাংলা
            </button>
          </div>

          {session?.user ? (
            <>
              <span className="hidden md:inline text-slate-700 font-semibold whitespace-nowrap">
                {session.user.name}
              </span>
              {(session.user as { role?: string }).role === "admin" && (
                <Link href="/admin" className="px-1 md:px-3 py-2 text-teal-700 font-bold whitespace-nowrap">Admin</Link>
              )}
              <button onClick={onLogout} className="px-1 md:px-4 py-2 text-teal-700 font-semibold whitespace-nowrap">
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className="px-1 md:px-4 py-2 text-teal-700 font-semibold whitespace-nowrap">
              {t.nav.login}
            </Link>
          )}
          <Link href="/problems/new" className="btn !py-2 !px-3 md:!px-4 whitespace-nowrap text-sm md:text-base !hidden md:!inline-block">
            {t.nav.shareProblem}
          </Link>
        </div>
      </div>
    </header>
  );
}
