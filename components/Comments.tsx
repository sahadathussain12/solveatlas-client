"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { createComment, deleteComment, getComments } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import { useSession } from "@/lib/auth-client";
import { Spinner } from "@/components/Loading";
import { ErrorState } from "@/components/EmptyState";
import type { CommentItem } from "@/lib/types";

// Threaded comments for a problem (or one solution).
// Replies use parentId; you can delete your own comments.
export default function Comments({ problemId, solutionId }: { problemId?: string; solutionId?: string }) {
  const { lang, t } = useLanguage();
  const { data: session } = useSession();
  const myId = session?.user?.id;
  const [comments, setComments] = useState<CommentItem[] | null>(null);
  const [error, setError] = useState("");
  const [text, setText] = useState("");
  const [replyTo, setReplyTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [busy, setBusy] = useState(false);
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));

  const load = useCallback(() => {
    setError("");
    getComments({ problemId, solutionId })
      .then(setComments)
      .catch((e: Error) => setError(e.message));
  }, [problemId, solutionId]);
  useEffect(load, [load]);

  async function post(body: string, parentId?: string) {
    if (!body.trim()) { toast.error(t.x.commentTooShort); return; }
    setBusy(true);
    try {
      await createComment({ problemId, solutionId, parentId, text: body.trim() });
      toast.success(t.actions.commentOk);
      setText(""); setReplyText(""); setReplyTo(null);
      load();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm(t.x.deleteCommentConfirm)) return;
    try {
      await deleteComment(id);
      toast.success(t.x.deleted);
      load();
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  const roots = (comments || []).filter((c) => !c.parentId);
  const repliesOf = (id: string) => (comments || []).filter((c) => c.parentId === id);

  function renderComment(c: CommentItem, depth: number) {
    return (
      <div key={c._id} className={depth ? "ms-6 mt-2" : ""}>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3">
          <p className="font-bold text-sm">{c.authorName || t.actions.user}</p>
          <p className="text-slate-700 text-sm mt-1 whitespace-pre-wrap">{c.text}</p>
          <div className="flex gap-3 mt-2 text-xs font-semibold">
            {session?.user && depth === 0 && (
              <button type="button" className="text-teal-700" onClick={() => setReplyTo(replyTo === c._id ? null : c._id)}>
                {t.x.reply}
              </button>
            )}
            {myId && c.userId === myId && (
              <button type="button" className="text-red-600" onClick={() => remove(c._id)}>{t.x.deleteBtn}</button>
            )}
          </div>
          {replyTo === c._id && (
            <form
              className="flex flex-col sm:flex-row gap-2 mt-3"
              onSubmit={(e) => { e.preventDefault(); post(replyText, c._id); }}
            >
              <label className="sr-only" htmlFor={`reply-${c._id}`}>{t.x.reply}</label>
              <input id={`reply-${c._id}`} className="input" placeholder={t.x.replyPlaceholder} value={replyText} onChange={(e) => setReplyText(e.target.value)} />
              <button className="btn !py-2" disabled={busy}>{busy && <Spinner className="h-4 w-4" />}{t.actions.commentBtn}</button>
            </form>
          )}
        </div>
        {repliesOf(c._id).map((r) => renderComment(r, depth + 1))}
      </div>
    );
  }

  return (
    <div>
      <h2 className="font-extrabold text-xl">
        {t.actions.comments}{comments ? ` (${num(comments.length)})` : ""}
      </h2>
      {error ? (
        <div className="mt-3"><ErrorState message={error} onRetry={load} /></div>
      ) : comments === null ? (
        <p className="text-slate-500 text-sm mt-3 flex items-center gap-2"><Spinner className="h-4 w-4" /> {t.x.loading}</p>
      ) : (
        <div className="space-y-3 mt-3">
          {roots.length ? roots.map((c) => renderComment(c, 0))
            : <p className="text-slate-500 text-sm">{t.actions.noComment}</p>}
        </div>
      )}
      {session?.user ? (
        <form
          className="flex flex-col sm:flex-row gap-2 mt-4"
          onSubmit={(e) => { e.preventDefault(); post(text); }}
        >
          <label className="sr-only" htmlFor={`comment-${problemId || solutionId}`}>{t.actions.commentPlaceholder}</label>
          <input
            id={`comment-${problemId || solutionId}`} className="input"
            placeholder={t.actions.commentPlaceholder} value={text}
            onChange={(e) => setText(e.target.value)} maxLength={2000}
          />
          <button className="btn !py-2 whitespace-nowrap" disabled={busy} aria-busy={busy}>
            {busy && <Spinner className="h-4 w-4" />}{busy ? t.actions.posting : t.actions.commentBtn}
          </button>
        </form>
      ) : (
        <p className="text-sm text-slate-600 mt-4">
          {t.x.loginToContinue}{" "}
          <Link href="/login" className="text-teal-700 font-semibold">{t.x.goLogin}</Link>
        </p>
      )}
    </div>
  );
}
