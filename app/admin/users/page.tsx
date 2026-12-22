"use client";
import { useEffect, useState } from "react";
import AdminShell from "@/components/AdminShell";
import { AdminState, adminAction, fmtDate, useAdminData } from "@/components/AdminData";
import { getAdminUsers, updateAdminUser } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";

// Admin users: search, role, expert mark, disable/enable.
const ROLES = ["user", "moderator", "expert", "admin"];
export default function Page() {
  const { lang, t } = useLanguage();
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const { data, error, loading, reload } = useAdminData(() => getAdminUsers(query));
  const users = data?.users || [];

  // Debounce the search box, then reload from the server.
  useEffect(() => {
    const id = setTimeout(() => setQuery(search.trim()), 400);
    return () => clearTimeout(id);
  }, [search]);
  useEffect(() => { reload(); }, [query]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <AdminShell title={t.admin.users}>
      <div className="mb-4 max-w-md">
        <label className="sr-only" htmlFor="admin-user-search">{t.x.adminSearchUsers}</label>
        <input
          id="admin-user-search" className="input" placeholder={t.x.adminSearchUsers}
          value={search} onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <AdminState loading={loading} error={error} empty={!users.length} emptyText={t.admin.usersEmpty} onRetry={reload}>
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b">
                <th className="p-4">{t.admin.name}</th>
                <th className="p-4">{t.admin.email}</th>
                <th className="p-4">{t.admin.joined}</th>
                <th className="p-4">{t.admin.role}</th>
                <th className="p-4">{t.x.expertToggle}</th>
                <th className="p-4">{t.x.disableToggle}</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-b last:border-0">
                  <td className="p-4 font-semibold">{u.name || "—"}</td>
                  <td className="p-4 text-slate-600">{u.email}</td>
                  <td className="p-4 text-slate-500">{fmtDate(u.createdAt, lang)}</td>
                  <td className="p-4">
                    <label className="sr-only" htmlFor={`role-${u._id}`}>{t.admin.role}</label>
                    <select
                      id={`role-${u._id}`} className="input !w-auto !py-1.5" value={u.role}
                      onChange={(e) => adminAction(() => updateAdminUser(u._id!, { role: e.target.value }), t.x.userUpdated, reload)}
                    >
                      {ROLES.map((r) => <option key={r} value={r}>{(t.admin.roles as Record<string, string>)[r]}</option>)}
                    </select>
                  </td>
                  <td className="p-4">
                    <input
                      type="checkbox" checked={!!u.isExpert} aria-label={`${t.x.expertToggle}: ${u.name || u.email}`}
                      className="accent-teal-600 w-5 h-5 cursor-pointer"
                      onChange={(e) => adminAction(() => updateAdminUser(u._id!, { isExpert: e.target.checked }), t.x.userUpdated, reload)}
                    />
                  </td>
                  <td className="p-4">
                    <input
                      type="checkbox" checked={!!u.disabled} aria-label={`${t.x.disableToggle}: ${u.name || u.email}`}
                      className="accent-red-600 w-5 h-5 cursor-pointer"
                      onChange={(e) => adminAction(() => updateAdminUser(u._id!, { disabled: e.target.checked }), t.x.userUpdated, reload)}
                    />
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
