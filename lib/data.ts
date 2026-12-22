// Static lists only: default categories (fallback if the API list is
// empty) and countries for the country select.
// No example/demo problems or solutions — production shows real data,
// honest empty states, or a clear error. Never fake content.
import type { Category } from "./types";

export const categories: Category[] = [
  { name: "Technology", icon: "💻", desc: "Computer, mobile, hardware" },
  { name: "Software", icon: "🧩", desc: "Apps, website, bugs" },
  { name: "Internet", icon: "🌐", desc: "Connection, Wi-Fi, online" },
  { name: "Education", icon: "📚", desc: "Study, career, skills" },
  { name: "Home", icon: "🏠", desc: "Repair, electricity, plumbing" },
  { name: "Business", icon: "💼", desc: "Marketing, customers" },
  { name: "Daily Life", icon: "🌿", desc: "Everyday tasks" },
  { name: "Travel", icon: "✈️", desc: "Booking, transport" },
];

// Fixed country list so filters never fragment ("Bangladesh" vs "BD").
export const countries: string[] = [
  "Bangladesh", "India", "Pakistan", "Nepal", "Sri Lanka", "Bhutan",
  "Myanmar", "Thailand", "Malaysia", "Singapore", "Indonesia",
  "Philippines", "Vietnam", "China", "Japan", "South Korea",
  "Saudi Arabia", "United Arab Emirates", "Qatar", "Kuwait", "Oman",
  "United Kingdom", "United States", "Canada", "Australia",
  "Germany", "France", "Italy", "Spain", "Netherlands", "Sweden",
  "Turkey", "Egypt", "Nigeria", "Kenya", "South Africa", "Brazil",
  "Mexico", "Argentina", "Russia", "Other",
];
