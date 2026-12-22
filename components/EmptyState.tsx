"use client";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";

// Honest empty state: no data yet (not an error). Optional CTA link.
export default function EmptyState({ title, text, actionHref, actionLabel }: {
  title: string; text: string; actionHref?: string; actionLabel?: string;
}) {
  return (
    <div className="card p-10 text-center">
      <div className="text-4xl" aria-hidden>🌱</div>
      <h2 className="font-bold text-xl mt-3">{title}</h2>
      <p className="text-slate-600 mt-2">{text}</p>
      {actionHref && actionLabel && (
        <Link href={actionHref} className="btn mt-5">{actionLabel}</Link>
      )}
    </div>
  );
}

// Error state: the request failed. Different from empty on purpose,
// with a retry button so a broken server never looks like "no data".
export function ErrorState({ message, onRetry }: { message?: string; onRetry?: () => void }) {
  const { t } = useLanguage();
  return (
    <div className="card p-10 text-center" role="alert">
      <div className="text-4xl" aria-hidden>⚠️</div>
      <h2 className="font-bold text-xl mt-3">{t.x.errorTitle}</h2>
      {message && <p className="text-slate-600 mt-2 text-sm">{message}</p>}
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn mt-5">{t.x.retry}</button>
      )}
    </div>
  );
}
