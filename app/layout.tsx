import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Anvil — Startup Idea Validation",
  description: "A professional startup idea validation platform with a Notion-inspired document workspace aesthetic.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="bg-notion-bg text-text-primary h-full flex overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth">
          {/* Container that allows space for the 720px doc + 280px margin comments */}
          <div className="max-w-[1040px] mx-auto pt-20 pb-40 px-6 lg:pr-[320px]">
            <div className="w-full max-w-[720px]">
              {children}
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
