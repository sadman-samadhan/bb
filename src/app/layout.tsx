import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import { ThemeProvider } from "@/context/ThemeContext";

export const metadata: Metadata = {
  title: "BB AD Written Exam 2026 — 10-Day Sprint Portal",
  description: "Comprehensive study material, 10-day day-by-day plan, math solutions, focus writing models, and practice tools for Bangladesh Bank Assistant Director Written Exam.",
  icons: {
    icon: "/বাংলাদেশ_ব্যাংকের_প্রতীক.svg.png",
    shortcut: "/বাংলাদেশ_ব্যাংকের_প্রতীক.svg.png",
    apple: "/বাংলাদেশ_ব্যাংকের_প্রতীক.svg.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen transition-colors duration-200">
        <ThemeProvider>
          <Navbar />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 sm:pb-8">
            {children}
          </main>
          <BottomNav />
        </ThemeProvider>
      </body>
    </html>
  );
}
