import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LearnHub — Student Learning Dashboard",
  description:
    "Track your learning progress, manage courses, and visualize your study activity with a modern, futuristic dashboard.",
  keywords: ["learning", "dashboard", "courses", "student", "education"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-screen bg-[#050510] text-white">
        <Sidebar />
        <main
          className="
            min-h-screen transition-all duration-300
            md:ml-[280px]
            pb-24 md:pb-8
          "
        >
          {children}
        </main>
      </body>
    </html>
  );
}
