"use client";
import { useState } from "react";

export default function Contact() {
  const [msg, setMsg] = useState("");
  return (
    <section className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold">Contact</h1>
      <p className="text-slate-600 mt-2">Question, idea, or report a problem with the site? Write here.</p>
      <form className="card p-6 mt-6 space-y-3" onSubmit={(e) => { e.preventDefault(); setMsg("⚠️ Contact sending will work after the server is connected. Your text is not sent yet."); }}>
        <input className="input" placeholder="Your name" required />
        <input className="input" type="email" placeholder="Your email" required />
        <textarea className="input" rows={5} placeholder="Your message..." required />
        <button className="btn w-full">Send Message</button>
        {msg && <p className="text-sm text-slate-700">{msg}</p>}
      </form>
    </section>
  );
}
