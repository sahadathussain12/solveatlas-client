"use client";
import { useState } from "react";
import DashboardShell from "@/components/DashboardShell";

export default function Settings() {
  const [msg, setMsg] = useState("");
  return (
    <DashboardShell title="Settings">
      <form className="card p-6 space-y-3 max-w-xl" onSubmit={(e) => { e.preventDefault(); setMsg("⚠️ Settings saving will work after login setup is connected."); }}>
        <label className="block text-sm font-semibold">Name<input className="input mt-1" placeholder="Your name" /></label>
        <label className="block text-sm font-semibold">Country<input className="input mt-1" placeholder="Bangladesh" /></label>
        <label className="block text-sm font-semibold">Bio<textarea className="input mt-1" rows={3} placeholder="A little about you..." /></label>
        <label className="block text-sm font-semibold">Language
          <select className="input mt-1"><option>English</option><option>বাংলা (coming soon)</option></select>
        </label>
        <button className="btn">Save Settings</button>
        {msg && <p className="text-sm text-slate-700">{msg}</p>}
      </form>
    </DashboardShell>
  );
}
