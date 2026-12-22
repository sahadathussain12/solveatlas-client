"use client";
import Link from "next/link";
import EmptyState, { ErrorState } from "@/components/EmptyState";
import { useLanguage } from "@/lib/i18n";

// Problem page fallback: real 404 vs server error are shown differently.
export default function ProblemNotFound({ notFound, message }: { notFound: boolean; message?: string }) {
  const { t } = useLanguage();
  return (
    <section className="max-w-3xl mx-auto px-4 py-12">
      {notFound ? (
        <EmptyState
          title={t.problemDetail.notFoundTitle} text={t.problemDetail.notFoundText}
          actionHref="/explore" actionLabel={t.problemDetail.exploreBtn}
        />
      ) : (
        <>
          <ErrorState message={message} onRetry={() => window.location.reload()} />
          <p className="text-center mt-6">
            <Link className="btn2" href="/explore">{t.problemDetail.exploreBtn}</Link>
          </p>
        </>
      )}
    </section>
  );
}
