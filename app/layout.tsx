import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";
import { LanguageProvider } from "@/lib/i18n";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "SolveAtlas — Real Problems. Verified Solutions.",
  description: "Share real problems, discover proven solutions.",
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
