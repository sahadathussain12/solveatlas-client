"use client";
import { useLanguage } from "@/lib/i18n";
// Loading spinner + skeleton pieces used across SolveAtlas.
// Spinner = small rotating circle for buttons.
// Skeleton = grey placeholder shapes while a page/list is loading.

export function Spinner({ className = "h-5 w-5" }: { className?: string }) {
  const { t } = useLanguage();
  return (
    <span
      role="status"
      aria-label={t.nav.loading}
      className={`inline-block shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`animate-pulse rounded-lg bg-slate-200 ${className}`} />;
}

export function CardSkeleton() {
  return (
    <div className="card space-y-3 p-5" aria-hidden>
      <Skeleton className="h-5 w-2/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <div className="flex gap-2 pt-1">
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
    </div>
  );
}

export function ListSkeleton({ count = 6 }: { count?: number }) {
  const { t } = useLanguage();
  return (
    <div className="grid gap-4 md:grid-cols-3" role="status" aria-label={t.nav.loading}>
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}

// Full-page skeleton shown by Next.js loading.tsx while a page loads.
export default function PageSkeleton() {
  const { t } = useLanguage();
  return (
    <section className="mx-auto max-w-7xl px-4 py-12" role="status" aria-label={t.nav.loadingPage}>
      <Skeleton className="h-10 w-64 max-w-full" />
      <Skeleton className="mt-3 h-5 w-96 max-w-full" />
      <div className="mt-8">
        <ListSkeleton />
      </div>
    </section>
  );
}
