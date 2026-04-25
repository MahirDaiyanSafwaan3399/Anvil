import type { Metadata } from "next";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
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
    <html lang="en" className={`${inter.variable} ${spaceMono.variable} h-full`}>
      <body className="bg-notion-bg text-text-primary h-full flex flex-col md:flex-row overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
          <MobileNav />
          <main className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth">
            {/* Container that allows space for the 720px doc + 280px margin comments */}
            <div className="max-w-[1040px] mx-auto pt-10 md:pt-20 pb-40 px-4 md:px-6 lg:pr-[320px]">
              <div className="w-full max-w-[720px]">
                {children}
              </div>
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
