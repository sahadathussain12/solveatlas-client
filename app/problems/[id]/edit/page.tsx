"use client";
import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import ProblemForm from "@/components/ProblemForm";
import EmptyState, { ErrorState } from "@/components/EmptyState";
import { Spinner } from "@/components/Loading";
import { ApiError, getProblem, updateProblem } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import { useSession } from "@/lib/auth-client";
import type { Problem } from "@/lib/types";

// Edit your own problem. Prefilled from the API; only the owner can save
// (the server checks ownership again on PATCH).
export default function EditProblem({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { t } = useLanguage();
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [problem, setProblem] = useState<Problem | null>(null);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  const load = useCallback(() => {
    setError(""); setNotFound(false);
    getProblem(id)
      .then(setProblem)
      .catch((e: Error) => {
        if (e instanceof ApiError && e.status === 404) setNotFound(true);
        else setError(e.message);
      });
  }, [id]);
  useEffect(load, [load]);

  const isOwner = !!session?.user?.id && problem?.userId === session.user.id;

  return (
    <section className="max-w-3xl mx-auto px-4 py-12">
      <Link href={`/problems/${id}`} className="text-teal-700 font-semibold text-sm">{t.problemDetail.back}</Link>
      <h1 className="text-4xl font-extrabold mt-3">{t.x.editProblem}</h1>

      {notFound ? (
        <div className="mt-8">
          <EmptyState title={t.problemDetail.notFoundTitle} text={t.problemDetail.notFoundText}
            actionHref="/explore" actionLabel={t.problemDetail.exploreBtn} />
        </div>
      ) : error ? (
        <div className="mt-8"><ErrorState message={error} onRetry={load} /></div>
      ) : !problem || isPending ? (
        <p className="text-slate-500 mt-8 flex items-center gap-2"><Spinner /> {t.x.loading}</p>
      ) : !session?.user ? (
        <div className="card p-6 mt-8 border-teal-200 bg-teal-50" role="alert">
          <p className="font-bold">{t.shareProblemPage.loggedOutTitle}</p>
          <Link href="/login" className="btn !py-2 mt-3">{t.x.goLogin}</Link>
        </div>
      ) : !isOwner ? (
        <div className="mt-8">
          <EmptyState title={t.x.notYourProblem} text={t.problemDetail.notFoundText}
            actionHref={`/problems/${id}`} actionLabel={t.x.viewProblem} />
        </div>
      ) : (
        <ProblemForm
          initial={problem}
          submitLabel={t.x.saveChanges}
          onSubmit={async (data) => {
            await updateProblem(id, data);
            toast.success(t.x.updated);
            router.push(`/problems/${id}`);
            router.refresh();
          }}
        />
      )}
    </section>
  );
}
