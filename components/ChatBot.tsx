"use client";

// SolveAtlas AI Assistant
// ------------------------
// The chatbot asks the server (POST /api/ai/chat). If AI_API_KEY is set
// in the server .env, a real AI answers. Without a key, the server sends
// labelled ready-made answers. If the server is off, the ready-made
// answers below are used so the chat still works.
// The API key is never in this frontend code.

import { useEffect, useRef, useState } from "react";
import { FiMessageCircle, FiSend, FiTrash2, FiX } from "react-icons/fi";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n";
import { askAiChat } from "@/lib/api";
import { Spinner } from "@/components/Loading";

// Quick questions + welcome message come from lib/i18n.tsx (EN / বাংলা)


// Language detect: Bangla script -> bn, Roman Bangla -> roman, else English.
const ROMAN_BANGLA = ["kivabe","korbo","kori","koro","hobe","ache","nai","keno","diye","theke","chaile","jante","bolo","daw","hoi","hocche","lagbe","parbo","dhonnobad","salam","assalamu","valo","bhalo","ekhon","tarpor","prothome","ami","tumi","amar","tomar","korte","chao","khujcho","jiggasa","bujhi","taka","koto","kothai","somosya","somadhan","post korbo","bhule","gechi","khujchi","porashonay","chakri","somosya","hoise","korecho","chaile"];
function detectLang(message: string): "bn" | "roman" | "en" {
  if (/[\u0980-\u09FF]/.test(message)) return "bn";
  const text = " " + message.toLowerCase() + " ";
  if (ROMAN_BANGLA.some((w) => text.includes(" " + w) || text.includes(w + " "))) return "roman";
  return "en";
}
const ANSWERS: Record<string, Record<string, string>> = {
  "bn": {
    "category": "ক্যাটাগরি আছে: প্রযুক্তি, শিক্ষা, বাসাবাড়ি, ব্যবসা, দৈনন্দিন জীবন, ভ্রমণ, সফটওয়্যার আর ইন্টারনেট।",
    "expert": "বিশেষজ্ঞ হলেন বিশ্বস্ত অবদানকারী, যাদের সমাধান অনেক মানুষের কাজে লেগেছে। তাদের প্রোফাইল বিশেষজ্ঞ পেজে পাবেন।",
    "fallback": "আমি এখন তৈরি উত্তরের মোডে আছি। Wi-Fi, কম্পিউটার slow, password, payment, পড়াশোনা, চাকরি, লগইন বা সমস্যা পোস্ট নিয়ে জিজ্ঞাসা করুন — অথবা সমস্যাটা লিখুন, summary সাজিয়ে দেব।",
    "greeting": "আসসালামু আলাইকুম! আমি আপনাকে সাহায্য করতে পারি। Wi-Fi, কম্পিউটার slow, password, payment, পড়াশোনা, চাকরি — কোনটা নিয়ে সমস্যা?",
    "job": "চাকরি খুঁজতে: ১) সৎ CV বানান, যা পারেন শুধু তাই লিখুন ২) নিজের কাজের live link যোগ করুন ৩) প্রতিদিন অল্প করে আবেদন করুন ৪) Interview-এর সাধারণ প্রশ্ন practice করুন।\nকোন ধরনের চাকরি চান বলুন।",
    "login": "লগইন করতে উপরে 'লগইন' ক্লিক করুন। অ্যাকাউন্ট না থাকলে রেজিস্টার করুন, Google দিয়েও লগইন করা যাবে।\nPassword ভুলে গেলে আমাকে বলুন, ধাপ বলে দেব।",
    "password": "Password সমস্যা হলে: ১) Caps Lock বন্ধ আছে কিনা দেখুন ২) 'Forgot password' থেকে ইমেইলে reset link নিন ৩) নতুন password অন্তত ৮ অক্ষরের দিন, কারো সাথে শেয়ার করবেন না।\nReset ইমেইল না এলে spam ফোল্ডার দেখুন।",
    "payment": "Payment নিয়ে সাবধান: ১) কাউকে OTP/PIN দেবেন না ২) টাকা পাঠানোর আগে নাম-নম্বর মিলিয়ে নিন ৩) সমস্যা হলে ব্যাংক/সেবার official নম্বরে ফোন করুন, অচেনা লিংকে ক্লিক করবেন না।\nঠিক কী হয়েছে লিখুন, summary সাজিয়ে দেব যাতে সাপোর্টে বলতে পারেন।",
    "post": "সমস্যা পোস্ট করতে: ১) লগইন করুন ২) উপরে 'সমস্যা শেয়ার করুন' ক্লিক করুন ৩) শিরোনাম, বিস্তারিত, ক্যাটাগরি, দেশ দিয়ে সাবমিট করুন।\nশিরোনাম সাজাতে সাহায্য চাইলে সমস্যাটা এখানে লিখুন, আমি summary বানিয়ে দেব।",
    "price": "SolveAtlas এখন ফ্রি। সমস্যা পোস্ট আর সমাধান দিতে কোনো টাকা লাগবে না।",
    "slow": "কম্পিউটার slow হলে: ১) অপ্রয়োজনীয় app বন্ধ করুন ২) Startup app কমান (Task Manager > Startup) ৩) Disk-এ জায়গা খালি করুন ৪) Restart দিন ৫) Antivirus scan করুন।\nকোনটা করেছেন বলুন, পরের ধাপ বলব।",
    "solution": "সমাধান দিতে: 'সমস্যা দেখুন' পেজে একটি সমস্যা খুলুন, নিচের বক্সে ধাপে ধাপে সমাধান লিখুন। কত সময়/টাকা লাগতে পারে জানলে সেটাও লিখুন।",
    "study": "পড়াশোনায় ভালো করতে: ১) প্রতিদিন নির্দিষ্ট সময়ে অল্প অল্প পড়ুন ২) কঠিন বিষয় আগে, সহজ পরে ৩) পড়ার পর নিজে নিজে প্রশ্ন করে যাচাই করুন ৪) মোবাইল দূরে রাখুন।\nকোন বিষয়ে সমস্যা বলুন, plan সাজিয়ে দেব।",
    "summaryAsk": "অবশ্যই! আপনার সমস্যাটা ২-৩ লাইনে লিখুন — কী হয়েছে, কবে থেকে, কী কী চেষ্টা করেছেন। আমি পোস্ট করার মতো শিরোনাম আর summary সাজিয়ে দেব।",
    "thanks": "স্বাগতম! আরো কিছু জানতে চাইলে জিজ্ঞাসা করুন।",
    "wifi": "Wi-Fi সমস্যা হলে ধাপে ধাপে করুন: ১) Router বন্ধ করে ৩০ সেকেন্ড পর চালু করুন ২) মোবাইল/কম্পিউটারে Wi-Fi off-on করুন ৩) Router-এর কাছে গিয়ে test করুন ৪) তবু না হলে internet provider-কে ফোন করুন।\nকোন ধাপে আটকালেন বলুন।"
  },
  "en": {
    "category": "Categories: Technology, Education, Home, Business, Daily Life, Travel, Software and Internet.",
    "expert": "Experts are trusted contributors whose solutions helped many people. Find them on the Experts page.",
    "fallback": "I am in ready-answer mode. Ask about Wi-Fi, a slow computer, password, payment, study, jobs, login or posting a problem — or write your problem and I will summarise it.",
    "greeting": "Hello! I can help with Wi-Fi, a slow computer, password, payment, study, jobs and more. What is your problem?",
    "job": "Job hunting: 1) Make an honest CV, only skills you really have 2) Add live links to your work 3) Apply a little every day 4) Practice common interview questions.\nWhat kind of job are you looking for?",
    "login": "Click 'Login' at the top. No account yet? Register with email or use Google login.\nForgot your password? Tell me and I will guide you.",
    "password": "Password trouble: 1) Check Caps Lock is off 2) Use 'Forgot password' to get a reset link by email 3) Set a new password of 8+ characters and never share it.\nNo reset email? Check the spam folder.",
    "payment": "Stay safe with payments: 1) Never share OTP/PIN 2) Check name and number before sending money 3) If something went wrong, call the bank/service on its official number, never click unknown links.\nWrite what happened and I will prepare a summary for support.",
    "post": "To post a problem: 1) Log in 2) Click 'Share a Problem' 3) Add title, details, category and country, then submit.\nWant help with the title? Write your problem here and I will make a summary.",
    "price": "SolveAtlas is free right now. Posting problems and giving solutions costs nothing.",
    "slow": "Slow computer: 1) Close unused apps 2) Reduce startup apps (Task Manager > Startup) 3) Free up disk space 4) Restart 5) Run an antivirus scan.\nTell me what you tried and I will suggest the next step.",
    "solution": "To give a solution: open a problem from Explore and write step-by-step instructions in the box below. Add time/cost if you know it.",
    "study": "Study better: 1) Study a little every day at a fixed time 2) Hard topics first, easy later 3) Test yourself after reading 4) Keep your phone away.\nTell me the subject and I will help plan.",
    "summaryAsk": "Of course! Write your problem in 2-3 lines — what happened, since when, and what you already tried. I will prepare a title and summary ready to post.",
    "thanks": "You are welcome! Ask me anything else.",
    "wifi": "Wi-Fi trouble, step by step: 1) Turn the router off, wait 30 seconds, turn it on 2) Toggle Wi-Fi off/on on your device 3) Test near the router 4) Still failing? Call your internet provider.\nTell me which step you reached."
  },
  "roman": {
    "category": "Category ache: Technology, Education, Home, Business, Daily Life, Travel, Software ar Internet.",
    "expert": "Expert holo trusted contributor, jader solution onek manush er kaje legeche. Profile Experts page a paba.",
    "fallback": "Ami ekhon ready answer mode a achi. Wi-Fi, computer slow, password, payment, porashona, chakri, login ba problem post niye jiggasa koro — othoba problem ta lekho, summary sajiye dibo.",
    "greeting": "Assalamu alaikum! Ami help korte pari. Wi-Fi, computer slow, password, payment, porashona, chakri — kon ta niye somosya?",
    "job": "Chakri khujte: 1) sot CV banou, ja paro sudhu tai lekho 2) nijer kajer live link jog koro 3) protidin olpo kore abedon koro 4) Interview er sadharon prosno practice koro.\nKon dhoroner chakri chao bolo.",
    "login": "Login korte upore 'Login' click koro. Account na thakle Register koro, Google diyeo login hobe.\nPassword bhule gele bolo, step bole dibo.",
    "password": "Password somosya hole: 1) Caps Lock off ache kina dekho 2) 'Forgot password' theke email a reset link nao 3) notun password kompokkhe 8 character daw, karo sathe share koro na.\nReset email na asle spam folder dekho.",
    "payment": "Payment niye sabdhan: 1) kauke OTP/PIN dio na 2) taka pathanor age naam-number miliye nao 3) somosya hole bank/sebar official number a phone koro, ochena link a click koro na.\nThik ki hoise lekho, summary sajiye dibo jate support a bolte paro.",
    "post": "Problem post korte: 1) Login koro 2) upore 'Share a Problem' click koro 3) title, details, category, country diye submit koro.\nTitle sajate help chaile problem ta ekhane lekho, ami summary baniye dibo.",
    "price": "SolveAtlas ekhon free. Problem post ar solution deya te kono taka lagbe na.",
    "slow": "Computer slow hole: 1) oproyojonio app bondho koro 2) Startup app komao (Task Manager > Startup) 3) Disk a jayga khali koro 4) Restart daw 5) Antivirus scan koro.\nKon ta korecho bolo, porer step bolbo.",
    "solution": "Solution dite: Explore page a ekta problem kholo, niche box a step by step solution lekho. Somoy/taka lagle setao lekho.",
    "study": "Porashonay bhalo korte: 1) protidin nirdisto somoye olpo olpo poro 2) kothin bisoy age, shohoj pore 3) porar por nije nije prosno kore jachai koro 4) mobile dure rakho.\nKon bisoye somosya bolo, plan sajiye dibo.",
    "summaryAsk": "Obossoi! Tomar problem ta 2-3 line a lekho — ki hoise, kobe theke, ki ki chesta korecho. Ami post korar moto title ar summary sajiye dibo.",
    "thanks": "Welcome! Aro kichu jante chaile jiggasa koro.",
    "wifi": "Wi-Fi somosya hole step by step koro: 1) Router off kore 30 second por on koro 2) mobile/computer a Wi-Fi off-on koro 3) Router er kache giye test koro 4) tobu na hole internet provider ke phone koro.\nKon step a atkaila bolo."
  }
};
const SUGGESTIONS: Record<string, Record<string, string[]>> = {
  "bn": {
    "category": [
      "সমস্যা পোস্ট করব কীভাবে?",
      "Wi-Fi সমস্যা"
    ],
    "expert": [
      "সমাধান দেব কীভাবে?",
      "সমস্যা পোস্ট করব কীভাবে?"
    ],
    "fallback": [
      "Wi-Fi সমস্যা",
      "কম্পিউটার slow",
      "সমস্যার summary বানাও"
    ],
    "greeting": [
      "Wi-Fi সমস্যা",
      "কম্পিউটার slow",
      "সমস্যার summary বানাও"
    ],
    "job": [
      "পড়াশোনায় সমস্যা",
      "সমস্যার summary বানাও"
    ],
    "login": [
      "Password ভুলে গেছি",
      "সমস্যা পোস্ট করব কীভাবে?"
    ],
    "password": [
      "লগইন সমস্যা",
      "সমস্যার summary বানাও"
    ],
    "payment": [
      "সমস্যার summary বানাও",
      "সমস্যা পোস্ট করব কীভাবে?"
    ],
    "post": [
      "সমস্যার summary বানাও",
      "লগইন সমস্যা",
      "কী কী ক্যাটাগরি আছে?"
    ],
    "price": [
      "সমস্যা পোস্ট করব কীভাবে?",
      "লগইন সমস্যা"
    ],
    "slow": [
      "Wi-Fi সমস্যা",
      "সমস্যার summary বানাও"
    ],
    "solution": [
      "সমস্যা পোস্ট করব কীভাবে?",
      "কী কী ক্যাটাগরি আছে?"
    ],
    "study": [
      "চাকরি খুঁজছি",
      "সমস্যার summary বানাও"
    ],
    "summary": [
      "সমস্যা পোস্ট করব কীভাবে?",
      "লগইন সমস্যা"
    ],
    "thanks": [
      "Wi-Fi সমস্যা",
      "সমস্যার summary বানাও"
    ],
    "wifi": [
      "কম্পিউটার slow",
      "সমস্যার summary বানাও",
      "সমস্যা পোস্ট করব কীভাবে?"
    ]
  },
  "en": {
    "category": [
      "How do I post a problem?",
      "Wi-Fi problem"
    ],
    "expert": [
      "How do I give a solution?",
      "How do I post a problem?"
    ],
    "fallback": [
      "Wi-Fi problem",
      "Computer is slow",
      "Make a problem summary"
    ],
    "greeting": [
      "Wi-Fi problem",
      "Computer is slow",
      "Make a problem summary"
    ],
    "job": [
      "Study problem",
      "Make a problem summary"
    ],
    "login": [
      "I forgot my password",
      "How do I post a problem?"
    ],
    "password": [
      "Login problem",
      "Make a problem summary"
    ],
    "payment": [
      "Make a problem summary",
      "How do I post a problem?"
    ],
    "post": [
      "Make a problem summary",
      "Login problem",
      "What categories are there?"
    ],
    "price": [
      "How do I post a problem?",
      "Login problem"
    ],
    "slow": [
      "Wi-Fi problem",
      "Make a problem summary"
    ],
    "solution": [
      "How do I post a problem?",
      "What categories are there?"
    ],
    "study": [
      "I am looking for a job",
      "Make a problem summary"
    ],
    "summary": [
      "How do I post a problem?",
      "Login problem"
    ],
    "thanks": [
      "Wi-Fi problem",
      "Make a problem summary"
    ],
    "wifi": [
      "Computer is slow",
      "Make a problem summary",
      "How do I post a problem?"
    ]
  },
  "roman": {
    "category": [
      "Problem post korbo kivabe?",
      "Wi-Fi somosya"
    ],
    "expert": [
      "Solution dibo kivabe?",
      "Problem post korbo kivabe?"
    ],
    "fallback": [
      "Wi-Fi somosya",
      "Computer slow",
      "Problem er summary banou"
    ],
    "greeting": [
      "Wi-Fi somosya",
      "Computer slow",
      "Problem er summary banou"
    ],
    "job": [
      "Porashonay somosya",
      "Problem er summary banou"
    ],
    "login": [
      "Password bhule gechi",
      "Problem post korbo kivabe?"
    ],
    "password": [
      "Login somosya",
      "Problem er summary banou"
    ],
    "payment": [
      "Problem er summary banou",
      "Problem post korbo kivabe?"
    ],
    "post": [
      "Problem er summary banou",
      "Login somosya",
      "Ki ki category ache?"
    ],
    "price": [
      "Problem post korbo kivabe?",
      "Login somosya"
    ],
    "slow": [
      "Wi-Fi somosya",
      "Problem er summary banou"
    ],
    "solution": [
      "Problem post korbo kivabe?",
      "Ki ki category ache?"
    ],
    "study": [
      "Chakri khujchi",
      "Problem er summary banou"
    ],
    "summary": [
      "Problem post korbo kivabe?",
      "Login somosya"
    ],
    "thanks": [
      "Wi-Fi somosya",
      "Problem er summary banou"
    ],
    "wifi": [
      "Computer slow",
      "Problem er summary banou",
      "Problem post korbo kivabe?"
    ]
  }
};
function topicOf(text: string): string {
  if (/(summary|সারাংশ|sajiye|sajao|সাজিয়ে|সাজাও)/.test(text)) return "summary";
  if (/(password|পাসওয়ার্ড|forgot|bhule|ভুলে গেছি)/.test(text)) return "password";
  if (/(wifi|wi-fi|internet|ইন্টারনেট|ওয়াইফাই|router)/.test(text)) return "wifi";
  if (/(slow|স্লো|hang|freeze)/.test(text)) return "slow";
  if (/(payment|bkash|nagad|পেমেন্ট|otp|bank|ব্যাংক)/.test(text)) return "payment";
  if (/(study|porashona|পড়াশোনা|exam|পরীক্ষা|porikkha)/.test(text)) return "study";
  if (/(job|chakri|চাকরি|interview|ইন্টারভিউ)/.test(text)) return "job";
  if (/(login|register|sign up|লগইন|রেজিস্টার)/.test(text)) return "login";
  if (/(solution|answer|সমাধান|somadhan|দেব কীভাবে|dibo kivabe)/.test(text)) return "solution";
  if (/(category|categories|ক্যাটাগরি)/.test(text)) return "category";
  if (/(expert|বিশেষজ্ঞ|এক্সপার্ট)/.test(text)) return "expert";
  if (/(price|cost|free|টাকা|taka|koto)/.test(text)) return "price";
  if (/(thank|ধন্যবাদ|dhonnobad)/.test(text)) return "thanks";
  if (/(post|share|problem|সমস্যা|পোস্ট|somosya)/.test(text)) return "post";
  if (/(hello|hi|salam|সালাম|আসসালামু)/.test(text)) return "greeting";
  return "fallback";
}
// Problem summary help: turn a longer description into a post-ready summary.
function summarise(message: string, lang: "bn" | "roman" | "en"): string {
  const clean = message.trim();
  const first = clean.split(/[.!?।\n]/)[0].trim();
  const title = first.length > 70 ? first.slice(0, 70) + "…" : first;
  const t = clean.toLowerCase();
  const cat = /(wifi|internet|router)/.test(t) ? "Internet" : /(study|exam|পড়া|পরীক্ষা)/.test(t) ? "Education" : /(job|চাকরি|chakri)/.test(t) ? "Daily Life" : "Technology";
  if (lang === "bn") return "আপনার সমস্যার summary:\nশিরোনাম: " + title + "\nবিস্তারিত: " + clean + "\nসাজানো ক্যাটাগরি: " + cat + "\nপোস্ট করার সময় 'কী কী চেষ্টা করেছেন' ঘরে আপনার চেষ্টাগুলো লিখুন।";
  if (lang === "roman") return "Tomar problem er summary:\nTitle: " + title + "\nDetails: " + clean + "\nSuggested category: " + cat + "\nPost korar somoy 'ki ki chesta korecho' ghore tomar chestagula lekho.";
  return "Your problem summary:\nTitle: " + title + "\nDetails: " + clean + "\nSuggested category: " + cat + "\nWhen posting, add what you already tried.";
}
function readyAnswer(message: string): { reply: string; suggestions: string[] } {
  const lang = detectLang(message);
  const topic = topicOf(message.toLowerCase());
  let reply;
  if (topic === "summary") {
    const rest = message.replace(/.*(summary|সারাংশ|sajiye|sajao|সাজিয়ে|সাজাও)[:\-]?/i, "").trim();
    reply = rest.length >= 25 ? summarise(rest, lang) : ANSWERS[lang].summaryAsk;
  } else if (topic === "fallback" && message.trim().length >= 90) {
    reply = summarise(message, lang); // long description -> summary help
  } else {
    reply = ANSWERS[lang][topic];
  }
  return { reply, suggestions: SUGGESTIONS[lang][topic] || SUGGESTIONS[lang].fallback };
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
  interface ChatMessage {
    from: "user" | "bot"; text: string; label?: string; suggestions?: string[];
    similarProblems?: { _id: string; title: string; category?: string }[];
    followUpQuestion?: string;
  }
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
      // Send recent history so follow-up questions keep context.
      const history = messages.slice(-10).map((m) => ({
        role: m.from === "user" ? "user" : "assistant",
        content: m.text,
      }));
      const answer = await askAiChat(cleanText, history);
      setMessages((old) => [...old, {
        from: "bot", text: answer.reply, label: answer.label, suggestions: answer.suggestions,
        similarProblems: answer.similarProblems, followUpQuestion: answer.followUpQuestion,
      }]);
    } catch {
      // Server off: use the ready-made answers in this file.
      const ready = readyAnswer(cleanText);
      setMessages((old) => [
        ...old,
        { from: "bot", text: ready.reply, label: readyLabel(cleanText), suggestions: ready.suggestions },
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
            <div className="flex items-center gap-1">
            {messages.length > 0 && (
              <button
                onClick={() => { setMessages([]); setInput(""); }}
                aria-label={t.chat.clearLabel}
                title={t.chat.clearLabel}
                className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 hover:text-red-600"
              >
                <FiTrash2 size={18} />
              </button>
            )}
            <button
              onClick={() => setOpen(false)}
              aria-label={t.chat.closeLabel}
              className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 hover:text-slate-900"
            >
              <FiX size={20} />
            </button>
            </div>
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
                  <span className="whitespace-pre-line">{msg.text}</span>
                  {msg.followUpQuestion && (
                    <span className="mt-2 block text-sm font-semibold text-teal-800">
                      {msg.followUpQuestion}
                    </span>
                  )}
                  {!!msg.similarProblems?.length && (
                    <span className="mt-2 block">
                      <span className="block text-[11px] font-bold text-slate-500">{t.x.similarProblems}</span>
                      {msg.similarProblems.map((p) => (
                        <Link
                          key={p._id} href={`/problems/${p._id}`}
                          className="mt-1 block rounded-lg border border-teal-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-teal-700 hover:bg-teal-50"
                        >
                          {p.title}{p.category ? ` · ${p.category}` : ""}
                        </Link>
                      ))}
                    </span>
                  )}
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
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-slate-200 bg-slate-50 px-3.5 py-3" aria-label={t.chat.typing}>
                  <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500 [animation-delay:0ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500 [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500 [animation-delay:300ms]" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick questions */}
          <div className="flex flex-wrap gap-2 px-4 pb-3">
            {([...messages].reverse().find((m) => m.from === "bot" && m.suggestions?.length)?.suggestions ?? t.chat.quick).map((question) => (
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
              disabled={typing}
              aria-busy={typing}
              aria-label={t.chat.sendLabel}
              className="shrink-0 rounded-xl bg-teal-600 px-3.5 text-white hover:bg-teal-500 disabled:opacity-60"
            >
              {typing ? <Spinner className="h-[18px] w-[18px]" /> : <FiSend size={18} />}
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
