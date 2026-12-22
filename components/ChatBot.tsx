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


// Language detect: Bangla script -> bn, Roman Bangla -> roman, else English.
const ROMAN_BANGLA = ["kivabe","korbo","kori","koro","hobe","ache","nai","keno","diye","theke","chaile","jante","bolo","daw","hoi","hocche","lagbe","parbo","dhonnobad","salam","assalamu","valo","bhalo","ekhon","tarpor","prothome","ami","tumi","amar","tomar","korte","chao","khujcho","jiggasa","bujhi","taka","koto","kothai","somosya","somadhan","post korbo"];
function detectLang(message: string): "bn" | "roman" | "en" {
  if (/[\u0980-\u09FF]/.test(message)) return "bn";
  const text = " " + message.toLowerCase() + " ";
  if (ROMAN_BANGLA.some((w) => text.includes(" " + w) || text.includes(w + " "))) return "roman";
  return "en";
}
const ANSWERS = {
  bn: {
    greeting: "আসসালামু আলাইকুম! আমি আপনাকে সাহায্য করতে পারি। সমস্যা পোস্ট করতে চান, নাকি সমাধান খুঁজছেন?",
    post: "সমস্যা পোস্ট করতে: প্রথমে লগইন করুন, তারপর উপরে 'সমস্যা শেয়ার করুন' বাটনে ক্লিক করুন। শিরোনাম, বিস্তারিত, ক্যাটাগরি আর দেশ দিয়ে সাবমিট করুন।",
    solution: "সমাধান দিতে: 'সমস্যা দেখুন' পেজে গিয়ে একটি সমস্যা খুলুন, নিচে সমাধান লেখার বক্স পাবেন। ধাপে ধাপে লিখলে অন্যের বুঝতে সহজ হবে।",
    login: "লগইন করতে উপরে 'লগইন' বাটনে ক্লিক করুন। অ্যাকাউন্ট না থাকলে রেজিস্টার পেজ থেকে ইমেইল দিয়ে অ্যাকাউন্ট খুলুন, Google দিয়েও লগইন করা যাবে।",
    category: "ক্যাটাগরি আছে: প্রযুক্তি, শিক্ষা, বাসাবাড়ি, ব্যবসা, দৈনন্দিন জীবন, ভ্রমণ, সফটওয়্যার আর ইন্টারনেট। ক্যাটাগরি পেজে সব দেখা যাবে।",
    expert: "বিশেষজ্ঞ হলেন বিশ্বস্ত অবদানকারী, যাদের সমাধান অনেক মানুষের কাজে লেগেছে। তাদের প্রোফাইল বিশেষজ্ঞ পেজে পাবেন।",
    price: "SolveAtlas এখন ফ্রি। সমস্যা পোস্ট আর সমাধান দিতে কোনো টাকা লাগবে না।",
    thanks: "স্বাগতম! আরো কিছু জানতে চাইলে জিজ্ঞাসা করুন।",
    fallback: "আমি এখন তৈরি উত্তরের মোডে আছি, তাই সব বুঝি না। সমস্যা পোস্ট, সমাধান, লগইন বা ক্যাটাগরি নিয়ে জিজ্ঞাসা করুন।",
  },
  roman: {
    greeting: "Assalamu alaikum! Ami tomake help korte pari. Problem post korte chao, naki solution khujcho?",
    post: "Problem post korte: prothome Login koro, tarpor upore 'Share a Problem' button a click koro. Title, details, category ar country diye submit koro.",
    solution: "Solution dite: Explore page a giye ekta problem kholo, niche solution lekhar box paba. Step by step likhle onner bujhte shohoj hobe.",
    login: "Login korte upore 'Login' button a click koro. Account na thakle Register page theke email diye account khulo, Google diyeo login kora jabe.",
    category: "Category ache: Technology, Education, Home, Business, Daily Life, Travel, Software ar Internet. Categories page a sob dekha jabe.",
    expert: "Expert holo trusted contributor, jader solution onek manush er kaje legeche. Expert der profile Experts page a paba.",
    price: "SolveAtlas ekhon free. Problem post ar solution deya te kono taka lagbe na.",
    thanks: "Welcome! Aro kichu jante chaile jiggasa koro.",
    fallback: "Ami ekhon ready answer mode a achi, tai sob bujhi na. Problem post, solution, login ba category niye jiggasa koro.",
  },
  en: {
    greeting: "Hello! I can help you. Do you want to post a problem, or are you looking for a solution?",
    post: "To post a problem: log in, click 'Share a Problem' at the top, then fill in the title, details, category and country and submit.",
    solution: "To give a solution: open a problem from the Explore page and write your step-by-step solution in the box below it.",
    login: "Click 'Login' at the top. No account yet? Register with email, or use Google login.",
    category: "Categories: Technology, Education, Home, Business, Daily Life, Travel, Software and Internet. See them all on the Categories page.",
    expert: "Experts are trusted contributors whose solutions helped many people. You can find their profiles on the Experts page.",
    price: "SolveAtlas is free to use right now. Posting problems and giving solutions costs nothing.",
    thanks: "You are welcome! Ask me anything else.",
    fallback: "I am in ready-answer mode, so I do not understand everything yet. Please ask about posting a problem, solutions, login or categories.",
  },
};
function topicOf(text: string): keyof typeof ANSWERS.en {
  if (/(login|register|sign up|লগইন|রেজিস্টার)/.test(text)) return "login";
  if (/(solution|answer|সমাধান|somadhan)/.test(text)) return "solution";
  if (/(category|categories|ক্যাটাগরি)/.test(text)) return "category";
  if (/(expert|বিশেষজ্ঞ|এক্সপার্ট)/.test(text)) return "expert";
  if (/(price|cost|free|টাকা|taka|koto)/.test(text)) return "price";
  if (/(thank|ধন্যবাদ|dhonnobad)/.test(text)) return "thanks";
  if (/(post|share|problem|সমস্যা|পোস্ট|somosya)/.test(text)) return "post";
  if (/(hello|hi|salam|সালাম|আসসালামু)/.test(text)) return "greeting";
  return "fallback";
}

function getReply(message: string): string {
  const lang = detectLang(message);
  return ANSWERS[lang][topicOf(message.toLowerCase())];
}
function readyLabel(message: string): string {
  const lang = detectLang(message);
  if (lang === "bn") return "তৈরি উত্তর — সার্ভার বন্ধ আছে";
  if (lang === "roman") return "Ready answer — server off ache";
  return "Ready answer — server off";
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
        { from: "bot", text: getReply(cleanText), label: readyLabel(cleanText) },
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
