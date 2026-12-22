"use client";
import AdminShell from "@/components/AdminShell";
import { AdminState, fmtDate, useAdminData } from "@/components/AdminData";
import { getAdminSolutions } from "@/lib/api";

export default function Page() {
  const { data, error, loading } = useAdminData(getAdminSolutions);
  const solutions = data?.solutions || [];
  return (
    <AdminShell title="Solutions">
      <AdminState loading={loading} error={error} empty={!solutions.length} emptyText="No solutions yet. Submitted solutions will appear here.">
        <div className="space-y-3">
          {solutions.map((s) => (
            <div key={s._id} className="card p-5">
              <p className="font-medium">{s.description}</p>
              <p className="text-sm text-slate-500 mt-2">Status: {s.verificationStatus || "proposed"} · {fmtDate(s.createdAt)}</p>
            </div>
          ))}
        </div>
      </AdminState>
    </AdminShell>
  );
}
