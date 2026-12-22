"use client";

// SolveAtlas AI Assistant
// ------------------------
// The chatbot asks the server (POST /api/ai/chat). If AI_API_KEY is set
// in the server .env, a real AI answers. Without a key, the server sends
// labelled ready-made answers. If the server is off, the ready-made
// answers below are used so the chat still works.
// The API key is never in this frontend code.

import { useEffect, useRef, useState } from "react";
import { FiMessageCircle, FiSend, FiX } from "react-icons/fi";
import { useLanguage } from "@/lib/i18n";
import { askAiChat } from "@/lib/api";

// Quick questions + welcome message come from lib/i18n.tsx (EN / বাংলা)

// Ready-made answers. The bot checks keywords in the user message.
function getReply(message: string): string {
  const text = message.toLowerCase();

  // Greeting
  if (text.includes("hello") || text.includes("hi") || text.includes("salam") || text.includes("সালাম")) {
    return "Hello! Ami tomake help korte pari. Problem post korte chao, naki solution khujcho?";
  }

  // How to post a problem
  if (
    !text.includes("login") &&
    !text.includes("লগইন") &&
    (text.includes("post") ||
    text.includes("share") ||
    text.includes("problem") ||
    text.includes("সমস্যা") ||
    text.includes("পোস্ট"))
  ) {
    return "Problem post korte: prothome Login koro, tarpor upore 'Share a Problem' button a click koro. Title, details, category ar country diye submit koro. / To post a problem: log in, click 'Share a Problem', then fill in the title, details, category and country.";
  }

  // How to give a solution
  if (text.includes("solution") || text.includes("সমাধান") || text.includes("answer")) {
    return "Solution dite: Explore page a giye ekta problem kholo, niche solution lekhar box paba. Step by step likhle onner bujhte shohoj hobe. / To give a solution: open a problem from the Explore page and write your step-by-step solution below it.";
  }

  // Login / register help
  if (
    text.includes("login") ||
    text.includes("register") ||
    text.includes("sign up") ||
    text.includes("লগইন") ||
    text.includes("রেজিস্টার")
  ) {
    return "Login korte upore 'Login' button a click koro. Account na thakle Register page theke email diye account khulo, Google diyeo login kora jabe. / Click 'Login' at the top. No account yet? Register with email, or use Google login.";
  }

  // Categories
  if (text.includes("category") || text.includes("categories") || text.includes("ক্যাটাগরি")) {
    return "Category ache: Technology, Education, Home, Business, Daily Life, Travel, Software ar Internet. Categories page a sob dekha jabe. / Categories: Technology, Education, Home, Business, Daily Life, Travel, Software and Internet.";
  }

  // Experts
  if (text.includes("expert") || text.includes("এক্সপার্ট")) {
    return "Expert holo trusted contributor, jader solution onek manush er kaje legeche. Expert der profile Experts page a paba. / Experts are trusted contributors whose solutions helped many people.";
  }

  // Price / free
  if (text.includes("price") || text.includes("cost") || text.includes("free") || text.includes("টাকা")) {
    return "SolveAtlas ekhon free. Problem post ar solution deya te kono taka lagbe na. / SolveAtlas is free to use right now.";
  }

  // Thanks
  if (text.includes("thank") || text.includes("ধন্যবাদ") || text.includes("dhonnobad")) {
    return "Welcome! Aro kichu jante chaile jiggasa koro. / You are welcome! Ask me anything else.";
  }

  // Default answer when the bot does not understand
  return "Ami ekhono demo, tai sob bujhi na. Problem post, solution, login ba category niye jiggasa koro. / I am a demo assistant. Please ask about posting a problem, solutions, login or categories.";
}

export default function ChatBot() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  interface ChatMessage { from: "user" | "bot"; text: string; label?: string; }
  const [messages, setMessages] = useState<ChatMessage[]>([]); // empty = show welcome from dictionary
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto scroll to the last message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  async function sendMessage(text: string) {
    const cleanText = text.trim();
    if (!cleanText || typing) return;

    setMessages((old) => [...old, { from: "user", text: cleanText }]);
    setInput("");
    setTyping(true);

    try {
      // Server: real AI if AI_API_KEY is set there, ready answer otherwise.
      const answer = await askAiChat(cleanText);
      setMessages((old) => [...old, { from: "bot", text: answer.reply, label: answer.label }]);
    } catch {
      // Server off: use the ready-made answers in this file.
      setMessages((old) => [
        ...old,
        { from: "bot", text: getReply(cleanText), label: "Ready answer — server off" },
      ]);
    } finally {
      setTyping(false);
    }
  }

  return (
    <>
      {/* Chat box */}
      {open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-[60] flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/20 h-[min(540px,calc(100dvh-8rem))]">
          {/* Header */}
          <div className="flex items-center justify-between bg-teal-50 px-4 py-3">
            <div>
              <p className="font-bold leading-tight">
                {t.chat.title}{" "}
                <span className="ml-1 rounded-full bg-teal-500/20 px-2 py-0.5 text-xs font-semibold text-teal-700">
                  {t.chat.demo}
                </span>
              </p>
              <p className="text-xs text-slate-600">
                {t.chat.subtitle}
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label={t.chat.closeLabel}
              className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
            >
              <FiX size={20} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {(messages.length === 0 ? [{ from: "bot" as const, text: t.chat.welcome }] : messages).map((msg, index) => (
              <div
                key={index}
                className={msg.from === "user" ? "flex justify-end" : "flex justify-start"}
              >
                <div
                  className={
                    msg.from === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-sm bg-teal-600 px-3.5 py-2.5 text-sm font-medium text-white"
                      : "max-w-[85%] rounded-2xl rounded-bl-sm bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 border border-slate-200"
                  }
                >
                  {msg.text}
                  {msg.label && (
                    <span className="mt-1.5 block text-[11px] font-semibold text-teal-700">
                      {msg.label}
                    </span>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-sm border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-600">
                  {t.chat.typing}
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick questions */}
          <div className="flex flex-wrap gap-2 px-4 pb-3">
            {t.chat.quick.map((question) => (
              <button
                key={question}
                onClick={() => sendMessage(question)}
                className="rounded-full border border-teal-500/50 px-3 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-500/10"
              >
                {question}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex gap-2 border-t border-slate-200 bg-slate-50 px-3 py-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.chat.placeholder}
              aria-label={t.chat.placeholder}
              className="input !py-2.5 text-sm"
            />
            <button
              type="submit"
              aria-label={t.chat.sendLabel}
              className="shrink-0 rounded-xl bg-teal-600 px-3.5 text-white hover:bg-teal-500"
            >
              <FiSend size={18} />
            </button>
          </form>
        </div>
      )}

      {/* Floating chat button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? t.chat.closeLabel : t.chat.openLabel}
        className="fixed bottom-5 right-4 sm:right-6 z-[60] flex items-center gap-2 rounded-full bg-teal-600 py-3 pl-4 pr-5 font-bold text-white shadow-xl shadow-teal-600/30 hover:bg-teal-500"
      >
        {open ? <FiX size={22} /> : <FiMessageCircle size={22} />}
        {t.chat.button}
      </button>
    </>
  );
}
