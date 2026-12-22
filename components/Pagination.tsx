"use client";
import { useLanguage } from "@/lib/i18n";

// Simple previous/next pagination with real total from the API.
export default function Pagination({ page, totalPages, total, onPage }: {
  page: number; totalPages: number; total?: number; onPage: (page: number) => void;
}) {
  const { lang, t } = useLanguage();
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));
  if (totalPages <= 1) {
    return typeof total === "number" && total > 0 ? (
      <p className="text-slate-500 text-sm mt-4">{num(total)} {t.x.results}</p>
    ) : null;
  }
  return (
    <nav className="flex flex-wrap items-center justify-center gap-3 mt-8" aria-label="Pagination">
      <button type="button" className="btn2 !py-2" disabled={page <= 1} onClick={() => onPage(page - 1)}>
        {t.x.prev}
      </button>
      <span className="text-sm text-slate-600">
        {t.x.pageOf} {num(page)} {t.x.of} {num(totalPages)}
        {typeof total === "number" && <> · {num(total)} {t.x.results}</>}
      </span>
      <button type="button" className="btn2 !py-2" disabled={page >= totalPages} onClick={() => onPage(page + 1)}>
        {t.x.next}
      </button>
    </nav>
  );
}
