"use client";
import AdminShell from "@/components/AdminShell";
import { AdminState, adminAction, fmtDate, useAdminData } from "@/components/AdminData";
import { deleteAdminProblem, getAdminProblems } from "@/lib/api";

export default function Page() {
  const { data, error, loading, reload } = useAdminData(getAdminProblems);
  const problems = data?.problems || [];
  return (
    <AdminShell title="Problems">
      <AdminState loading={loading} error={error} empty={!problems.length} emptyText="No problems yet. Posted problems will appear here for moderation.">
        <div className="space-y-3">
          {problems.map((p) => (
            <div key={p._id} className="card p-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-bold">{p.title}</p>
                <p className="text-sm text-slate-500 mt-1">{p.category} · {p.country || "—"} · {p.status || "open"} · {fmtDate(p.createdAt)}</p>
              </div>
              <button className="btn2 !py-1.5 !text-red-600 !border-red-200"
                onClick={() => { if (confirm("Delete this problem?")) adminAction(() => deleteAdminProblem(p._id), "Problem deleted.", reload); }}>
                Delete
              </button>
            </div>
          ))}
        </div>
      </AdminState>
    </AdminShell>
  );
}
