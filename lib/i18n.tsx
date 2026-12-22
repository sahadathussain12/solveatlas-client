"use client";

// SolveAtlas language (i18n)
// --------------------------
// All main UI text lives here in two languages: English (en) and Bangla (bn).
// Components use the useLanguage() hook below to get the right text.
// The user's choice is saved in localStorage, so it stays after reload.

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Lang = "en" | "bn";
export type Translation = (typeof translations)["en"];

// The dictionary: same keys for both languages
export const translations = {
  en: {
    nav: {
      home: "Home",
      explore: "Explore",
      solutions: "Solutions",
      experts: "Experts",
      categories: "Categories",
      about: "About",
      login: "Login",
      shareProblem: "Share a Problem",
    },
    hero: {
      tagline: "Real Problems. Verified Solutions. Better World.",
      title1: "Every Problem Deserves",
      title2: "a Solution.",
      subtitle:
        "Share your challenges, discover proven solutions, and help people around the world solve real-life problems.",
      exploreBtn: "Explore Solutions",
      shareBtn: "Share a Problem",
      searchPlaceholder: "Search a problem... e.g. Wi-Fi disconnects",
      searchBtn: "Search",
    },
    sections: {
      popularCategories: "Popular Categories",
      trending: "Trending Problems",
      trendingNote: "Example cards — real problems will come from the database.",
      howItWorks: "How It Works",
      steps: [
        "Post a Problem",
        "Community Helps",
        "Compare Solutions",
        "Confirm the Result",
        "Save What Worked",
        "Help the Next Person",
      ],
      ctaTitle: "Your Experience Can Help Someone.",
      ctaBtn: "Share Your First Solution",
    },
    // Same order as categories in lib/data.ts (icons come from there)
    categoriesList: [
      { name: "Technology", desc: "Computer, mobile, hardware" },
      { name: "Software", desc: "Apps, website, bugs" },
      { name: "Internet", desc: "Connection, Wi-Fi, online" },
      { name: "Education", desc: "Study, career, skills" },
      { name: "Home", desc: "Repair, electricity, plumbing" },
      { name: "Business", desc: "Marketing, customers" },
      { name: "Daily Life", desc: "Everyday tasks" },
      { name: "Travel", desc: "Booking, transport" },
    ],
    card: {
      example: "Example",
      view: "View problem & solutions →",
      worldwide: "Worldwide",
      open: "Open",
      solution: "solution",
      solutions: "solutions",
      fallbackDesc: "Solutions will appear here when people help.",
    },
    footer: {
      tagline: "Real Problems. Verified Solutions. Better World.",
      about: "About",
      categories: "Categories",
      explore: "Explore",
      login: "Login",
      builtBy: "Built by Sahadat Hussain",
    },
    auth: {
      sideTitle: "Real problems. Real people. Real solutions.",
      sideText: "Join SolveAtlas to share your problem, learn from people who faced it, and help the next person.",
      benefits: ["Share a problem in minutes", "See solutions that actually worked", "Help people around the world"],
      loginTitle: "Welcome back",
      loginText: "Login to continue to your SolveAtlas dashboard.",
      registerTitle: "Create your account",
      registerText: "Free to join. Share problems and help others.",
      name: "Your name",
      namePlaceholder: "e.g. Sahadat Hussain",
      email: "Email",
      emailPlaceholder: "you@example.com",
      password: "Password",
      passwordPlaceholder: "Your password",
      passwordHint: "At least 8 characters.",
      showPassword: "Show password",
      hidePassword: "Hide password",
      forgot: "Forgot password?",
      loginBtn: "Login",
      loggingIn: "Logging in...",
      registerBtn: "Create account",
      creating: "Creating account...",
      google: "Continue with Google",
      or: "OR",
      noAccount: "No account yet?",
      registerLink: "Register",
      haveAccount: "Already have an account?",
      loginLink: "Login",
      terms: "By creating an account you agree to our Terms and Privacy Policy.",
      loginFailed: "Login failed. Check email and password.",
      registerFailed: "Register failed. Try again.",
    },
    chat: {
      title: "SolveAtlas AI Assistant",
      demo: "AI",
      subtitle: "Bangla + English — AI answer when the key is set, ready answer otherwise",
      welcome:
        "Assalamu alaikum! I am the SolveAtlas AI Assistant. Ask me about your problem, posting a problem, giving a solution, login or categories.",
      quick: [
        "Wi-Fi problem",
        "Computer is slow",
        "Make a problem summary",
        "How do I post a problem?",
      ],
      placeholder: "Type a message...",
      typing: "Typing...",
      button: "AI Chat",
      openLabel: "Open AI chat",
      closeLabel: "Close AI chat",
      sendLabel: "Send message",
      clearLabel: "Clear chat",
    },
  },

  bn: {
    nav: {
      home: "হোম",
      explore: "সমস্যা দেখুন",
      solutions: "সমাধান",
      experts: "বিশেষজ্ঞ",
      categories: "ক্যাটাগরি",
      about: "আমাদের সম্পর্কে",
      login: "লগইন",
      shareProblem: "সমস্যা শেয়ার করুন",
    },
    hero: {
      tagline: "আসল সমস্যা। যাচাই করা সমাধান। সুন্দর পৃথিবী।",
      title1: "প্রতিটি সমস্যারই আছে",
      title2: "একটি সমাধান।",
      subtitle:
        "আপনার সমস্যা শেয়ার করুন, প্রমাণিত সমাধান খুঁজুন, আর সারা বিশ্বের মানুষকে বাস্তব জীবনের সমস্যা সমাধানে সাহায্য করুন।",
      exploreBtn: "সমাধান দেখুন",
      shareBtn: "সমস্যা শেয়ার করুন",
      searchPlaceholder: "সমস্যা খুঁজুন... যেমন: Wi-Fi বারবার ছেড়ে দেয়",
      searchBtn: "খুঁজুন",
    },
    sections: {
      popularCategories: "জনপ্রিয় ক্যাটাগরি",
      trending: "আলোচিত সমস্যা",
      trendingNote: "উদাহরণ কার্ড — আসল সমস্যা আসবে ডেটাবেস থেকে।",
      howItWorks: "কীভাবে কাজ করে",
      steps: [
        "সমস্যা পোস্ট করুন",
        "কমিউনিটি সাহায্য করবে",
        "সমাধানগুলো তুলনা করুন",
        "ফলাফল নিশ্চিত করুন",
        "যা কাজ করেছে সেভ করুন",
        "পরের মানুষকে সাহায্য করুন",
      ],
      ctaTitle: "আপনার অভিজ্ঞতা কারো উপকারে আসতে পারে।",
      ctaBtn: "আপনার প্রথম সমাধান শেয়ার করুন",
    },
    categoriesList: [
      { name: "প্রযুক্তি", desc: "কম্পিউটার, মোবাইল, হার্ডওয়্যার" },
      { name: "সফটওয়্যার", desc: "অ্যাপ, ওয়েবসাইট, বাগ" },
      { name: "ইন্টারনেট", desc: "কানেকশন, Wi-Fi, অনলাইন" },
      { name: "শিক্ষা", desc: "পড়াশোনা, ক্যারিয়ার, দক্ষতা" },
      { name: "বাসাবাড়ি", desc: "মেরামত, বিদ্যুৎ, প্লাম্বিং" },
      { name: "ব্যবসা", desc: "মার্কেটিং, কাস্টমার" },
      { name: "দৈনন্দিন জীবন", desc: "প্রতিদিনের কাজ" },
      { name: "ভ্রমণ", desc: "বুকিং, যাতায়াত" },
    ],
    card: {
      example: "উদাহরণ",
      view: "সমস্যা ও সমাধান দেখুন →",
      worldwide: "সারা বিশ্ব",
      open: "খোলা আছে",
      solution: "টি সমাধান",
      solutions: "টি সমাধান",
      fallbackDesc: "মানুষ সাহায্য করলে সমাধান এখানে দেখা যাবে।",
    },
    footer: {
      tagline: "আসল সমস্যা। যাচাই করা সমাধান। সুন্দর পৃথিবী।",
      about: "আমাদের সম্পর্কে",
      categories: "ক্যাটাগরি",
      explore: "সমস্যা দেখুন",
      login: "লগইন",
      builtBy: "তৈরি করেছেন সাহাদাত হোসেন",
    },
    auth: {
      sideTitle: "আসল সমস্যা। আসল মানুষ। আসল সমাধান।",
      sideText: "SolveAtlas-এ যোগ দিন — সমস্যা শেয়ার করুন, যারা এই সমস্যায় পড়েছে তাদের থেকে শিখুন, আর পরের মানুষকে সাহায্য করুন।",
      benefits: ["মিনিটেই সমস্যা শেয়ার করুন", "যে সমাধান সত্যিই কাজ করেছে তা দেখুন", "সারা বিশ্বের মানুষকে সাহায্য করুন"],
      loginTitle: "আবার স্বাগতম",
      loginText: "আপনার SolveAtlas ড্যাশবোর্ডে যেতে লগইন করুন।",
      registerTitle: "আপনার অ্যাকাউন্ট তৈরি করুন",
      registerText: "যোগ দেওয়া ফ্রি। সমস্যা শেয়ার করুন, অন্যকে সাহায্য করুন।",
      name: "আপনার নাম",
      namePlaceholder: "যেমন: সাহাদাত হোসেন",
      email: "ইমেইল",
      emailPlaceholder: "you@example.com",
      password: "পাসওয়ার্ড",
      passwordPlaceholder: "আপনার পাসওয়ার্ড",
      passwordHint: "কমপক্ষে ৮ অক্ষর।",
      showPassword: "পাসওয়ার্ড দেখুন",
      hidePassword: "পাসওয়ার্ড লুকান",
      forgot: "পাসওয়ার্ড ভুলে গেছেন?",
      loginBtn: "লগইন",
      loggingIn: "লগইন হচ্ছে...",
      registerBtn: "অ্যাকাউন্ট তৈরি করুন",
      creating: "অ্যাকাউন্ট তৈরি হচ্ছে...",
      google: "Google দিয়ে চালিয়ে যান",
      or: "অথবা",
      noAccount: "অ্যাকাউন্ট নেই?",
      registerLink: "রেজিস্টার করুন",
      haveAccount: "আগেই অ্যাকাউন্ট আছে?",
      loginLink: "লগইন করুন",
      terms: "অ্যাকাউন্ট তৈরি করলে আপনি আমাদের শর্তাবলি ও গোপনীয়তা নীতিতে রাজি হচ্ছেন।",
      loginFailed: "লগইন হয়নি। ইমেইল ও পাসওয়ার্ড দেখুন।",
      registerFailed: "রেজিস্টার হয়নি। আবার চেষ্টা করুন।",
    },
    chat: {
      title: "SolveAtlas AI সহকারী",
      demo: "AI",
      subtitle: "বাংলা + ইংরেজি — key থাকলে AI উত্তর, না থাকলে তৈরি উত্তর",
      welcome:
        "আসসালামু আলাইকুম! আমি SolveAtlas AI সহকারী। আপনার সমস্যা, সমস্যা পোস্ট, সমাধান দেওয়া, লগইন বা ক্যাটাগরি নিয়ে জিজ্ঞাসা করুন।",
      quick: [
        "Wi-Fi সমস্যা",
        "কম্পিউটার slow",
        "সমস্যার summary বানাও",
        "সমস্যা পোস্ট করব কীভাবে?",
      ],
      placeholder: "মেসেজ লিখুন...",
      typing: "লিখছে...",
      button: "AI চ্যাট",
      openLabel: "AI চ্যাট খুলুন",
      closeLabel: "AI চ্যাট বন্ধ করুন",
      sendLabel: "মেসেজ পাঠান",
      clearLabel: "চ্যাট মুছুন",
    },
  },
};

interface LanguageContextValue { lang: Lang; setLang: (next: Lang) => void; t: Translation; }
const LanguageContext = createContext<LanguageContextValue | null>(null);

// Wrap the whole app with this (in app/layout.tsx)
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // On first load, read the saved choice from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("solveatlas-lang");
    if (saved === "bn" || saved === "en") setLangState(saved);
  }, []);

  // Keep <html lang="..."> correct (helps Bangla font + screen readers)
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(next: Lang) {
    setLangState(next);
    localStorage.setItem("solveatlas-lang", next);
  }

  const value: LanguageContextValue = { lang, setLang, t: translations[lang] };
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

// Use in any client component: const { lang, setLang, t } = useLanguage();
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
