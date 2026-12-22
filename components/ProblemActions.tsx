"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { removeVote, reportContent, vote } from "@/lib/api";
import { Spinner } from "@/components/Loading";
import { useLanguage } from "@/lib/i18n";

// Helpful vote (toggle) + report for a problem.
// Vote state comes from GET /api/votes/me, loaded by the detail page.
export default function ProblemActions({ problemId, voted, helpfulCount, onVoteChange }: {
  problemId: string;
  voted: boolean;
  helpfulCount?: number;
  onVoteChange: (voted: boolean) => void;
}) {
  const { lang, t } = useLanguage();
  const num = (n: number) => (lang === "bn" ? n.toLocaleString("bn-BD") : String(n));
  const [busy, setBusy] = useState("");
  const [showReport, setShowReport] = useState(false);
  const [reason, setReason] = useState("");

  async function toggleVote() {
    setBusy("vote");
    try {
      if (voted) {
        await removeVote(problemId);
        onVoteChange(false);
        toast.success(t.x.voteRemoved);
      } else {
        await vote({ targetId: problemId, targetType: "problem", voteType: "helpful" });
        onVoteChange(true);
        toast.success(t.actions.helpfulOk);
      }
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy("");
    }
  }

  async function sendReport(e: React.FormEvent) {
    e.preventDefault();
    if (!reason.trim()) return;
    setBusy("report");
    try {
      await reportContent({ targetId: problemId, targetType: "problem", reason: reason.trim() });
      toast.success(t.actions.reportOk);
      setReason("");
      setShowReport(false);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy("");
    }
  }

  return (
    <div className="card p-5">
      <div className="flex flex-wrap gap-2">
        <button
          type="button" aria-pressed={voted} disabled={!!busy} onClick={toggleVote}
          className={voted ? "btn !py-2" : "btn2 !py-2"}
        >
          {busy === "vote" && <Spinner className="h-4 w-4" />}
          👍 {t.actions.helpful}{typeof helpfulCount === "number" ? ` (${num(helpfulCount)})` : ""}
        </button>
        <button type="button" className="btn2 !py-2" onClick={() => setShowReport(!showReport)} aria-expanded={showReport}>
          🚩 {t.actions.report}
        </button>
      </div>
      {showReport && (
        <form className="flex flex-col sm:flex-row gap-2 mt-4" onSubmit={sendReport}>
          <label className="sr-only" htmlFor="report-reason">{t.x.reportReasonPlaceholder}</label>
          <input
            id="report-reason" className="input" placeholder={t.x.reportReasonPlaceholder}
            value={reason} onChange={(e) => setReason(e.target.value)} required maxLength={300}
          />
          <button className="btn !py-2 whitespace-nowrap" disabled={busy === "report"}>
            {busy === "report" && <Spinner className="h-4 w-4" />}{t.x.sendReport}
          </button>
        </form>
      )}
    </div>
  );
}
