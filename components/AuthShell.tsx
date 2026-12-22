"use client";

// Shared split layout for login + register pages.
// Left: teal gradient panel with SolveAtlas message (hidden details on mobile).
// Right: the form card. Text follows the EN / বাংলা toggle.

import type { ReactNode } from "react";
import Link from "next/link";
import { FiCheckCircle, FiGlobe } from "react-icons/fi";
import { useLanguage } from "@/lib/i18n";

export default function AuthShell({ title, text, children }: { title: string; text: string; children: ReactNode }) {
  const { t } = useLanguage();

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:py-12">
      <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60 md:grid-cols-2">
        {/* Left panel */}
        <div className="relative overflow-hidden bg-gradient-to-br from-teal-600 via-teal-700 to-emerald-800 px-6 py-8 text-white sm:px-10 md:py-14">
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 h-64 w-64 rounded-full bg-emerald-300/20" />
          <div className="relative">
            <Link href="/" className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-xl">
                <FiGlobe />
              </span>
              SolveAtlas
            </Link>
            <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl md:mt-12">{t.auth.sideTitle}</h2>
            <p className="mt-3 max-w-md text-teal-50/90 md:mt-4">{t.auth.sideText}</p>
            <ul className="mt-6 hidden space-y-3 md:block">
              {t.auth.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-3 font-medium">
                  <FiCheckCircle className="shrink-0 text-emerald-200" /> {benefit}
                </li>
              ))}
            </ul>
            <p className="mt-10 hidden text-sm font-semibold text-teal-100/80 md:block">{t.hero.tagline}</p>
          </div>
        </div>

        {/* Right form */}
        <div className="px-6 py-8 sm:px-10 md:py-14">
          <h1 className="text-3xl font-extrabold text-slate-900">{title}</h1>
          <p className="mt-2 text-slate-600">{text}</p>
          {children}
        </div>
      </div>
    </section>
  );
}
