"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { useLanguage } from "@/lib/i18n";
import { signOut, useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";
import toast from "react-hot-toast";

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const { data: session } = useSession();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  async function onLogout() {
    setMenuOpen(false);
    await signOut();
    toast.success(t.nav.loggedOut);
    router.push("/");
    router.refresh();
  }

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/explore", label: t.nav.explore },
    { href: "/solutions", label: t.nav.solutions },
    { href: "/experts", label: t.nav.experts },
    { href: "/categories", label: t.nav.categories },
    { href: "/about", label: t.nav.about },
  ];
  const isAdmin = (session?.user as { role?: string } | undefined)?.role === "admin";

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-3 flex items-center justify-between gap-2">
        <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-1.5 text-base sm:text-xl font-extrabold whitespace-nowrap shrink-0">
          <Logo size={32} />
          <span>Solve<span className="text-teal-600">Atlas</span></span>
        </Link>

        <nav className="hidden lg:flex gap-6 text-slate-700">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-teal-700">{l.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Language toggle: EN / বাংলা — compact so it fits on mobile */}
          <div className="flex rounded-full border border-slate-300 overflow-hidden text-[13px] sm:text-sm font-semibold shrink-0" aria-label={t.nav.language}>
            <button
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={lang === "en" ? "bg-teal-600 text-white px-2.5 sm:px-3 py-1.5 leading-none" : "bg-white text-slate-700 px-2.5 sm:px-3 py-1.5 leading-none hover:bg-teal-50"}
            >
              EN
            </button>
            <button
              onClick={() => setLang("bn")}
              aria-pressed={lang === "bn"}
              className={lang === "bn" ? "bg-teal-600 text-white px-2.5 sm:px-3 py-1.5 leading-none" : "bg-white text-slate-700 px-2.5 sm:px-3 py-1.5 leading-none hover:bg-teal-50"}
            >
              বাংলা
            </button>
          </div>

          {/* Desktop / tablet actions */}
          <div className="hidden md:flex items-center gap-1">
            {session?.user ? (
              <>
                <span className="hidden xl:inline text-slate-700 font-semibold whitespace-nowrap max-w-[140px] truncate">
                  {session.user.name}
                </span>
                {isAdmin && (
                  <Link href="/admin" className="px-3 py-2 text-teal-700 font-bold whitespace-nowrap">{t.nav.admin}</Link>
                )}
                <button onClick={onLogout} className="px-3 py-2 text-teal-700 font-semibold whitespace-nowrap">
                  {t.nav.logout}
                </button>
              </>
            ) : (
              <Link href="/login" className="px-3 py-2 text-teal-700 font-semibold whitespace-nowrap">
                {t.nav.login}
              </Link>
            )}
            <Link href="/problems/new" className="btn !py-2 !px-4 whitespace-nowrap">
              {t.nav.shareProblem}
            </Link>
          </div>

          {/* Hamburger — mobile / tablet only, always visible */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-300 bg-white text-slate-800 hover:bg-teal-50 active:bg-teal-100 shrink-0"
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu panel */}
      {menuOpen && (
        <nav className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 shadow-lg">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 px-2 rounded-lg text-[15px] font-semibold text-slate-800 hover:bg-teal-50 hover:text-teal-700 border-b border-slate-100 last:border-0"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2 pt-3 pb-2">
            <Link href="/problems/new" onClick={() => setMenuOpen(false)} className="btn text-center w-full">
              {t.nav.shareProblem}
            </Link>
            {session?.user ? (
              <>
                {isAdmin && (
                  <Link href="/admin" onClick={() => setMenuOpen(false)} className="btn2 text-center w-full">{t.nav.admin}</Link>
                )}
                <button onClick={onLogout} className="btn2 w-full">
                  {t.nav.logout}{session.user.name ? ` (${session.user.name})` : ""}
                </button>
              </>
            ) : (
              <Link href="/login" onClick={() => setMenuOpen(false)} className="btn2 text-center w-full">
                {t.nav.login}
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
