"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Spinner } from "@/components/Loading";
import ProblemForm from "@/components/ProblemForm";
import { createProblem } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import { useSession } from "@/lib/auth-client";

// Share a Problem: login prompt when logged out, real form when logged in.
export default function NewProblem() {
  const router = useRouter();
  const { t } = useLanguage();
  const page = t.shareProblemPage;
  const { data: session, isPending } = useSession();
  const loggedOut = !isPending && !session?.user;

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

      <ProblemForm
        submitLabel={page.postBtn}
        disabled={loggedOut || isPending}
        onSubmit={async (data) => {
          if (loggedOut) { toast.error(page.loggedOutTitle); return; }
          const result = await createProblem(data);
          toast.success(page.success);
          router.push(result.problem?._id ? `/problems/${result.problem._id}` : "/explore");
        }}
      />
      <p className="text-xs text-slate-400 text-center mt-4">{page.loginRequired}</p>
    </section>
  );
}
