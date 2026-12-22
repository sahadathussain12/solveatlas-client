"use client";
import AdminShell from "@/components/AdminShell";
import { AdminState, adminAction, fmtDate, useAdminData } from "@/components/AdminData";
import { getAdminUsers, setUserRole } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";

const ROLES = ["user", "moderator", "expert", "admin"];
export default function Page() {
  const { lang, t } = useLanguage();
  const { data, error, loading, reload } = useAdminData(getAdminUsers);
  const users = data?.users || [];
  return (
    <AdminShell title={t.admin.users}>
      <AdminState loading={loading} error={error} empty={!users.length} emptyText={t.admin.usersEmpty}>
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-left text-slate-500 border-b"><th className="p-4">{t.admin.name}</th><th className="p-4">{t.admin.email}</th><th className="p-4">{t.admin.joined}</th><th className="p-4">{t.admin.role}</th></tr></thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b last:border-0">
                  <td className="p-4 font-semibold">{u.name || "—"}</td>
                  <td className="p-4 text-slate-600">{u.email}</td>
                  <td className="p-4 text-slate-500">{fmtDate(u.createdAt, lang)}</td>
                  <td className="p-4">
                    <select className="input !w-auto !py-1.5" value={u.role}
                      onChange={(e) => adminAction(() => setUserRole(u._id, e.target.value), t.admin.roleUpdated, reload)}>
                      {ROLES.map((r) => <option key={r} value={r}>{(t.admin.roles as Record<string, string>)[r]}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminState>
    </AdminShell>
  );
}
