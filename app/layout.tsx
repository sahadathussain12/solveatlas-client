import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import { LanguageProvider } from "@/lib/i18n";
import { Toaster } from "react-hot-toast";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://solveatlas-client.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SolveAtlas — Real Problems. Verified Solutions.",
    template: "%s — SolveAtlas",
  },
  description:
    "Every problem deserves a solution. Share real problems, discover proven solutions, and confirm what actually worked.",
  keywords: ["problems", "solutions", "community help", "verified solutions", "SolveAtlas"],
  openGraph: {
    type: "website",
    siteName: "SolveAtlas",
    title: "SolveAtlas — Real Problems. Verified Solutions.",
    description: "Share real problems, discover proven solutions, and confirm what actually worked.",
    url: siteUrl,
  },
  twitter: {
    card: "summary",
    title: "SolveAtlas — Real Problems. Verified Solutions.",
    description: "Share real problems, discover proven solutions.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <ChatBot />
          <Toaster position="top-center" toastOptions={{ duration: 3500, style: { borderRadius: "12px", fontSize: "14px", fontWeight: 600 }, success: { iconTheme: { primary: "#0d9488", secondary: "#fff" } } }} />
        </LanguageProvider>
      </body>
    </html>
  );
}
