"use client";
import AdminShell from "@/components/AdminShell";
import { AdminState, fmtDate, useAdminData } from "@/components/AdminData";
import { getAdminContactMessages, getAdminSettings } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";

// Admin settings: what is configured on the server (booleans only,
// env names only — secret values are never shown) + contact messages.
export default function Page() {
  const { lang, t } = useLanguage();
  const settings = useAdminData(getAdminSettings);
  const messages = useAdminData(getAdminContactMessages);
  const entries = Object.entries(settings.data?.settings || {});

  return (
    <AdminShell title={t.admin.settingsTitle}>
      <p className="text-slate-600 text-sm">{t.x.settingsNote}</p>
      <AdminState loading={settings.loading} error={settings.error} empty={!entries.length} emptyText={t.x.noDataYet} onRetry={settings.reload}>
        <div className="card overflow-x-auto mt-4">
          <table className="w-full text-sm">
            <tbody>
              {entries.map(([key, value]) => (
                <tr key={key} className="border-b last:border-0">
                  <td className="p-4 font-mono font-semibold">{key}</td>
                  <td className="p-4">
                    <span className={`text-xs px-3 py-1 rounded-full ${value ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"}`}>
                      {value ? `✅ ${t.x.configured}` : t.x.notConfigured}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </AdminState>

      <h2 className="text-2xl font-extrabold mt-10">{t.x.contactMessages}</h2>
      <div className="mt-4">
        <AdminState
          loading={messages.loading} error={messages.error}
          empty={!messages.data?.length} emptyText={t.x.noContactMessages} onRetry={messages.reload}
        >
          <div className="space-y-3">
            {(messages.data || []).map((m) => (
              <div key={m._id} className="card p-5">
                <p className="font-bold">{m.subject || "—"}</p>
                <p className="text-sm text-slate-500 mt-1">
                  {m.name} · {m.email} · {fmtDate(m.createdAt, lang)}
                </p>
                <p className="text-slate-700 text-sm mt-2 whitespace-pre-wrap">{m.message}</p>
              </div>
            ))}
          </div>
        </AdminState>
      </div>
    </AdminShell>
  );
}
